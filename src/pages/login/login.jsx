
import { SectionLeft } from "./sectionLeft";
import { SectionRight } from "./sectionRight";


export default function Login() {
  


  return (
    <main
      dir="rtl"
      className="relative min-h-screen overflow-hidden bg-[#100b12] text-white"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-fuchsia-600/10 blur-[130px]" />

      <div className="pointer-events-none absolute -bottom-40 left-1/4 h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[130px]" />

      <div className="relative mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 md:grid-cols-2">
    {/* RIGHT SIDE */}
        <SectionRight/>
        {/* LEFT SIDE */}
<SectionLeft/>
    

      </div>
    </main>
  );
}
