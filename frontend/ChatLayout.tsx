import ChatSidebar from '@/frontend/components/ChatSidebar';
import { Outlet } from 'react-router';
import { useState } from 'react';

export default function ChatLayout() {
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);

  return (
    <div className="flex h-screen">
      <div className="flex-1 relative">
        <Outlet context={{ 
          isSidebarVisible, 
          toggleSidebar: () => setIsSidebarVisible(!isSidebarVisible),
          closeSidebar: () => setIsSidebarVisible(false)
        }} />
      </div>
      <ChatSidebar 
        isVisible={isSidebarVisible} 
        onClose={() => setIsSidebarVisible(false)} 
      />
    </div>
  );
}
