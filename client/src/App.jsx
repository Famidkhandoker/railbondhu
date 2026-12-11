import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing.jsx';
import ComingNext from './pages/ComingNext.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      {/* Next screens plug in here */}
      <Route path="*" element={<ComingNext />} />
    </Routes>
  );
}
