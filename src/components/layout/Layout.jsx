import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import Navbar from './Navbar.jsx';
import TaskModal from '../tasks/TaskModal.jsx';

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false); // desktop: slim sidebar
  const [drawerOpen, setDrawerOpen] = useState(false); // mobile: slide-out drawer
  return (
    <div className="min-h-screen">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <div className={`transition-all duration-300 ${collapsed ? 'lg:pl-20' : 'lg:pl-64'}`}>
        <Navbar onMenu={() => setDrawerOpen(true)} />
        <main className="mx-auto min-w-0 max-w-[1500px] p-4 sm:p-6"><Outlet /></main>
      </div>
      <TaskModal />
    </div>
  );
}
