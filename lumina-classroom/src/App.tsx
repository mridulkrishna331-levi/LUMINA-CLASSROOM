/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

import Home from './pages/Home';
import Classroom from './pages/Classroom';
import Settings from './pages/Settings';
import Materials from './pages/Materials';
import Community from './pages/Community';

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/classroom" element={<Classroom />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/materials" element={<Materials />} />
          <Route path="/community" element={<Community />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}