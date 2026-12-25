import React, { useState } from 'react';
import { Navbar } from '../Navbar';
import { Sidebar } from '../Sidebar';
import { AnnouncementBanner } from '../AnnouncementBanner';

export const AppShell = ({ children, maxWidth = 'max-w-6xl', showAnnouncement = false }) => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      {showAnnouncement && <AnnouncementBanner />}
      <Navbar
        onOpenMobileSidebar={() => setMobileNavOpen(true)}
        hasSidebar
      />

      <div className="flex-grow flex relative">
        {/* Desktop Sidebar */}
        <Sidebar />

        {/* Mobile / Tablet Slide-over Sidebar */}
        {mobileNavOpen && (
          <div
            className="fixed inset-0 z-50 md:hidden flex"
            role="dialog"
            aria-modal="true"
          >
            <div
              className="fixed inset-0 bg-[#0B1020]/60 backdrop-blur-sm"
              onClick={() => setMobileNavOpen(false)}
            />
            <div className="relative z-10 w-72 max-w-[85vw] h-full">
              <Sidebar mobile onClose={() => setMobileNavOpen(false)} />
            </div>
          </div>
        )}

        <main className={`flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-6 lg:py-8 ${maxWidth} mx-auto w-full page-enter`}>
          {children}
        </main>
      </div>
    </div>
  );
};
