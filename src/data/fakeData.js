import {
  Users,
  Sparkles,
  CalendarDays,
  Wallet,
} from "lucide-react";

/* ===========================
   Stat Cards
=========================== */

export const statCards = [
  {
    id: 1,
    title: "زیباجویان",
    value: "324",
    subtitle: "کل زیباجویان",
    icon: Users,
    color: "from-violet-600 to-fuchsia-500",
    change: "+12%",
  },
  {
    id: 2,
    title: "جلسات امروز",
    value: "28",
    subtitle: "جلسه انجام شده",
    icon: Sparkles,
    color: "from-pink-500 to-rose-500",
    change: "+8%",
  },
  {
    id: 3,
    title: "نوبت‌های امروز",
    value: "14",
    subtitle: "در انتظار",
    icon: CalendarDays,
    color: "from-sky-500 to-cyan-500",
    change: "+5%",
  },
  {
    id: 4,
    title: "درآمد ماه",
    value: "۸۵ میلیون",
    subtitle: "تومان",
    icon: Wallet,
    color: "from-emerald-500 to-teal-500",
    change: "+18%",
  },
];

/* ===========================
   Chart Data
=========================== */

export const chartData = [
  { month: "فروردین", sessions: 32 },
  { month: "اردیبهشت", sessions: 45 },
  { month: "خرداد", sessions: 60 },
  { month: "تیر", sessions: 74 },
  { month: "مرداد", sessions: 67 },
  { month: "شهریور", sessions: 91 },
];

/* ===========================
   Customers
=========================== */

export const customers = [
  {
    id: 1,
    name: "نگین احمدی",
    phone: "09121234567",
    sessions: 6,
    lastVisit: "1404/03/18",
    status: "فعال",
  },
  {
    id: 2,
    name: "سارا محمدی",
    phone: "09190000000",
    sessions: 3,
    lastVisit: "1404/03/15",
    status: "درحال درمان",
  },
  {
    id: 3,
    name: "الهام رضایی",
    phone: "09351111111",
    sessions: 8,
    lastVisit: "1404/03/10",
    status: "پایان درمان",
  },
  {
    id: 4,
    name: "مریم رضوی",
    phone: "09125556666",
    sessions: 2,
    lastVisit: "1404/03/05",
    status: "فعال",
  },
  {
    id: 5,
    name: "زهرا نادری",
    phone: "09357778888",
    sessions: 7,
    lastVisit: "1404/03/01",
    status: "درحال درمان",
  },
];

/* ===========================
   Appointments
=========================== */

export const appointments = [
  {
    id: 1,
    name: "نگین احمدی",
    phone: "09121234567",
    time: "10:30",
    status: "waiting",
  },
  {
    id: 2,
    name: "سارا محمدی",
    phone: "09190000000",
    time: "11:15",
    status: "done",
  },
  {
    id: 3,
    name: "الهام رضایی",
    phone: "09351111111",
    time: "14:00",
    status: "cancelled",
  },
  {
    id: 4,
    name: "مریم رضوی",
    phone: "09125556666",
    time: "16:45",
    status: "waiting",
  },
];

/* ===========================
   Reminders
=========================== */

export const reminders = [
  {
    id: 1,
    title: "تماس با نگین احمدی",
    description: "۴۵ روز از آخرین جلسه گذشته است.",
    date: "امروز",
    type: "warning",
  },
  {
    id: 2,
    title: "جلسه فردا",
    description: "سارا محمدی ساعت ۱۰:۳۰ مراجعه دارد.",
    date: "1404/04/22",
    type: "primary",
  },
  {
    id: 3,
    title: "پرداخت معوق",
    description: "الهام رضایی هنوز هزینه جلسه را پرداخت نکرده است.",
    date: "دیروز",
    type: "danger",
  },
  {
    id: 4,
    title: "پایان پکیج",
    description: "پکیج مریم رضوی فقط یک جلسه باقی مانده است.",
    date: "این هفته",
    type: "success",
  },
];