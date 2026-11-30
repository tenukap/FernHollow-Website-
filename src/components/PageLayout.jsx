import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { useRoute } from '../router.jsx';

// layout for the pages that stand on their own: journal articles and "not found"
export default function PageLayout({ children }) {
  const { path } = useRoute();
  return (
    <div className="page">
      <div className="sky" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Header key={path} active={path.startsWith('/journal/') ? 'journal' : ''} solid />
      <main className="page-main">{children}</main>
      <Footer cta />
    </div>
  );
}
