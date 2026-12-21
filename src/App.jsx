import { ThemeProvider } from 'next-themes';
import { HashRouter, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import Home from './pages/Home';
import TermsAndConditions from './pages/TermsAndConditions';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Support from './pages/Support';
import Tickets from './pages/Tickets';

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/pledgeproof/terms" element={<TermsAndConditions />} />
          <Route path="/pledgeproof/privacy" element={<PrivacyPolicy />} />
          <Route path="/support" element={<Support />} />
          <Route path="/tickets" element={<Tickets />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </HashRouter>
    </ThemeProvider>
  );
}
