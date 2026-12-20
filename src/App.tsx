import { Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { CodePage } from './pages/CodePage';
import { RoadmapPage } from './pages/RoadmapPage';

export default function App() {
  const { pathname } = useLocation();
  return (
    <div className="page">
      <Header />
      <main key={pathname} className="enter">
        <Routes>
          <Route path="/" element={<RoadmapPage />} />
          <Route path="/day/:day" element={<RoadmapPage />} />
          <Route path="/code" element={<CodePage />} />
          <Route path="/code/:id" element={<CodePage />} />
          <Route path="*" element={<RoadmapPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
