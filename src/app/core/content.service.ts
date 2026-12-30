import { Injectable, computed, signal } from '@angular/core';
import {
  ArchiveIndex,
  Category,
  Lang,
  PostMeta,
  RadarStatus,
  Roadmap,
  Series,
  SiteInfo,
} from './models';

const FRONTMATTER = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/;

/**
 * Loads blog content from /content (the `public/` folder).
 * The post index is generated at build time by scripts/build-content.mjs.
 */
@Injectable({ providedIn: 'root' })
export class ContentService {
  private cache = new Map<string, Promise<unknown>>();

  /**
   * Startup index: every hand-written post plus the latest bot posts (news, radar).
   * Older bot posts live in monthly archive files; see loadMonth() / ensurePosts().
   */
  readonly posts = signal<PostMeta[]>([]);
  readonly archive = signal<ArchiveIndex>({ total: 0, totals: {}, months: [] });
  /** Archive months loaded so far: "YYYY-MM" -> posts of that month. */
  readonly months = signal<Record<string, PostMeta[]>>({});
  /** Every post known so far (startup index + loaded months), newest first. */
  readonly known = computed(() => {
    const map = new Map<string, PostMeta>();
    for (const list of Object.values(this.months())) for (const p of list) map.set(p.id, p);
    for (const p of this.posts()) map.set(p.id, p);
    return [...map.values()].sort(
      (a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id),
    );
  });
  private readonly ready: Promise<unknown>;
  readonly categories = signal<Category[]>([]);
  readonly series = signal<Series[]>([]);
  readonly site = signal<SiteInfo | null>(null);
  readonly roadmaps = signal<Roadmap[]>([]);
  readonly loaded = signal(false);
  readonly error = signal(false);

  readonly categoryById = computed(() => new Map(this.categories().map((c) => [c.id, c])));
  readonly seriesById = computed(() => new Map(this.series().map((s) => [s.id, s])));
  readonly postById = computed(() => new Map(this.known().map((p) => [p.id, p])));

  constructor() {
    this.ready = Promise.all([
      this.get<PostMeta[]>('generated/posts.json', 'json'),
      this.get<Category[]>('categories.json', 'json'),
      this.get<Series[]>('series.json', 'json'),
      this.get<SiteInfo>('site.json', 'json'),
    ])
      .then(([posts, cats, series, site]) => {
        this.posts.set(posts);
        this.categories.set(cats);
        this.series.set(series);
        this.site.set(site);
      })
      .catch(() => this.error.set(true))
      .finally(() => this.loaded.set(true));
    this.get<ArchiveIndex>('generated/archive/index.json', 'json')
      .then((a) => this.archive.set(a))
      .catch(() => undefined);
    // Optional file: the blog works without roadmaps.
    this.get<Roadmap[]>('roadmaps.json', 'json')
      .then((r) => this.roadmaps.set(r))
      .catch(() => this.roadmaps.set([]));
  }

  private get<T>(path: string, kind: 'json' | 'text'): Promise<T> {
    const key = `${kind}:${path}`;
    if (!this.cache.has(key)) {
      const p = fetch(`content/${path}`).then((r) => {
        if (!r.ok) throw new Error(`${r.status} ${path}`);
        return kind === 'json' ? r.json() : r.text();
      });
      p.catch(() => this.cache.delete(key));
      this.cache.set(key, p);
    }
    return this.cache.get(key) as Promise<T>;
  }

  /** Load one archive month (cached). */
  async loadMonth(month: string): Promise<PostMeta[]> {
    const have = this.months()[month];
    if (have) return have;
    const list = await this.get<PostMeta[]>(`generated/archive/${month}.json`, 'json').catch(
      () => [] as PostMeta[],
    );
    this.months.update((m) => ({ ...m, [month]: list }));
    return list;
  }

  /**
   * Make sure the metadata of these posts is loaded (for old bot posts that are not in the
   * startup index: bookmarks, history, links, search hits). Bot post ids end with their date,
   * so their month is known; anything else is looked up month by month, newest first.
   */
  async ensurePosts(ids: string[]): Promise<void> {
    await this.ready.catch(() => undefined);
    const missing = () => ids.filter((id) => !this.postById().has(id));
    if (!missing().length) return;
    if (!this.archive().months.length) {
      const a = await this.get<ArchiveIndex>('generated/archive/index.json', 'json').catch(
        () => null,
      );
      if (a) this.archive.set(a);
    }
    const available = new Set(this.archive().months.map((m) => m.month));
    const guessed = new Set<string>();
    for (const id of missing()) {
      const m = /(\d{4}-\d{2})-\d{2}$/.exec(id)?.[1];
      if (m && available.has(m)) guessed.add(m);
    }
    await Promise.all([...guessed].map((m) => this.loadMonth(m)));
    for (const { month } of this.archive().months) {
      if (!missing().length) break;
      if (!this.months()[month]) await this.loadMonth(month);
    }
  }

  /** Post markdown (without front matter) in the requested language, falling back to the other one. */
  async postMarkdown(id: string, lang: Lang): Promise<{ md: string; lang: Lang }> {
    const strip = (t: string) => t.replace(FRONTMATTER, '');
    try {
      return { md: strip(await this.get<string>(`posts/${id}.${lang}.md`, 'text')), lang };
    } catch {
      const other: Lang = lang === 'vi' ? 'en' : 'vi';
      return { md: strip(await this.get<string>(`posts/${id}.${other}.md`, 'text')), lang: other };
    }
  }

  searchIndex(lang: Lang) {
    return this.get<{ id: string; text: string }[]>(`generated/search.${lang}.json`, 'json');
  }

  sqlDatabase(name: string) {
    return this.get<string>(`sql/${name}.sql`, 'text');
  }

  /** Last Tech Radar bot run; null if the bot has not run yet. */
  radarStatus(): Promise<RadarStatus | null> {
    return fetch(`content/radar-status.json?t=${Date.now()}`)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);
  }
}
