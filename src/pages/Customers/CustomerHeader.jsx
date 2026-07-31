import { UserPlus, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function CustomerHeader() {
  return (
    <div
      className="
      rounded-[34px]
      bg-gradient-to-r
      from-violet-600
      via-fuchsia-500
      to-pink-500
      p-8
      shadow-2xl
      overflow-hidden
      relative
    "
    >
      {/* Glow */}

      <div className="absolute -left-20 -top-20 w-60 h-60 rounded-full bg-white/20 blur-3xl"></div>

      <div className="absolute -right-10 bottom-0 w-40 h-40 rounded-full bg-white/10 blur-2xl"></div>

      <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">

        {/* Right */}

        <div>

          <div className="flex items-center gap-3 mb-3">

            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">

              <Sparkles className="text-white" size={28} />

            </div>

            <div>

              <h1 className="text-3xl font-black text-white">

                زیباجویان

              </h1>

              <p className="text-white/80 mt-1">

                مدیریت اطلاعات، پرونده و جلسات زیباجویان

              </p>

            </div>

          </div>

        </div>

        {/* Left */}

        <Link
         to='/addCustomer'
          className="
          h-14
          px-7
          rounded-2xl
          bg-white
          text-violet-700
          font-bold
          flex
          items-center
          gap-3
          hover:scale-105
          transition
          shadow-xl
        "
        >
          <UserPlus size={22} />

          افزودن زیباجوی جدید

        </Link>

      </div>
    </div>
  );
}