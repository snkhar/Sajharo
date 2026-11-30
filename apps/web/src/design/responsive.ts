import type { DesignConfig } from "@kaamsathi/shared";

export function buildResponsiveCss(config: DesignConfig): string {
  const tablet = config.layout.breakpoints.lg;
  const phone = config.layout.breakpoints.md;

  return `
    @media (max-width: ${tablet}px) {
      .ks-nav { display: none; }
      .ks-menu-button { display: inline-flex; }
      .ks-header-location { display: none; }
      .ks-hero-grid,
      .ks-hero[data-variant] .ks-hero-grid,
      .ks-feature-grid,
      .ks-process-layout,
      .ks-process-main[data-layout],
      .ks-pro-row { grid-template-columns: 1fr; }
      .ks-hero-grid,
      .ks-hero[data-variant] .ks-hero-grid { padding-top: 0; }
      .ks-hero-visual { order: -1; }
      .ks-cat-row { scroll-snap-type: x mandatory; }
      .ks-cat-intro { flex: 0 0 190px; width: 190px; }
      .ks-cat { flex: 0 0 120px; width: 120px; min-width: 120px; }
      .ks-footer-grid { grid-template-columns: 1fr 1fr; }
    }
    @media (max-width: ${phone}px) {
      .ks-search { flex-direction: column; align-items: stretch; border-radius: var(--ks-radius-lg); }
      .ks-search-button { width: 100%; }
      .ks-logo-tag { display: none; }
      .ks-cta,
      .ks-steps { grid-template-columns: 1fr; }
      .ks-path-row,
      .ks-form-grid,
      .ks-footer-grid,
      .ks-pro-actions { grid-template-columns: 1fr; }
      .ks-logo .ks-logo-tag { display: none; }
      .ks-hero-visual img {
        width: 100%;
        height: auto;
        max-height: 280px;
        object-fit: contain;
        object-position: center center;
        border-radius: var(--ks-radius-xl);
      }
      .ks-step-arrow { display: none; }
    }
  `;
}
