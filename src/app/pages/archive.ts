import { Component, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../core/content.service';
import { I18n } from '../core/i18n';

/**
 * All posts by month. Months come from generated/archive/index.json; each month's posts are
 * loaded on demand (two at first, then one more per click), so the page stays fast as the
 * archive grows.
 */
@Component({
  selector: 'app-archive',
  imports: [RouterLink],
  template: `
    <header class="page-head">
      <h1>🗓️ {{ i18n.t('archive.title') }}</h1>
      <p class="muted">
        {{ i18n.t('archive.subtitle') }} · {{ content.archive().total }}
        {{ i18n.t('common.posts') }}
      </p>
    </header>
    @for (g of groups(); track g.key) {
      <section class="archive-group">
        <h2>
          {{ g.label }}
          <span class="muted small">· {{ g.count }} {{ i18n.t('common.posts') }}</span>
        </h2>
        <ul class="archive-list">
          @for (p of g.posts; track p.id) {
            <li>
              <span class="archive-date">{{ p.date.slice(8, 10) }}/{{ p.date.slice(5, 7) }}</span>
              <a [routerLink]="['/p', p.id]">{{ i18n.pick(p.title) }}</a>
              @if (cat(p.category); as c) {
                <a
                  class="cat-chip small-chip"
                  [routerLink]="['/c', c.id]"
                  [style.--c1]="c.colors[0]"
                  [style.--c2]="c.colors[1]"
                  >{{ c.icon }} {{ i18n.pick(c.title) }}</a
                >
              }
            </li>
          }
        </ul>
      </section>
    }
    @if (nextMonth()) {
      <div class="load-more">
        <button class="btn ghost" (click)="more()" [disabled]="loading()">
          {{ loading() ? i18n.t('common.loading') : i18n.t('archive.more') }}
        </button>
      </div>
    }
  `,
})
export class ArchivePage {
  protected readonly i18n = inject(I18n);
  protected readonly content = inject(ContentService);
  protected readonly loading = signal(false);
  protected cat = (id: string) => this.content.categoryById().get(id);

  /** Months the reader asked to see (the first two load automatically). */
  private readonly wanted = signal(2);

  private readonly visibleMonths = computed(() =>
    this.content.archive().months.slice(0, this.wanted()),
  );
  protected readonly nextMonth = computed(
    () => this.content.archive().months[this.wanted()]?.month ?? null,
  );

  constructor() {
    effect(() => {
      const months = this.visibleMonths()
        .map((m) => m.month)
        .filter((m) => !this.content.months()[m]);
      if (!months.length) return;
      this.loading.set(true);
      Promise.all(months.map((m) => this.content.loadMonth(m))).finally(() =>
        this.loading.set(false),
      );
    });
  }

  protected more() {
    this.wanted.update((n) => n + 1);
  }

  protected readonly groups = computed(() => {
    const loaded = this.content.months();
    const locale = this.i18n.lang() === 'vi' ? 'vi-VN' : 'en-US';
    return this.visibleMonths()
      .filter((m) => loaded[m.month])
      .map((m) => {
        const label = new Date(`${m.month}-01T00:00:00`).toLocaleDateString(locale, {
          month: 'long',
          year: 'numeric',
        });
        return {
          key: m.month,
          label: label.charAt(0).toUpperCase() + label.slice(1),
          count: m.count,
          posts: loaded[m.month],
        };
      });
  });
}
