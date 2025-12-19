
import React from 'react';
import { Icons } from '../constants';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', name: 'Dashboard', icon: <Icons.Home /> },
    { id: 'curriculum', name: 'Curriculum', icon: <Icons.Book /> },
    { id: 'quiz', name: 'Practice Quiz', icon: <Icons.Quiz /> },
    { id: 'tutor', name: 'AI Tutor', icon: <Icons.Chat /> },
    { id: 'about', name: 'About', icon: <Icons.Info /> },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen fixed left-0 top-0">
      <div className="p-6 border-b border-slate-200">
        <h1 className="text-xl font-bold text-red-600">Grade 9 CS</h1>
        <p className="text-xs text-slate-500 uppercase font-semibold mt-1 tracking-wider">Nepal Companion</p>
      </div>
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === item.id
                ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.name}</span>
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-200">
        <div className="bg-slate-100 rounded-lg p-3 text-xs text-slate-500">
          Source: MoEST, CDC Nepal (2081 B.S.)
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
