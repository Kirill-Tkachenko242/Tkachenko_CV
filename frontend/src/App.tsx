import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { ArchitecturePage } from './pages/ArchitecturePage';
import { HomePage } from './pages/HomePage';
import { MatcherPage } from './pages/MatcherPage';
import { TerminalPage } from './pages/TerminalPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/architecture" element={<ArchitecturePage />} />
            <Route path="/ai-matcher" element={<MatcherPage />} />
            <Route path="/terminal" element={<TerminalPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
