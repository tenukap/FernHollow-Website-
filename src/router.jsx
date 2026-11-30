import { createContext, useContext, useEffect, useState } from 'react';

// A small History API router. vercel.json sends every path to index.html,
// then this decides what to show. "/#flowers" means: home page, flowers section.
const RouteContext = createContext(null);
// These used to be separate pages. They are now sections of the home page.
const sectionPaths = ['flowers', 'weddings', 'about', 'journal', 'enquire'];

const read = (restoreY = null) => {
  let path = window.location.pathname.replace(/\/+$/, '') || '/';
  // old links such as /flowers keep working: rewrite them before anything is drawn
  const moved = sectionPaths.find((id) => path === `/${id}`);
  if (moved) {
    window.history.replaceState(window.history.state, '', `/${window.location.search}#${moved}`);
    path = '/';
  }
  return { path, search: window.location.search, hash: window.location.hash.slice(1), restoreY };
};

export function navigate(to) {
  // remember where we were, so the Back button can return to the same spot
  window.history.replaceState({ y: window.scrollY }, '');
  window.history.pushState({}, '', to);
  window.dispatchEvent(new PopStateEvent('popstate', { state: null }));
}

export function Router({ children }) {
  const [route, setRoute] = useState(() => read());
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    const sync = (e) => setRoute(read(e.state?.y ?? null));
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);
  return <RouteContext.Provider value={route}>{children}</RouteContext.Provider>;
}

export const useRoute = () => useContext(RouteContext);

export function Link({ to, onClick, children, ...rest }) {
  const handle = (e) => {
    onClick?.(e);
    // let the browser handle "open in new tab" and similar clicks
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };
  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
