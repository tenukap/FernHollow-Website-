import { useEffect } from 'react';
import { useRoute } from './router.jsx';
import PageLayout from './components/PageLayout.jsx';
import Home from './pages/Home.jsx';
import Flowers from './pages/Flowers.jsx';
import Weddings from './pages/Weddings.jsx';
import About from './pages/About.jsx';
import Journal from './pages/Journal.jsx';
import Article from './pages/Article.jsx';
import Enquire from './pages/Enquire.jsx';
import NotFound from './pages/NotFound.jsx';
import { articles } from './data/journal.js';

const pages = {
  '/flowers': { title: 'Flowers', Page: Flowers },
  '/weddings': { title: 'Weddings & events', Page: Weddings },
  '/about': { title: 'About', Page: About },
  '/journal': { title: 'Journal', Page: Journal },
  '/enquire': { title: 'Enquire', Page: Enquire },
};

function match(path) {
  if (pages[path]) return pages[path];
  const article = articles.find((a) => path === `/journal/${a.slug}`);
  if (article) return { title: article.title, Page: Article, props: { article } };
  return { title: 'Page not found', Page: NotFound };
}

export default function App() {
  const { path, search } = useRoute();
  const isHome = path === '/';
  const route = isHome ? null : match(path);

  useEffect(() => {
    document.title = route ? `${route.title} | Fernhollow` : 'Fernhollow | Flowers';
  }, [route]);

  if (isHome) return <Home />;
  const { Page, props } = route;
  return (
    <PageLayout>
      <Page key={path + search} {...props} />
    </PageLayout>
  );
}
