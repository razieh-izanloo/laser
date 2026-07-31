import {
  Bell,
  Menu,
  Search,
  Settings,
  UserCircle2,
} from "lucide-react";

const Header = ({ onMenuClick }) => {
  return (
    <header className="sticky top-0 z-30 h-20 bg-white/70 backdrop-blur-2xl border-b border-white/40 shadow-sm">
      <div className="h-full px-4 lg:px-8 flex items-center justify-between">

        {/* Right */}
        <div className="flex items-center gap-3">

          {/* Mobile Menu */}
          <button
            onClick={onMenuClick}
            className="lg:hidden w-11 h-11 rounded-2xl bg-white shadow hover:scale-105 transition flex items-center justify-center"
          >
            <Menu size={22} />
          </button>

          {/* Search */}
          <div className="hidden md:flex items-center bg-white rounded-2xl px-4 h-12 shadow-sm border border-gray-100 w-[320px]">

            <Search
              size={20}
              className="text-gray-400"
            />

            <input
              type="text"
              placeholder="جستجوی زیباجو..."
              className="flex-1 bg-transparent outline-none text-sm px-3 placeholder:text-gray-400"
            />
          </div>

        </div>

        {/* Left */}
        <div className="flex items-center gap-3">

          {/* Notification */}
          <button className="relative w-12 h-12 rounded-2xl bg-white shadow hover:bg-violet-50 transition">

            <Bell
              className="mx-auto mt-3"
              size={20}
            />

            <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-red-500"></span>

          </button>

          {/* Settings */}
          <button className="hidden sm:flex w-12 h-12 rounded-2xl bg-white shadow hover:bg-violet-50 transition items-center justify-center">

            <Settings size={20} />

          </button>

          {/* User */}
          <div className="flex items-center gap-3 bg-white rounded-2xl shadow px-3 py-2">

            <div className="text-right hidden sm:block">

              <h3 className="text-sm font-bold text-gray-700">
                مدیر سیستم
              </h3>

              <p className="text-xs text-gray-400">
                خوش آمدید
              </p>

            </div>

            <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-violet-500 flex items-center justify-center text-white">

              <UserCircle2 size={28} />

            </div>

          </div>

        </div>

      </div>
    </header>
  );
};

export default Header;