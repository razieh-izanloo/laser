import { useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Flower2, UserRound } from "lucide-react";
const API_URL = "http://localhost:8000/api";

export const SectionRight = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);

  const credentialsRef = useRef(null);

  // Login Request
  const { data, error, isFetching, refetch } = useQuery({
    queryKey: ["login"],
    queryFn: async () => {
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "نام کاربری یا رمز عبور اشتباه است");
      }

      return result;
    },
    enabled: false,
    retry: false,
  });

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) return;

    credentialsRef.current = {
      username,
      password,
      remember,
    };

    const result = await refetch();

    if (result.isSuccess) {
      // ذخیره توکن بعد از ورود موفق
      const token = result.data?.token;

      if (token) {
        if (remember) {
          localStorage.setItem("joel_token", token);
        } else {
          sessionStorage.setItem("joel_token", token);
        }
      }

      // انتقال به داشبورد
      window.location.href = "/dashboard";
    }
  };
  return (
    <section className="relative flex min-h-screen items-center justify-center px-5 py-1 sm:px-10">
      <div className="w-full max-w-[460px]">
        {/* Mobile Brand */}
        <div className="mb-12 flex flex-col items-center lg:hidden">
          <Flower2 size={42} className="mb-3 text-[#dfa9d5]" />

          <span
            dir="ltr"
            className="font-serif text-4xl tracking-[0.2em] text-[#e5b3da]"
          >
            JOEL
          </span>

          <span className="mt-2 text-[10px] tracking-[0.4em] text-white/40">
            LASER CENTER
          </span>
        </div>

        {/* Desktop Logo */}
        <div className="mb-1 hidden flex-col items-center lg:flex">
          <div className="mb-4 grid h-16 w-16 place-items-center rounded-full border border-[#d9a5d1]/40 bg-[#d9a5d1]/10 text-[#e8b9df] shadow-[0_0_45px_rgba(211,139,201,.13)]">
            <Flower2 size={32} strokeWidth={1.3} />
          </div>

          <h2
            dir="ltr"
            className="font-serif text-5xl tracking-[0.2em] text-[#e4b0d8]"
          >
            JOEL
          </h2>

          <span className="mt-3 text-[10px] tracking-[0.48em] text-white/40">
            LASER CENTER
          </span>
        </div>

        {/* Login Card */}
        <div className="rounded-[30px] border border-[#d9a5d1]/20 bg-white/[0.055] p-2 shadow-[0_25px_100px_rgba(0,0,0,.4)] backdrop-blur-2xl lg:p-9">
          <span className="mb-3 block text-center text-sm">
            ورود به پنل مدیریت
          </span>
          {/* Divider */}
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d9a5d1]/50" />
            <span className="text-[#dba6d1]">◇</span>
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d9a5d1]/50" />
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Username */}
            <div>
              <div className="flex h-[43px] lg:h-[58px] items-center gap-3 rounded-full border border-[#e2b3d8]/20 bg-white/[0.045] px-5 transition focus-within:border-[#dca1d1] focus-within:shadow-[0_0_0_4px_rgba(205,132,192,.08)]">
                <UserRound size={20} className="shrink-0 text-[#d9a5d1]" />

                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="شماره موبایل یا نام کاربری"
                  autoComplete="username"
                  required
                  className="w-full bg-transparent  text-[12px] sm:text-sm text-white outline-none placeholder:text-white/30"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex h-[43px] lg:h-[58px] items-center gap-3 rounded-full border border-[#e2b3d8]/20 bg-white/[0.045] px-5 transition focus-within:border-[#dca1d1] focus-within:shadow-[0_0_0_4px_rgba(205,132,192,.08)]">
                <LockKeyhole size={20} className="shrink-0 text-[#d9a5d1]" />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="رمز عبور خود را وارد کنید"
                  autoComplete="current-password"
                  required
                  className="w-full bg-transparent text-[12px] sm:text-sm text-white outline-none placeholder:text-white/30"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-white/40 transition hover:text-[#e8b9df]"
                  aria-label="نمایش یا مخفی کردن رمز"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between sm:gap-3 text-[12px] sm:text-xs">
              <label className="flex cursor-pointer items-center gap-2 text-white/55">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 accent-[#d58bc8]"
                />
                مرا به خاطر بسپار
              </label>

              <button
                type="button"
                className="text-[#dca7d2] transition hover:text-white"
              >
                رمز عبور را فراموش کرده‌اید؟
              </button>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-center text-xs text-red-300">
                {error.message || "خطا در ورود به حساب کاربری"}
              </div>
            )}

            {/* Success / Loading */}
            <button
              type="submit"
              disabled={isFetching}
              className="group mt-3 text-[12px] sm:text-[16px] flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-l from-[#c77dbb] via-[#dca1d1] to-[#b86cae] px-6 py-2 lg:py-4 font-semibold text-[#241321] shadow-[0_10px_35px_rgba(196,117,184,.22)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_42px_rgba(196,117,184,.35)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isFetching ? (
                <>
                  <Loader2 size={19} className="animate-spin" />
                  در حال ورود...
                </>
              ) : (
                <>
                  ورود
                  <ArrowLeft
                    size={19}
                    className="transition group-hover:-translate-x-1"
                  />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="mt-1 flex items-center justify-center gap-2 text-[11px] text-white/35">
          <Flower2 size={16} className="text-[#d9a5d1]" />

          <span>JOEL Laser Center</span>

          <span className="text-[#d9a5d1]">•</span>

          <span>زیبایی فراتر از محدودیت</span>
        </div>
      </div>
    </section>
  );
};
