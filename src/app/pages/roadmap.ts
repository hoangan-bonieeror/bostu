import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../core/content.service';
import { I18n } from '../core/i18n';
import { NodeStatus, RoadmapService } from '../core/roadmap';
import { StoreService } from '../core/store.service';
import { DecodeText } from '../shared/decode-text';

/**
 * /roadmap      — all learning roadmaps with their progress
 * /roadmap/:id  — one roadmap: stages on a vertical "neural" timeline, each topic linked to posts.
 *                 ?node=<nodeId> opens and scrolls to a topic (used by links from posts).
 */
@Component({
  selector: 'app-roadmap',
  imports: [RouterLink, DecodeText],
  template: `
    @if (id()) {
      @if (view(); as v) {
        <header
          class="rm-hero"
          [style.--c1]="v.roadmap.colors[0]"
          [style.--c2]="v.roadmap.colors[1]"
        >
          <a routerLink="/roadmap" class="rm-back small">← {{ i18n.t('roadmap.all') }}</a>
          <div class="rm-hero-main">
            <span class="rm-hero-icon" aria-hidden="true">{{ v.roadmap.icon }}</span>
            <div>
              <span class="rm-kicker">{{ i18n.t('nav.roadmap') }}</span>
              <h1 [appDecode]="i18n.pick(v.roadmap.title)"></h1>
              <p>{{ i18n.pick(v.roadmap.desc) }}</p>
            </div>
          </div>
          <div class="rm-hero-stats">
            <div
              class="rm-meter"
              role="progressbar"
              [attr.aria-valuenow]="v.percent"
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <span [style.width.%]="v.percent"></span>
            </div>
            <span class="rm-stat"
              ><strong>{{ v.percent }}%</strong> · {{ v.done }}/{{ v.total }}
              {{ i18n.t('roadmap.topics') }} · {{ v.postCount }} {{ i18n.t('common.posts') }}</span
            >
          </div>
          @if (v.next; as n) {
            <button type="button" class="rm-next" (click)="open(n.key, true)">
              <span class="rm-next-label">{{ i18n.t('roadmap.next') }}</span>
              <strong>{{ i18n.pick(n.node.title) }}</strong> →
            </button>
          }
        </header>

        <nav class="rm-switch" [attr.aria-label]="i18n.t('roadmap.all')">
          @for (o of rm.views(); track o.roadmap.id) {
            <a
              [routerLink]="['/roadmap', o.roadmap.id]"
              class="rm-chip"
              [class.on]="o.roadmap.id === v.roadmap.id"
              >{{ o.roadmap.icon }} {{ i18n.pick(o.roadmap.title) }}
              <span class="rm-chip-pct">{{ o.percent }}%</span></a
            >
          }
        </nav>

        <ul class="rm-legend" aria-hidden="true">
          @for (s of legend; track s) {
            <li><span class="rm-dot" [attr.data-status]="s"></span>{{ i18n.t(statusKey[s]) }}</li>
          }
          <li><span class="rm-dot rm-dot-optional"></span>{{ i18n.t('roadmap.optional') }}</li>
        </ul>

        <ol class="rm-timeline">
          @for (st of v.stages; track st.stage.id; let si = $index) {
            <li class="rm-stage" [class.is-done]="st.total && st.done === st.total">
              <div class="rm-stage-node" aria-hidden="true">{{ si + 1 }}</div>
              <header class="rm-stage-head">
                <div>
                  <h2>{{ i18n.pick(st.stage.title) }}</h2>
                  <p class="muted small">{{ i18n.pick(st.stage.desc) }}</p>
                </div>
                <span class="rm-stage-count">{{ st.done }}/{{ st.total }}</span>
              </header>
              <div class="rm-nodes">
                @for (n of st.nodes; track n.key) {
                  <article
                    class="rm-node"
                    [id]="'node-' + n.node.id"
                    [attr.data-status]="n.status"
                    [class.optional]="n.node.optional"
                    [class.open]="opened().has(n.key)"
                  >
                    <button
                      type="button"
                      class="rm-node-head"
                      (click)="toggle(n.key)"
                      [attr.aria-expanded]="opened().has(n.key)"
                    >
                      <span class="rm-dot" [attr.data-status]="n.status"></span>
                      <span class="rm-node-title">{{ i18n.pick(n.node.title) }}</span>
                      <span class="rm-node-meta">
                        @if (n.posts.length) {
                          {{ n.readCount }}/{{ n.posts.length }}
                        } @else {
                          {{ i18n.t('roadmap.status.planned') }}
                        }
                      </span>
                    </button>
                    <p class="rm-node-desc">{{ i18n.pick(n.node.desc) }}</p>
                    @if (opened().has(n.key)) {
                      <div class="rm-node-body">
                        @if (n.posts.length) {
                          <ul class="rm-posts">
                            @for (p of n.posts; track p.id) {
                              <li>
                                <a
                                  [routerLink]="['/p', p.id]"
                                  [class.is-read]="store.state().read[p.id]"
                                >
                                  <span class="rm-check" aria-hidden="true">{{
                                    store.state().read[p.id] ? '✓' : '○'
                                  }}</span>
                                  <span>{{ i18n.pick(p.title) }}</span>
                                  <span class="muted small">{{ p.minutes[i18n.lang()] }}′</span>
                                </a>
                              </li>
                            }
                          </ul>
                        } @else {
                          <p class="muted small">{{ i18n.t('roadmap.noPosts') }}</p>
                        }
                        <button
                          type="button"
                          class="rm-mark"
                          [class.on]="n.marked"
                          (click)="store.toggleRoadmapNode(n.key)"
                        >
                          {{ n.marked ? '✓ ' + i18n.t('roadmap.marked') : i18n.t('roadmap.mark') }}
                        </button>
                      </div>
                    }
                  </article>
                }
              </div>
            </li>
          }
        </ol>
      } @else if (content.loaded() && content.roadmaps().length) {
        <p class="muted">{{ i18n.t('common.notFound') }}</p>
      }
    } @else {
      <header class="page-head">
        <h1 [appDecode]="'🧭 ' + i18n.t('nav.roadmap')"></h1>
        <p class="muted">{{ i18n.t('roadmap.subtitle') }}</p>
      </header>
      <div class="rm-grid">
        @for (v of rm.views(); track v.roadmap.id) {
          <a
            class="rm-card"
            [routerLink]="['/roadmap', v.roadmap.id]"
            [style.--c1]="v.roadmap.colors[0]"
            [style.--c2]="v.roadmap.colors[1]"
          >
            <span class="rm-card-top">
              <span class="rm-card-icon" aria-hidden="true">{{ v.roadmap.icon }}</span>
              <svg class="rm-ring" viewBox="0 0 44 44" aria-hidden="true">
                <circle cx="22" cy="22" r="18" class="rm-ring-bg" />
                <circle
                  cx="22"
                  cy="22"
                  r="18"
                  class="rm-ring-fg"
                  [attr.stroke-dasharray]="113.1"
                  [attr.stroke-dashoffset]="113.1 * (1 - v.percent / 100)"
                />
              </svg>
              <span class="rm-ring-label">{{ v.percent }}%</span>
            </span>
            <strong class="rm-card-title">{{ i18n.pick(v.roadmap.title) }}</strong>
            <span class="muted small">{{ i18n.pick(v.roadmap.desc) }}</span>
            <span class="rm-card-stages">
              @for (st of v.stages; track st.stage.id) {
                <span
                  class="rm-seg"
                  [style.--fill]="st.total ? (st.done / st.total) * 100 + '%' : '0%'"
                  [title]="i18n.pick(st.stage.title)"
                ></span>
              }
            </span>
            <span class="rm-card-foot small"
              >{{ v.stages.length }} {{ i18n.t('roadmap.stages') }} · {{ v.done }}/{{ v.total }}
              {{ i18n.t('roadmap.topics') }} · {{ v.postCount }} {{ i18n.t('common.posts') }}</span
            >
          </a>
        }
      </div>
    }
  `,
})
export class RoadmapPage {
  protected readonly i18n = inject(I18n);
  protected readonly content = inject(ContentService);
  protected readonly store = inject(StoreService);
  protected readonly rm = inject(RoadmapService);

  readonly id = input<string>();
  /** ?node=<nodeId> */
  readonly node = input<string>();

  protected readonly view = computed(() => this.rm.views().find((v) => v.roadmap.id === this.id()));
  protected readonly opened = signal(new Set<string>());

  protected readonly legend: NodeStatus[] = ['done', 'progress', 'todo', 'planned'];
  protected readonly statusKey = {
    done: 'roadmap.status.done',
    progress: 'roadmap.status.progress',
    todo: 'roadmap.status.todo',
    planned: 'roadmap.status.planned',
  } as const;

  constructor() {
    // Open the topic named in ?node= once the roadmap has loaded.
    let handled = '';
    effect(() => {
      const v = this.view();
      const nodeId = this.node();
      const key = v && nodeId ? `${v.roadmap.id}/${nodeId}` : '';
      if (!key || key === handled) return;
      if (!v!.stages.some((s) => s.nodes.some((n) => n.key === key))) return;
      handled = key;
      queueMicrotask(() => this.open(key, true));
    });
  }

  protected toggle(key: string) {
    this.opened.update((s) => {
      const next = new Set(s);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  protected open(key: string, scroll = false) {
    this.opened.update((s) => new Set(s).add(key));
    if (!scroll) return;
    const nodeId = key.split('/')[1];
    setTimeout(() => {
      const el = document.getElementById(`node-${nodeId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el?.classList.add('flash');
      setTimeout(() => el?.classList.remove('flash'), 1600);
    }, 60);
  }
}
