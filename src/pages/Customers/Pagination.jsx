import {
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

export default function Pagination() {
  return (
    <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-5">

      <p className="text-gray-500 text-sm">

        نمایش 1 تا 10 از 245 زیباجو

      </p>

      <div className="flex items-center gap-2">

        <button className="w-11 h-11 rounded-2xl bg-white shadow hover:bg-violet-100 transition">

          <ChevronRight className="mx-auto" size={20} />

        </button>

        <button className="w-11 h-11 rounded-2xl bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow-lg">

          1

        </button>

        <button className="w-11 h-11 rounded-2xl bg-white shadow hover:bg-violet-100 transition">

          2

        </button>

        <button className="w-11 h-11 rounded-2xl bg-white shadow hover:bg-violet-100 transition">

          3

        </button>

        <button className="w-11 h-11 rounded-2xl bg-white shadow hover:bg-violet-100 transition">

          4

        </button>

        <button className="w-11 h-11 rounded-2xl bg-white shadow hover:bg-violet-100 transition">

          <ChevronLeft className="mx-auto" size={20} />

        </button>

      </div>

    </div>
  );
}