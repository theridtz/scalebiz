import { useEffect } from 'react';
import { AppProvider, useApp } from './lib/store';
import { Nav, Toast, ConfirmDialog, PresentBar } from './components/chrome';
import { Hero, DashboardSection, LayersExplainer, BlocksSection, ReviewRhythm, ExportControls } from './components/sections';
import { BusinessBlueprint } from './components/BusinessBlueprint';

/** Applies print classes, opens the print dialog, then clears them. */
function usePrint() {
  const { printTarget, setPrintTarget } = useApp();
  useEffect(() => {
    if (!printTarget) return;
    const cls = printTarget.kind === 'blueprint' ? ['print-blueprint'] : printTarget.kind === 'worksheets' ? ['print-section', 'print-worksheet'] : ['print-section'];
    document.body.classList.add(...cls);
    const done = () => { document.body.classList.remove(...cls); setPrintTarget(null); };
    addEventListener('afterprint', done, { once: true });
    const t = setTimeout(() => window.print(), 60);
    return () => { clearTimeout(t); removeEventListener('afterprint', done); };
  }, [printTarget, setPrintTarget]);
}

function Page() {
  const { present, pIndex } = useApp();
  usePrint();
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Nav />
    <main id="main">
      <Hero />
      <DashboardSection current={present && pIndex === 0} />
      <LayersExplainer />
      <BlocksSection current={present && pIndex > 0} />
      <BusinessBlueprint />
      <ReviewRhythm />
      <ExportControls />
    </main>
    <footer><div className="wrap"><span>Business Building OS · A simplified adaptation of the One-Page Strategic Plan, with Harada-inspired goal planning, a Critical Number, quarterly priorities and KPIs.</span><span>Example company data is fictional and illustrative.</span></div></footer>
    <PresentBar />
    <Toast />
    <ConfirmDialog />
  </>;
}

export default function App() {
  return <AppProvider><Page /></AppProvider>;
}
