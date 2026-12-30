import { Injectable, computed, inject } from '@angular/core';
import { ContentService } from './content.service';
import { BOT_CATEGORIES, PostMeta, Roadmap, RoadmapNode, RoadmapStage } from './models';
import { StoreService } from './store.service';

/**
 * done     — marked as known, or every linked post has been read
 * progress — some linked posts read
 * todo     — has posts, none read yet
 * planned  — no post written for this topic yet
 */
export type NodeStatus = 'done' | 'progress' | 'todo' | 'planned';

export interface NodeView {
  key: string; // "<roadmapId>/<nodeId>"
  node: RoadmapNode;
  posts: PostMeta[];
  readCount: number;
  status: NodeStatus;
  marked: boolean;
}

export interface StageView {
  stage: RoadmapStage;
  nodes: NodeView[];
  done: number;
  total: number; // required topics only
}

export interface RoadmapView {
  roadmap: Roadmap;
  stages: StageView[];
  done: number;
  total: number;
  percent: number;
  postCount: number;
  /** First unfinished required topic: "what to read next". */
  next: NodeView | null;
}

/** Joins roadmaps with the post index and the reader's progress. */
@Injectable({ providedIn: 'root' })
export class RoadmapService {
  private readonly content = inject(ContentService);
  private readonly store = inject(StoreService);

  /** Non-bot posts by tag, for automatic linking. */
  private readonly postsByTag = computed(() => {
    const map = new Map<string, PostMeta[]>();
    for (const p of this.content.posts()) {
      if (BOT_CATEGORIES.includes(p.category)) continue;
      for (const t of p.tags) {
        const list = map.get(t) ?? [];
        list.push(p);
        map.set(t, list);
      }
    }
    return map;
  });

  readonly views = computed<RoadmapView[]>(() => {
    const byId = this.content.postById();
    const byTag = this.postsByTag();
    const { read, roadmapDone } = this.store.state();

    return this.content.roadmaps().map((roadmap) => {
      const linked = new Set<string>();
      const stages = roadmap.stages.map((stage): StageView => {
        const nodes = stage.nodes.map((node): NodeView => {
          const ids = new Set(node.posts.filter((id) => byId.has(id)));
          for (const t of node.tags) for (const p of byTag.get(t) ?? []) ids.add(p.id);
          // Hand-picked posts first, then the rest newest first.
          const posts = [...ids]
            .map((id) => byId.get(id)!)
            .sort(
              (a, b) =>
                Number(node.posts.includes(b.id)) - Number(node.posts.includes(a.id)) ||
                b.date.localeCompare(a.date),
            );
          posts.forEach((p) => linked.add(p.id));
          const key = `${roadmap.id}/${node.id}`;
          const readCount = posts.filter((p) => read[p.id]).length;
          const marked = !!roadmapDone[key];
          const status: NodeStatus =
            marked || (posts.length > 0 && readCount === posts.length)
              ? 'done'
              : readCount > 0
                ? 'progress'
                : posts.length
                  ? 'todo'
                  : 'planned';
          return { key, node, posts, readCount, status, marked };
        });
        const required = nodes.filter((n) => !n.node.optional);
        return {
          stage,
          nodes,
          done: required.filter((n) => n.status === 'done').length,
          total: required.length,
        };
      });
      const done = stages.reduce((a, s) => a + s.done, 0);
      const total = stages.reduce((a, s) => a + s.total, 0);
      const next =
        stages
          .flatMap((s) => s.nodes)
          .find((n) => !n.node.optional && n.status !== 'done' && n.posts.length) ?? null;
      return {
        roadmap,
        stages,
        done,
        total,
        percent: total ? Math.round((done / total) * 100) : 0,
        postCount: linked.size,
        next,
      };
    });
  });

  /** Roadmap topics a post belongs to (shown on the post page). */
  topicsForPost(postId: string): { view: RoadmapView; stage: StageView; node: NodeView }[] {
    const out: { view: RoadmapView; stage: StageView; node: NodeView }[] = [];
    for (const view of this.views())
      for (const stage of view.stages)
        for (const node of stage.nodes)
          if (node.node.posts.includes(postId)) out.push({ view, stage, node });
    return out;
  }
}
