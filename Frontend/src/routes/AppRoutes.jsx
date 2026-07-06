import { Routes, Route } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';

import Dashboard from '../pages/Dashboard';
import Recruiters from '../pages/Recruiters';
import Templates from '../pages/Templates';
import Campaigns from '../pages/Campaigns';
import Resume from '../pages/Resume';
import Analytics from '../pages/Analytics';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Settings from '../pages/Settings';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="recruiters" element={<Recruiters />} />
        <Route path="templates" element={<Templates />} />
        <Route path="campaigns" element={<Campaigns />} />
        <Route path="resume" element={<Resume />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

