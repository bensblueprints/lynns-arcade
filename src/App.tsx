import { Routes, Route } from 'react-router';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import HistoryPage from './pages/HistoryPage';
import RepairPage from './pages/RepairPage';
import EventsPage from './pages/EventsPage';
import LinksPage from './pages/LinksPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/history" element={<HistoryPage />} />
      <Route path="/repair" element={<RepairPage />} />
      <Route path="/events" element={<EventsPage />} />
      <Route path="/links" element={<LinksPage />} />
    </Routes>
  );
}
