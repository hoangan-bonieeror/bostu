#!/usr/bin/env node
// Bot output (daily news, weekly Tech Radar) lives on its own branch, `bot-content`, so `main`
// only carries hand-written work and you never have to pull bot commits before pushing.
// The branch holds the bot files at the same paths they have in the site; deploys and local
// builds overlay it on top of `main`.
//
//   node scripts/bot-content.mjs pull            overlay the bot files from origin/bot-content
//                                                onto this working tree (npm start does it)
//   node scripts/bot-content.mjs push -m "msg"   commit the bot files of this working tree to
//                                                origin/bot-content (used by the bot workflows)
//   node scripts/bot-content.mjs migrate         one-time: copy the bot files that are still on
//                                                `main` to the branch, then untrack them on main
//
// Only git plumbing is used (a temporary index, write-tree, commit-tree), so the current branch,
// index and working tree are never switched or touched by `push`.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const BRANCH = 'bot-content';

/** Files written by the bots (git pathspecs, relative to the repo root). */
export const BOT_PATHS = [
  'public/content/posts/tech-news-*',
  'public/content/posts/tech-radar-*',
  'public/content/covers/tech-radar-*',
  'public/content/radar-status.json',
  'scripts/tech-news/seen.json',
  'scripts/tech-radar/seen.json',
];

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const cmd = args[0];
const quiet = args.includes('--quiet');
const log = (...a) => !quiet && console.log(...a);

function git(argv, opts = {}) {
  return execFileSync('git', argv, {
    cwd: root,
    encoding: 'utf8',
    stdio: ['pipe', 'pipe', opts.showErrors ? 'inherit' : 'pipe'],
    maxBuffer: 64 * 1024 * 1024,
    ...opts,
  }).trim();
}

/** Fetch the branch; returns its commit id, or null if it doesn't exist (yet). */
function fetchBranch() {
  try {
    // CI checkouts are shallow anyway; on your machine fetch normally so the repo never
    // becomes partially shallow.
    const depth = process.env.CI ? ['--depth=1'] : [];
    git([
      'fetch',
      '--quiet',
      ...depth,
      'origin',
      `+refs/heads/${BRANCH}:refs/remotes/origin/${BRANCH}`,
    ]);
    return git(['rev-parse', `refs/remotes/origin/${BRANCH}`]);
  } catch {
    return null;
  }
}

function pull() {
  const head = fetchBranch();
  if (!head) {
    log(`ℹ No ${BRANCH} branch on origin yet — nothing to pull.`);
    return;
  }
  const files = git(['ls-tree', '-r', '--name-only', head]).split('\n').filter(Boolean);
  for (const f of files) {
    const data = execFileSync('git', ['show', `${head}:${f}`], {
      cwd: root,
      maxBuffer: 64 * 1024 * 1024,
    });
    const out = join(root, f);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, data);
  }
  log(`✅ Pulled ${files.length} bot files from ${BRANCH} (${head.slice(0, 7)}).`);
}

/**
 * Commit the bot files found in the working tree on top of the branch tip.
 * Prints/returns whether anything changed (for the workflow's "changed" output).
 */
function push(message, { files: fromIndex = false } = {}) {
  const parent = fetchBranch();
  const tmpIndex = join(root, '.git', 'bot-content.index');
  rmSync(tmpIndex, { force: true });
  const env = { ...process.env, GIT_INDEX_FILE: tmpIndex };
  try {
    // Start from the branch tip so files not present locally are kept.
    git(parent ? ['read-tree', parent] : ['read-tree', '--empty'], { env });
    if (fromIndex) {
      // migrate: take the versions committed on the current branch (HEAD).
      const lines = git(['ls-tree', '-r', 'HEAD']).split('\n');
      for (const line of lines) {
        const m = /^(\d+) blob ([0-9a-f]+)\t(.+)$/.exec(line);
        if (m && matches(m[3]))
          git(['update-index', '--add', '--cacheinfo', `${m[1]},${m[2]},${m[3]}`], { env });
      }
    } else {
      const files = localBotFiles();
      // -f: these paths are git-ignored on main.
      for (let i = 0; i < files.length; i += 200)
        git(['add', '-f', '--', ...files.slice(i, i + 200)], { env });
    }
    const tree = git(['write-tree'], { env });
    if (parent && git(['rev-parse', `${parent}^{tree}`]) === tree) {
      log('ℹ Bot files unchanged — nothing to push.');
      return false;
    }
    const commitArgs = ['commit-tree', tree, '-m', message];
    if (parent) commitArgs.splice(2, 0, '-p', parent);
    const commit = git(commitArgs, { env });
    git(['push', '--quiet', 'origin', `${commit}:refs/heads/${BRANCH}`], { showErrors: true });
    log(`✅ Pushed bot files to ${BRANCH} (${commit.slice(0, 7)}).`);
    return true;
  } finally {
    rmSync(tmpIndex, { force: true });
  }
}

/** Bot files present in the working tree (patterns only use * inside the file name). */
function localBotFiles() {
  const out = [];
  for (const spec of BOT_PATHS) {
    const dir = dirname(spec);
    if (!existsSync(join(root, dir))) continue;
    const re = globToRe(spec);
    for (const name of readdirSync(join(root, dir))) {
      const rel = `${dir}/${name}`;
      if (re.test(rel)) out.push(rel);
    }
  }
  return out;
}

const globToRe = (g) =>
  new RegExp('^' + g.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*') + '$');
const BOT_RES = BOT_PATHS.map(globToRe);
const matches = (f) => BOT_RES.some((re) => re.test(f));

function migrate() {
  const tracked = git(['ls-files']).split('\n').filter(matches);
  if (!tracked.length) {
    console.log('ℹ No bot files are tracked on this branch — nothing to migrate.');
    return;
  }
  console.log(`→ Copying ${tracked.length} bot files from HEAD to origin/${BRANCH}…`);
  push(`chore(bot-content): import ${tracked.length} bot files from main`, { files: true });
  // Untrack on main (files stay on disk; .gitignore keeps them out from now on).
  for (let i = 0; i < tracked.length; i += 100)
    git(['rm', '--cached', '--quiet', '--', ...tracked.slice(i, i + 100)]);
  console.log(`
✅ Done. The bot files are on origin/${BRANCH} and no longer tracked on this branch.
   Next: review and push main:
     git commit -m "chore: move bot output to the ${BRANCH} branch"
     git push`);
}

try {
  if (cmd === 'pull') pull();
  else if (cmd === 'push') {
    const i = args.indexOf('-m');
    const changed = push(
      i >= 0 ? args[i + 1] : `chore(bot): update ${new Date().toISOString().slice(0, 10)}`,
    );
    if (process.env.GITHUB_OUTPUT)
      writeFileSync(process.env.GITHUB_OUTPUT, `changed=${changed}\n`, { flag: 'a' });
  } else if (cmd === 'migrate') migrate();
  else {
    console.log('Usage: node scripts/bot-content.mjs <pull|push -m "msg"|migrate> [--quiet]');
    process.exit(cmd ? 1 : 0);
  }
} catch (e) {
  // `pull` runs before every local start: never block development on it (offline, no remote…).
  if (cmd === 'pull') {
    console.warn(`⚠ Could not pull bot content: ${String(e.message).split('\n')[0]}`);
    process.exit(0);
  }
  console.error(e.stderr?.toString() || e.message);
  process.exit(1);
}
