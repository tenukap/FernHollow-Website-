import { useEffect, useLayoutEffect, useRef } from 'react';
import { useRoute } from './router.jsx';
import PageLayout from './components/PageLayout.jsx';
import Home from './pages/Home.jsx';
import Article from './pages/Article.jsx';
import NotFound from './pages/NotFound.jsx';
import { articles } from './data/journal.js';

export default function App() {
  const route = useRoute();
  const { path, hash, restoreY } = route;
  const isHome = path === '/';
  const article = articles.find((a) => path === `/journal/${a.slug}`);
  const previousPath = useRef(null);

  useEffect(() => {
    if (isHome) document.title = 'Fernhollow | Flowers';
    else document.title = `${article ? article.title : 'Page not found'} | Fernhollow`;
  }, [isHome, article]);

  // after each navigation: go back to the saved spot, or to the section, or to the top
  useLayoutEffect(() => {
    const samePage = previousPath.current === path;
    previousPath.current = path;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = samePage && !calm ? 'smooth' : 'instant';
    if (restoreY !== null) window.scrollTo({ top: restoreY, behavior: 'instant' });
    else if (hash && document.getElementById(hash)) {
      document.getElementById(hash).scrollIntoView({ behavior });
      if (!samePage) {
        // web fonts can arrive late and move the section, so line it up again
        let userMoved = false;
        const mark = () => { userMoved = true; };
        const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
        inputs.forEach((type) => window.addEventListener(type, mark, { once: true, passive: true }));
        document.fonts.ready.then(() => {
          if (!userMoved) document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' });
          inputs.forEach((type) => window.removeEventListener(type, mark));
        });
      }
    } else window.scrollTo({ top: 0, behavior });
  }, [route]);

  if (isHome) return <Home />;
  return (
    <PageLayout>
      {article ? <Article key={path} article={article} /> : <NotFound />}
    </PageLayout>
  );
}
