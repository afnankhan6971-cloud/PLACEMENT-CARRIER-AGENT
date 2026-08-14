import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from '../components/common/AdminSidebar';
import TopNavbar from '../components/common/TopNavbar';
import AIAssistantDrawer from '../components/ai/AIAssistantDrawer';

export default function AdminLayout() {
  const [isAIOpen, setIsAIOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex transition-colors">
      {/* Admin Sidebar */}
      <AdminSidebar />

      {/* Main Content Area */}
      <div className="flex-1 ml-64 transition-all duration-300 flex flex-col min-h-screen">
        <TopNavbar onOpenAI={() => setIsAIOpen(true)} portalType="admin" />
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>

      {/* AI Assistant Drawer */}
      <AIAssistantDrawer isOpen={isAIOpen} onClose={() => setIsAIOpen(false)} />
    </div>
  );
}
