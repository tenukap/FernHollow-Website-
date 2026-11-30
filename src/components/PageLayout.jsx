import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { useRoute } from '../router.jsx';

export default function PageLayout({ children }) {
  const { path } = useRoute();
  return (
    <div className="page">
      <div className="sky" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      {/* keyed by path so the mobile menu closes after navigating */}
      <Header key={path} />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
