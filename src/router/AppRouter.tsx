import { Routes, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import SwapPage from '../pages/SwapPage';
import SeatsPage from '../pages/SeatsPage';
import TestImagePage from '../pages/TestImagePage';

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/swap" element={<SwapPage />} />
      <Route path="/seats" element={<SeatsPage />} />
      <Route path="/test-image" element={<TestImagePage />} />
    </Routes>
  );
}
