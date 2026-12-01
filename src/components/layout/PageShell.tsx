import type { ReactNode } from 'react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { MobileActionDock } from './MobileActionDock';

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <div className="page-shell">
        <main id="main-content">{children}</main>
        <SiteFooter />
      </div>
      <MobileActionDock />
    </>
  );
}
