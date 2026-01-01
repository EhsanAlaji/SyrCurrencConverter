import React, { useEffect, useState } from "react";

// 1 new SYP = 100 old SYP
const RATE = 100;

const translations = {
  ar: {
    title: "محول الليرة السورية",
    old: "الليرة القديمة",
    new: "الليرة الجديدة",
    rule: "كل 100 ليرة قديمة = 1 ليرة جديدة",
    mixed: "الدفع بعملتين معاً",
    total: "المبلغ المطلوب (ليرة جديدة)",
    payOld: "سيدفع بالليرة القديمة",
    calc: "احسب المتبقي",
    result: "يدفع",
    dark: "الوضع الليلي",
    light: "الوضع النهاري",
    lang: "English",
  },
  en: {
    title: "Syrian Pound Converter",
    old: "Old SYP",
    new: "New SYP",
    rule: "100 old SYP = 1 new SYP",
    mixed: "Mixed Payment",
    total: "Total amount (New SYP)",
    payOld: "Paying with Old SYP",
    calc: "Calculate",
    result: "Pay",
    dark: "Dark Mode",
    light: "Light Mode",
    lang: "العربية",
  },
};

export default function App() {
  const [oldAmount, setOldAmount] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [payTotalNew, setPayTotalNew] = useState("");
  const [payOld, setPayOld] = useState("");
  const [payNew, setPayNew] = useState("");
  const [lang, setLang] = useState("ar");
  const [dark, setDark] = useState(false);

  // load from localStorage
useEffect(() => {
  const saved = localStorage.getItem("sy-settings");

  if (saved) {
    const parsed = JSON.parse(saved);
    setLang(parsed.lang || "ar");
    setDark(parsed.dark || false);
  } else {
    // أول مرة فقط
    localStorage.setItem(
      "sy-settings",
      JSON.stringify({ lang: "ar", dark: false })
    );
  }
}, []);


  // save to localStorage
  useEffect(() => {
    localStorage.setItem(
      "sy-settings",
      JSON.stringify({ lang, dark })
    );
  }, [lang, dark]);

  const t = translations[lang];

  const convertOldToNew = (value) => {
    setOldAmount(value);
    if (value === "") return setNewAmount("");
    setNewAmount((Number(value) / RATE).toFixed(2));
  };

  const convertNewToOld = (value) => {
    setNewAmount(value);
    if (value === "") return setOldAmount("");
    setOldAmount(Number(value) * RATE);
  };

  const calculateMixPay = () => {
    const totalNew = Number(payTotalNew);
    const oldPaid = Number(payOld);
    if (!totalNew) return;
    const remaining = totalNew - oldPaid / RATE;
    setPayNew(remaining > 0 ? remaining.toFixed(2) : 0);
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-4 transition ${
        dark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-800"
      }`}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div
        className={`w-full max-w-xl rounded-2xl shadow-lg p-6 space-y-8 ${
          dark ? "bg-gray-800" : "bg-white"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">{t.title}</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setLang(lang === "ar" ? "en" : "ar")}
              className="px-3 py-1 rounded bg-blue-600 text-white text-sm"
            >
              {t.lang}
            </button>
            <button
              onClick={() => setDark(!dark)}
              className="px-3 py-1 rounded bg-gray-600 text-white text-sm"
            >
              {dark ? t.light : t.dark}
            </button>
          </div>
        </div>

        {/* Converter */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 text-sm">{t.old}</label>
            <input
              type="number"
              value={oldAmount}
              onChange={(e) => convertOldToNew(e.target.value)}
              className="w-full rounded-lg border p-2 text-black"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm">{t.new}</label>
            <input
              type="number"
              value={newAmount}
              onChange={(e) => convertNewToOld(e.target.value)}
              className="w-full rounded-lg border p-2 text-black"
            />
          </div>
        </div>

        <p className="text-center text-sm opacity-80">{t.rule}</p>

        {/* Mixed payment */}
        <div className="border-t pt-6 space-y-4">
          <h2 className="text-lg font-semibold">{t.mixed}</h2>

          <input
            type="number"
            value={payTotalNew}
            onChange={(e) => setPayTotalNew(e.target.value)}
            placeholder={t.total}
            className="w-full rounded-lg border p-2 text-black"
          />

          <input
            type="number"
            value={payOld}
            onChange={(e) => setPayOld(e.target.value)}
            placeholder={t.payOld}
            className="w-full rounded-lg border p-2 text-black"
          />

          <button
            onClick={calculateMixPay}
            className="w-full bg-blue-600 text-white py-2 rounded-lg"
          >
            {t.calc}
          </button>

          {payNew !== "" && (
            <div className="text-center font-semibold">
              <p>{t.result}:</p>
              <p>{payOld} {t.old}</p>
              <p>{payNew} {t.new}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
