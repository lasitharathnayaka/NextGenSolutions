import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Snowflake, X } from 'lucide-react';
import { Navbar } from '@/components/customer/Navbar';
import { AdminNavbar } from '@/components/admin/AdminNavbar';
import { Footer } from '@/components/customer/Footer';
import { WhatsAppFloatingButton } from '@/components/customer/WhatsAppFloatingButton';
import { ChristmasSnowfall } from '@/components/customer/ChristmasSnowfall';
import { ChristmasTreeBadge } from '@/components/customer/ChristmasTreeBadge';
import { ChristmasSantaSleigh } from '@/components/customer/ChristmasSantaSleigh';
import { ChristmasCountdown } from '@/components/customer/ChristmasCountdown';
import { useAuth } from '@/contexts/AuthContext';

export function CustomerLayout() {
  const { isAdminOrStaff } = useAuth();
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [bannerVisible, setBannerVisible] = useState(true);

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900">
      <ChristmasSnowfall enabled={snowEnabled} />
      <ChristmasSantaSleigh visible={snowEnabled} />

      {bannerVisible && (
        <div className="relative z-50 bg-gradient-to-r from-[#0c4a6e] via-[#0369a1] to-[#0f172a] px-4 py-1.5 text-center text-[11px] font-medium text-sky-50 border-b border-sky-400/20">
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-2.5 pr-20 sm:pr-28">
            <span className="truncate">
              🎄 Season&apos;s Greetings from{' '}
              <strong className="font-bold text-white">NextGenSolution</strong>!
              <span className="hidden lg:inline">
                {' '}
                Merry Christmas &amp; Happy Holidays — Explore Festive Tech Deals ❄️
              </span>
            </span>
            <ChristmasCountdown />
          </div>
          <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSnowEnabled((prev) => !prev)}
              title={snowEnabled ? 'Pause snow' : 'Enable snow'}
              className="inline-flex items-center gap-1 rounded-full border border-sky-300/30 bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-sky-100 hover:bg-white/20 transition cursor-pointer"
            >
              <Snowflake className="h-3 w-3" />
              <span className="hidden sm:inline">
                {snowEnabled ? 'Snow On' : 'Snow Off'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setBannerVisible(false)}
              aria-label="Dismiss holiday banner"
              className="rounded p-0.5 text-sky-200/80 hover:bg-white/10 hover:text-white transition cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {isAdminOrStaff ? <AdminNavbar /> : <Navbar />}
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ChristmasTreeBadge visible={snowEnabled} />
      {!isAdminOrStaff && <WhatsAppFloatingButton showSanta={snowEnabled} />}
    </div>
  );
}
