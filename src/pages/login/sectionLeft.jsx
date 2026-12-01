export const SectionLeft= () => {
  return (
    <section className="relative hidden min-h-screen overflow-hidden md:block">
      <img
        src="/images/joel-model.jpg"
        alt="JOEL Beauty"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-gradient-to-l from-[#100b12]/90 via-[#100b12]/25 to-transparent" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#100b12] via-transparent to-[#100b12]/30" />

      <div className="relative flex h-screen flex-col justify-between p-12 xl:p-16">
        {/* Brand */}
        <div dir="ltr">
          <p className="text-xs tracking-[0.45em] text-[#d9a8d0]">
            JOEL LASER CENTER
          </p>

          <div className="mt-4 h-px w-24 bg-gradient-to-r from-[#d99bcf] to-transparent" />
        </div>

        {/* Content */}
        <div className="max-w-sm space-y-8">
          <div className="space-y-5">
            {[
              { icon: Gem, title: "زیبایی ماندگار" },
              { icon: ShieldCheck, title: "تجهیزات پیشرفته" },
              { icon: Heart, title: "تخصص و تجربه بالا" },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="flex items-center gap-4 text-sm text-white/80"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-full border border-[#d9a5d1]/40 bg-black/20 text-[#e6b6dc]">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>

                  {item.title}
                </div>
              );
            })}
          </div>
        </div>

        <div dir="ltr" className="font-serif text-3xl italic text-[#dba7d1]">
          Beauty is Confidence...
        </div>
      </div>
    </section>
  );
};
