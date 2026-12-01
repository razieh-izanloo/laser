import { Bell, Menu, Search, Settings, UserCircle2 } from "lucide-react";

const Header = ({ onMenuClick }) => {
  return (
    <header className="sticky top-0 z-30 h-20 bg-white/90 backdrop-blur-xl border-b border-[#EDE7DC]">
      <div className="h-full px-4 lg:px-8 flex items-center justify-between">

        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="lg:hidden w-11 h-11 rounded-xl bg-white border border-[#EDE7DC] flex items-center justify-center hover:bg-[#F7F4EF] transition"
          >
            <Menu size={22} />
          </button>

          <div className="hidden md:flex items-center bg-[#F7F4EF] rounded-xl px-4 h-11 w-[320px]">
            <Search size={18} className="text-[#9A9186]" />
            <input
              type="text"
              placeholder="جستجوی زیباجو..."
              className="flex-1 bg-transparent outline-none text-sm px-3 placeholder:text-[#9A9186]"
            />
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button className="relative w-11 h-11 rounded-xl bg-white border border-[#EDE7DC] hover:bg-[#F7F4EF] transition flex items-center justify-center">
            <Bell size={19} />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#B1503F]" />
          </button>

          <button className="hidden sm:flex w-11 h-11 rounded-xl bg-white border border-[#EDE7DC] hover:bg-[#F7F4EF] transition items-center justify-center">
            <Settings size={19} />
          </button>

          <div className="flex items-center gap-3 bg-white border border-[#EDE7DC] rounded-xl px-3 py-2">
            <div className="text-right hidden sm:block">
              <h3 className="text-sm font-bold text-[#262220]">مدیر سیستم</h3>
              <p className="text-xs text-[#9A9186]">خوش آمدید</p>
            </div>

            <div className="w-10 h-10 rounded-xl bg-[#a58284] flex items-center justify-center text-white shrink-0">
              <UserCircle2 size={22} />
            </div>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Header;