import React, { useState, useRef, Fragment } from "react";
import { Printer } from "lucide-react";
import SignatureCanvas from "react-signature-canvas";
import { useLocation, useNavigate } from "react-router-dom";

/**
 * LaserClinicForm
 * -----------------------------------------------------------------------
 * فرم دو صفحه‌ای شامل:
 *   صفحه ۱: نکات مهم + تعهدنامه
 *   صفحه ۲: فرم مشخصات و سوابق پزشکی بیمار
 *
 * نکات پیاده‌سازی:
 *  - هر دو صفحه اندازه A4 دارند (چه روی صفحه و چه هنگام چاپ).
 *  - در موبایل عرض صفحه ثابت (210mm) می‌ماند تا چیدمان به‌هم نریزد؛
 *    کاربر با pinch-zoom مرورگر زوم می‌کند و تایپ می‌کند (اسکرول افقی/عمودی آزاد است).
 *    فقط مطمئن شوید در index.html متا تگ viewport زوم را غیرفعال نکرده باشد، یعنی از
 *    <meta name="viewport" content="width=device-width, initial-scale=1" />
 *    استفاده کنید و user-scalable=no یا maximum-scale=1 نگذارید.
 *  - همه‌ی فیلدها required هستند. رادیو و اینپوت‌های متنی/تاریخی با اتریبیوت
 *    native required اعتبارسنجی می‌شوند. گروه‌های چک‌باکس (سوابق پزشکی/دارویی)
 *    چون HTML به‌صورت بومی «حداقل یکی» را پشتیبانی نمی‌کند، با جاوااسکریپت
 *    اعتبارسنجی می‌شوند.
 *  - دکمه‌ی چاپ فقط روی صفحه دیده می‌شود (print:hidden) و با کلیک، بعد از
 *    اعتبارسنجی، window.print() صدا زده می‌شود.
 * -----------------------------------------------------------------------
 */

const initialState = {
  // صفحه ۱ - تعهدنامه
  consentFullName: "",
  consentDate: "",
  consentPackage: "",

  // صفحه ۲ - اطلاعات اداری
  fileCode: "0113", // ق/  -- کد پرونده (در صورت نیاز قابل ویرایش)
  packageNo: "",
  nextNo: "",

  // مشخصات فردی
  lastName: "",
  maritalStatus: "",
  visitDate: "",
  gender: "",
  birthDate: "",
  education: "",
  occupation: "",
  address: "",
  mobilePhone: "",
  landlinePhone: "",

  // نحوه آشنایی
  referralSource: "",
  referralName: "",

  // ناحیه هدف
  targetAreas: "",

  // سوابق پزشکی (چک‌باکس - حداقل یکی الزامی)
  medicalHistory: {
    thyroid: false,
    ovarianCyst: false,
    infertility: false,
    infectiousDisease: false,
    hormonalDisorders: false,
    periodDisorders: false,
    diabetes: false,
    facialHerpes: false,
    genitalHerpes: false,
    genitalWarts: false,
    creamSensitivity: false,
    skinDrugSensitivity: false,
    hiv: false,
    hepatitis: false,
    none: false,
  },
  creamSensitivityName: "",

  // سوابق دارویی (چک‌باکس - حداقل یکی الزامی)
  medicationHistory: {
    minoxidil: false,
    peelingCream: false,
    cortisone: false,
    antibiotic: false,
    roaccutane: false,
    none: false,
  },
  otherMedication: "",
  otherMedicalHistory: "",

  // داروهای هورمونی
  hormonalMedUsed: "",
  hormonalMedName: "",
  hormonalMedStart: "",
  hormonalMedEnd: "",

  // سابقه لیزر
  laserHistoryUsed: "",
  laserArea: "",
  laserType: "",
  laserSessions: "",
  laserStart: "",
  laserEnd: "",

  // بارداری
  pregnant: "",

  // حساسیت و آلرژی
  allergyHistory: "",

  // سابقه پوستی
  skinConditionHistory: "",

  // آفتاب گرفتن
  sunExposure: "",

  // ویتیلیگو و ...
  skinDiseaseHistory: "",
};

const medicalHistoryLabels = {
  thyroid: "اختلالات تیروئید",
  ovarianCyst: "کیست تخمدان",
  infertility: "نازایی",
  infectiousDisease: "بیماری عفونی",
  hormonalDisorders: "اختلالات هورمونی",
  periodDisorders: "اختلالات پریود",
  diabetes: "دیابت",
  facialHerpes: "تبخال صورت",
  genitalHerpes: "تبخال تناسلی",
  genitalWarts: "زگیل تناسلی",
  creamSensitivity: "حساسیت به کرم‌های موضعی (با ذکر نام)",
  skinDrugSensitivity: "سابقه بیماری یا حساسیت پوستی، دارویی",
  hiv: "HIV",
  hepatitis: "هپاتیت",
  none: "هیچکدام",
};

const medicationHistoryLabels = {
  minoxidil: "مینوکسیدیل",
  peelingCream: "کرم یا پماد لایه‌بردار",
  cortisone: "کورتون یا استروئید",
  antibiotic: "آنتی‌بیوتیک (در دو هفته اخیر)",
  roaccutane: "راکوتان",
  none: "هیچکدام",
};

function Label({ children, required = true, className = "" }) {
  return (
    <span className={`text-[13px] leading-6 ${className}`}>
      {children}
      {required && <span className="text-red-600"> *</span>}
    </span>
  );
}

function TextField({
  label,
  value,
  onChange,
  required = true,
  type = "text",
  className = "",
}) {
  return (
    <label className={`flex items-baseline gap-2 ${className}`}>
      <Label required={required}>{label}</Label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        className="flex-1 min-w-0 border-b border-gray-500 bg-transparent outline-none px-1 py-0.5 text-[13px] focus:border-b-2 focus:border-black"
      />
    </label>
  );
}

function RadioGroup({
  name,
  label,
  options,
  value,
  onChange,
  required = true,
  element
}) {
  return (
    <div className="flex items-center gap-4 flex-wrap">
      <Label required={required}>{label}</Label>
      {options.map((opt, index) => (
        <Fragment key={opt.value}>
          <label className="flex items-center gap-1 text-[13px]">
            <input
              type="radio"
              name={name}
              required={required}
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
              className="w-4 h-4 accent-black"
              />
            {opt.label}
          </label>
              {(element && index === 0) && element}
        </Fragment>
      ))}
    </div>
  );
}

function CheckboxGroup({ items, values, onToggle, labels }) {
  return (
    <div className="grid grid-cols-1 gap-1">
      {items.map((key) => (
        <label key={key} className="flex items-center gap-2 text-[13px]">
          <input
            type="checkbox"
            checked={values[key]}
            onChange={() => onToggle(key)}
            className="w-4 h-4 accent-black"
          />
          {labels[key]}
        </label>
      ))}
    </div>
  );
}

export default function FormAddCustomer() {
  const [form, setForm] = useState(initialState);
const sigRef = useRef();

  const setField = (name, value) => setForm((f) => ({ ...f, [name]: value }));

  const toggleCheckbox = (group, key) =>
    setForm((f) => ({
      ...f,
      [group]: { ...f[group], [key]: !f[group][key] },
    }));

  const handleChange = (name) => (e) => setField(name, e.target.value);

  function handleSubmit(e) {
    e.preventDefault();
const signature = sigRef.current
    .getTrimmedCanvas()
    .toDataURL("image/png");
    const errors = [];

    const medicalHistoryChecked = Object.values(form.medicalHistory).some(
      Boolean,
    );
    if (!medicalHistoryChecked) {
      errors.push(
        "لطفاً در بخش «سابقه بیماری‌ها» حداقل یک گزینه (یا «هیچکدام») را انتخاب کنید.",
      );
    }

    const medicationHistoryChecked = Object.values(form.medicationHistory).some(
      Boolean,
    );
    if (!medicationHistoryChecked) {
      errors.push(
        "لطفاً در بخش «سابقه مصرف داروها» حداقل یک گزینه (یا «هیچکدام») را انتخاب کنید.",
      );
    }

    if (errors.length) {
      alert(errors.join("\n"));
      return;
    }

    // window.print();
  }
const navigate = useNavigate()
const location = useLocation()
const isPageAdd = location.pathname.includes('/add')

return (
    <>
    <button onClick={() => navigate(-1)}>بازگشت</button>
    <form
      onSubmit={handleSubmit}
      dir="rtl"
      lang="fa"
    >
      <style>{`
        @page { size: A4; margin: 12mm; }
        @media print {
          .print-page { box-shadow: none !important; margin: 0 !important; page-break-after: always; }
          .print-page:last-child { page-break-after: auto; }
          .no-print { display: none !important; }
        }
        @media screen {
          .print-page { width: 210mm; min-height: 297mm; }
        }
      `}</style>

              {/* ---------------- صفحه ۲: فرم مشخصات و سوابق پزشکی ---------------- */}
        <div
          className="print-page mx-auto bg-white shadow-lg mt-6 p-5 text-[13px] leading-7"
          style={{ width: "210mm", minHeight: "297mm" }}
        >
          {/* ردیف بالای فرم: کد پرونده / پکیج / بعدی */}
          <div className="flex justify-between items-center mb-5">
                      <div className="border border-black px-3 py-1 rounded flex items-center gap-2">
              <span>بعدی:</span>
              <input
                type="text"
                required
                value={form.nextNo}
                onChange={handleChange("nextNo")}
                className="w-16 bg-transparent outline-none text-center"
              />
            </div>

            <div className="border border-black px-3 py-1 rounded flex items-center gap-2">
              <span>پکیج:</span>
              <input
                type="text"
                required
                value={form.packageNo}
                onChange={handleChange("packageNo")}
                className="w-20 bg-transparent outline-none text-center"
              />
            </div>
                        <div className="border border-black px-3 py-1 rounded flex items-center gap-2">
              <span>ق/</span>
              <input
                type="text"
                required
                value={form.fileCode}
                onChange={handleChange("fileCode")}
                className="w-16 bg-transparent outline-none text-center"
              />
            </div>

          </div>

          {/* مشخصات فردی */}
          <div className="grid grid-cols-3 gap-x-6 gap-y-3 mb-4">
            <TextField
              label="نام و نام خانوادگی:"
              value={form.lastName}
              onChange={handleChange("lastName")}
            />
            <TextField
              label="تاریخ مراجعه:"
              type="date"
              value={form.visitDate}
              onChange={handleChange("visitDate")}
            />
            <TextField
              label="وضعیت تاهل"
              value={form.maritalStatus}
              onChange={handleChange("maritalStatus")}
            />

            <TextField
              label="تاریخ تولد:"
              type="date"
              value={form.birthDate}
              onChange={handleChange("birthDate")}
            />
              <RadioGroup
                name="gender"
                label="جنسیت:"
                value={form.gender}
                onChange={(v) => setField("gender", v)}
                options={[
                  { value: "female", label: "زن" },
                  { value: "male", label: "مرد" },
                ]}
              />
              <TextField
                label="شغل:"
                value={form.occupation}
                onChange={handleChange("occupation")}
              />
            <TextField
              label="تحصیلات:"
              value={form.education}
              onChange={handleChange("education")}
            />

<TextField
  label="تلفن ثابت:"
  type="tel"
  value={form.landlinePhone}
  onChange={handleChange("landlinePhone")}
/>
<TextField
  label="تلفن همراه:"
  type="tel"
  value={form.mobilePhone}
  onChange={handleChange("mobilePhone")}
/>
            <TextField
              label="آدرس:"
              value={form.address}
              onChange={handleChange("address")}
            />

          </div>

          {/* نحوه آشنایی */}
          <div className="flex items-center border border-black rounded p-3 mb-4">
          <div className="min-w-fit">نحوه آشنایی با مرکز:</div>
            <RadioGroup
              name="referralSource"
              value={form.referralSource}
              element={
                            <div className="mt-2 w-[66%]">
              <TextField
                label="ذکر نام:"
                value={form.referralName}
                onChange={handleChange("referralName")}
              />
            </div>
              }
              onChange={(v) => setField("referralSource", v)}
              options={[
                { value: "friends", label: "از طریق دوستان" },
                { value: "ads", label: "از طریق تبلیغات" },
                { value: "telegram", label: "تلگرام" },
                { value: "sms", label: "SMS" },
                { value: "instagram", label: "اینستاگرام" },
                { value: "magazine", label: "مجلات" },
                { value: "site", label: "سایت این مرکز" },
                { value: "other", label: "غیره" },
              ]}
            />
          </div>

          {/* ناحیه هدف */}
          <div className="mb-4">
            <TextField
              label="برای از بین بردن موهای چه مناطقی مراجعه نموده‌اید؟"
              value={form.targetAreas}
              onChange={handleChange("targetAreas")}
              className="w-full"
            />
          </div>

          {/* سابقه بیماری‌ها */}
          <div className="mb-4">
            <Label>
              آیا سابقه موارد زیر را داشته‌اید؟ (حداقل یک مورد یا «هیچکدام» را
              انتخاب کنید)
            </Label>
            <div className="grid grid-cols-3 gap-x-4 mt-2">
              <CheckboxGroup
                items={[
                  "thyroid",
                  "ovarianCyst",
                  "infertility",
                  "infectiousDisease",
                  "hormonalDisorders",
                ]}
                values={form.medicalHistory}
                labels={medicalHistoryLabels}
                onToggle={(k) => toggleCheckbox("medicalHistory", k)}
              />
              <CheckboxGroup
                items={[
                  "periodDisorders",
                  "diabetes",
                  "facialHerpes",
                  "genitalHerpes",
                  "genitalWarts",
                ]}
                values={form.medicalHistory}
                labels={medicalHistoryLabels}
                onToggle={(k) => toggleCheckbox("medicalHistory", k)}
              />
              <CheckboxGroup
                items={[
                  "creamSensitivity",
                  "skinDrugSensitivity",
                  "hiv",
                  "hepatitis",
                  "none",
                ]}
                values={form.medicalHistory}
                labels={medicalHistoryLabels}
                onToggle={(k) => toggleCheckbox("medicalHistory", k)}
              />
            </div>
            {form.medicalHistory.creamSensitivity && (
              <div className="mt-2">
                <TextField
                  label="نام کرم مورد حساسیت:"
                  value={form.creamSensitivityName}
                  onChange={handleChange("creamSensitivityName")}
                />
              </div>
            )}
          </div>

          {/* سابقه دارویی */}
          <div className="mb-4">
            <Label>
              آیا سابقه استفاده از داروهای زیر را دارید؟ (حداقل یک مورد یا
              «هیچکدام» را انتخاب کنید)
            </Label>
            <div className="grid grid-cols-3 gap-x-4 mt-2">
              <CheckboxGroup
                items={["minoxidil", "peelingCream"]}
                values={form.medicationHistory}
                labels={medicationHistoryLabels}
                onToggle={(k) => toggleCheckbox("medicationHistory", k)}
              />
              <CheckboxGroup
                items={["cortisone", "antibiotic"]}
                values={form.medicationHistory}
                labels={medicationHistoryLabels}
                onToggle={(k) => toggleCheckbox("medicationHistory", k)}
              />
              <CheckboxGroup
                items={["roaccutane", "none"]}
                values={form.medicationHistory}
                labels={medicationHistoryLabels}
                onToggle={(k) => toggleCheckbox("medicationHistory", k)}
              />
            </div>
            <div className="mt-2">
              <TextField
                label="داروی مصرفی دیگر (با ذکر نام، مقدار و زمان):"
                value={form.otherMedication}
                onChange={handleChange("otherMedication")}
                className="w-full"
              />
            </div>
          </div>

          <div className="mb-4">
            <TextField
              label="چنانچه هر نوع سابقه پزشکی خاص دیگری دارید که در مطالب بالا عنوان نکرده اید ذکر نمائید."
              value={form.otherMedicalHistory}
              onChange={handleChange("otherMedicalHistory")}
              className="w-full"
            />
          </div>

          {/* داروهای هورمونی */}
          <div className="mb-4">
            <RadioGroup
              name="hormonalMedUsed"
              label="آیا قبلاً سابقه مصرف داروهای هورمونی داشته‌اید؟"
              value={form.hormonalMedUsed}
              onChange={(v) => setField("hormonalMedUsed", v)}
              options={[
                { value: "yes", label: "بلی" },
                { value: "no", label: "خیر" },
              ]}
            />
            <div className="grid grid-cols-3 gap-4 mt-2">
              <TextField
                label="چه دارویی؟"
                value={form.hormonalMedName}
                onChange={handleChange("hormonalMedName")}
              />
              <TextField
                label="تاریخ شروع:"
                type="date"
                value={form.hormonalMedStart}
                onChange={handleChange("hormonalMedStart")}
              />
              <TextField
                label="تاریخ پایان:"
                type="date"
                value={form.hormonalMedEnd}
                onChange={handleChange("hormonalMedEnd")}
              />
            </div>
          </div>

          {/* سابقه لیزر */}
          <div className="mb-4">
            <RadioGroup
              name="laserHistoryUsed"
              label="آیا سابقه انجام لیزر داشته‌اید؟"
              value={form.laserHistoryUsed}
              onChange={(v) => setField("laserHistoryUsed", v)}
              options={[
                { value: "yes", label: "بلی" },
                { value: "no", label: "خیر" },
              ]}
            />
            <div className="grid grid-cols-2 gap-4 mt-2">
              <TextField
                label="چه ناحیه‌ای؟"
                value={form.laserArea}
                onChange={handleChange("laserArea")}
              />
              <TextField
                label="چه نوع لیزری؟"
                value={form.laserType}
                onChange={handleChange("laserType")}
              />
              <TextField
                label="تعداد جلسات:"
                value={form.laserSessions}
                onChange={handleChange("laserSessions")}
              />
              <TextField
                label="تاریخ شروع:"
                type="date"
                value={form.laserStart}
                onChange={handleChange("laserStart")}
              />
              <TextField
                label="تاریخ پایان:"
                type="date"
                value={form.laserEnd}
                onChange={handleChange("laserEnd")}
              />
            </div>
          </div>

          {/* بارداری */}
          <div className="mb-4">
            <RadioGroup
              name="pregnant"
              label="آیا شما در حال حاضر در دوران بارداری هستید؟"
              value={form.pregnant}
              onChange={(v) => setField("pregnant", v)}
              options={[
                { value: "yes", label: "بلی" },
                { value: "no", label: "خیر" },
              ]}
            />
          </div>

          {/* حساسیت */}
          <div className="mb-4">
            <TextField
              label="چنانچه سابقه هر گونه حساسیت و آلرژی (اگزما پوستی-کهیر-آسم-ورم ملتحمه چشم و..) دارید یا داشته اید نامش را ذگر نمائید؟"
              value={form.allergyHistory}
              onChange={handleChange("allergyHistory")}
              className="w-full"
            />
          </div>

          {/* راش، زخم و ... */}
          <div className="mb-4">
            <TextField
              label="چنانچه سایقه راش، توده، زخم، خارش، خشکی، تغییر رنگ ، هر نوع تغییر رنگ مو و ناخن داشته اید ذکر نمائید:"
              value={form.skinConditionHistory}
              onChange={handleChange("skinConditionHistory")}
              className="w-full"
            />
          </div>

          {/* آفتاب گرفتن */}
          <div className="mb-4">
            <RadioGroup
              name="sunExposure"
              label="آیا در دو ماه گذشته آفتاب گرفته‌اید؟"
              value={form.sunExposure}
              onChange={(v) => setField("sunExposure", v)}
              options={[
                { value: "yes", label: "بلی" },
                { value: "no", label: "خیر" },
              ]}
            />
          </div>

          {/* ویتیلیگو و ... */}
          <div className="mb-2">
            <RadioGroup
              name="skinDiseaseHistory"
              label="آیا سابقه ویتیلیگو، کلوئید، پسوریازیس یا اگزما دارید؟"
              value={form.skinDiseaseHistory}
              onChange={(v) => setField("skinDiseaseHistory", v)}
              options={[
                { value: "yes", label: "بلی" },
                { value: "no", label: "خیر" },
              ]}
            />
          </div>
        </div>
      {/* برای اجازه‌ی پیمایش افقی و زوم روی موبایل، صفحه در یک کانتینر اسکرول‌شونده قرار دارد */}
      <div className="w-full overflow-x-auto bg-gray-200 py-6">
        {/* ---------------- صفحه ۱: نکات مهم و تعهدنامه ---------------- */}
        <div
          className="print-page mx-auto bg-white shadow-lg p-10 text-[13px] leading-7"
          style={{ width: "210mm", minHeight: "297mm" }}
        >
          <h2 className="text-lg font-bold text-center mb-4">نکات مهم:</h2>

          <ol className="space-y-3 text-justify" style={{ listStyle: "none" }}>
            <li>
              <b>۱.</b> کاهش موهای زائد نیاز به تکرار درمانی دارد. تکرار دفعات و
              مراجعه به موقع با فواصل تعیین‌شده ضروری است. حداقل جلسات ۶ تا ۸
              جلسه می‌باشد، تعداد دقیق جلسات و جوابدهی در افراد مختلف متفاوت
              است. ۱۰ تا ۱۵ درصد افراد امکان دارد جوابدهی مناسبی به لیزر نداشته
              باشند. با توجه به تنوع تراکم موهای زائد و ضخامت آن‌ها، تعیین قطعی
              تعداد جلسات لیزر امکان‌پذیر نمی‌باشد.
            </li>
            <li>
              <b>۲.</b> هدف نهایی از این کار، کاهش محسوس تعداد و ضخامت موهای
              مورد نظر می‌باشد (از نظر پزشکی، از بین بردن کامل و دائمی موها
              امکان‌پذیر نیست.) از نظر علمی تضمینی برای جوابدهی لیزر وجود ندارد،
              تضمین ما به شما استفاده از بهترین دستگاه لیزر آمریکایی کندلا
              می‌باشد. این دستگاه دارای استاندارد طلایی موی زائد با طول موج Alex
              – NDYAG می‌باشد.
            </li>
            <li>
              <b>۳.</b> عملکرد لیزر بر اساس جذب رنگدانه است، بنابراین بر موهای
              سفید به دلیل نداشتن ملانین تاثیر ندارد.
            </li>
            <li>
              <b>۴.</b> جوابدهی صورت (به دلیل موهای نازک و هورمونی آن) با بقیه
              نواحی بدن کاملاً متفاوت است. لیزر موهای نازک و کرکی صورت و بدن
              ممکن است جواب عکس دهد.
            </li>
            <li>
              <b>۵.</b> جلسات شارژ لیزر در هر فرد و هر ناحیه ممکن است متفاوت
              باشد ولی به‌طور کلی از ۳ ماه تا سالی ۱ بار انجام می‌گیرد. (به‌طور
              مثال نواحی صورت مثل خط بیکینی، زیر بغل و ساق پا زودتر احتیاج به
              شارژ دارد.)
            </li>
            <li>
              <b>۶.</b> به هیچ عنوان ۴۵ روز قبل از جلسه لیزر، اپیلاسیون انجام
              ندهید. (در هنگام لیزر، موی زائد حتماً باید ریشه داشته باشد)
            </li>
            <li>
              <b>۷.</b> حداقل ۴۵ روز تا ۲ ماه قبل از لیزر، سولاریوم یا آفتاب
              نداشته باشید.
            </li>
            <li>
              <b>۸.</b> جلسه اول به دلیل شوکی که به ریشه مو وارد می‌شود ممکن است
              رشد مو تا ۲ ماه هم طولانی بکشد. به‌طور کلی هر زمان که ۲۰٪ از موهای
              زائد رشد کردند، احتیاج به لیزر دارید. فواصل بین جلسات تقریبی است و
              در افراد مختلف متفاوت است.
            </li>
            <li>
              <b>۹.</b> در بعضی از افراد با پوست حساس امکان بروز عوارض عمومی
              شامل: بثورات پوستی از جمله قرمزی، کبودی، خارش و حساسیت، کمرنگ یا
              پررنگ شدن پوست، عفونت سطحی، تاول و عود تبخال و جوش وجود دارد و
              همچنین درد در محل لیزر طبیعی است که در صورت تداوم علائم حتماً با
              مراجعه حضوری به پزشک متخصص در این مرکز ویزیت شوید.
            </li>
            <li>
              <b>۱۰.</b> اگر سابقه تبخال دارید حتماً ۴۸ ساعت قبل و بعد از لیزر،
              به‌خصوص در ناحیه صورت، از قرص Aciclovir (آسیکلوویر) استفاده کنید.
              لیزر باعث پخش شدن تبخال فعال می‌شود و به هیچ وجه دارا بودن شرایط
              تبخال مانع لیزر نمی‌شود.
            </li>
            <li>
              <b>۱۱.</b> هیچ مبلغی مسترد نمی‌گردد و پرونده بیمار در این مرکز
              محفوظ است.
            </li>
            <li>
              <b>۱۲.</b> قیمت‌های لیزر دو تعرفه متفاوت برای تک‌جلسه و پکیج دارد.
              در پکیج چند قسط متوالی تسویه می‌کنید. مدت اعتبار استفاده از پکیج ۲
              سال می‌باشد. (اگر به هر دلیلی پکیج لیزر خودتان را کنسل کنید، قیمت
              جلسات انجام‌شده حساب شده و الباقی برگردانده می‌شود.)
            </li>
          </ol>

          <h3 className="text-base font-bold text-center mt-8 mb-3">
            تعهدنامه
          </h3>

          <p className="text-justify">
            اینجانب{" "}
            <input
              type="text"
              required
              value={form.consentFullName}
              onChange={handleChange("consentFullName")}
              className="inline-block w-40 border-b border-gray-500 bg-transparent outline-none px-1 focus:border-b-2 focus:border-black"
            />{" "}
            که در تاریخ{" "}
            <input
              type="text"
              required
              placeholder="۱۴۰-/-/-"
              value={form.consentDate}
              onChange={handleChange("consentDate")}
              className="inline-block w-28 border-b border-gray-500 bg-transparent outline-none px-1 focus:border-b-2 focus:border-black"
            />{" "}
            جهت کاهش موهای ناخواسته به این مرکز مراجعه نموده‌ام، اعلام می‌دارم
            که قبل از شروع عملیات درمانی، در مورد نحوه درمان و عوارض احتمالی،
            توسط مسئولین معالج و همکاران ایشان توجیه شده و رضایت کامل خود را در
            خصوص انجام خدمات درمانی اعلام می‌نمایم. با توجه به بند دوم مواد ۵۹ و
            ۶۰ قانون مجازات اسلامی، هرگونه ضمان قانونی و شرعی ناشی از درمان و
            عوارض آن را از مسئولین معالج، همکاران ایشان و این مرکز درمانی سلب و
            ساقط نموده و حق ادعای هر نوع دیه و خسارت را از خود سلب و ساقط
            می‌نمایم.
          </p>

          <div className="flex justify-between items-end mt-14">
            <div className="text-[13px]">امضاء:</div>
            <SignatureCanvas
              ref={sigRef}
              penColor="black"
              canvasProps={{
                width: 350,
                height: 120,
                className: "border rounded",
              }}
            />
            <div className="flex items-baseline gap-2">
              <Label>پکیج:</Label>
              <input
                type="text"
                required
                value={form.consentPackage}
                onChange={handleChange("consentPackage")}
                className="w-32 border-b border-gray-500 bg-transparent outline-none px-1 focus:border-b-2 focus:border-black"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* دکمه چاپ - فقط روی صفحه دیده می‌شود */}
      <div className="no-print flex justify-center gap-4 mt-8 mb-6">
        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
        >
          ثبت فرم
        </button>

          {!isPageAdd && 
        <button
          type="button"
          onClick={() => 
            window.print()
          } 
          className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 flex items-center gap-2"
        >
          <Printer size={18} />
          چاپ فرم
        </button>
          }
      </div>
    </form>
    </>
  );
}
