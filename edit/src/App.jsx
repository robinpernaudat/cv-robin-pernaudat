import { useEffect, useState } from "react";
import Header from "./components/Header";
import FormationWidget from "./components/FormationWidget";
import Experiences from "./components/Experiences";
import AutoApprentissage from "./components/AutoApprentissage";

export default function App() {
  const [lang, setLang] = useState("fr");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLanguage = () => setLang((current) => (current === "fr" ? "en" : "fr"));

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-100 via-stone-100 to-slate-200 px-6 py-12 text-slate-900">
      <section className="mx-auto w-full max-w-6xl rounded-3xl border border-slate-300/70 bg-white/85 p-8 shadow-xl backdrop-blur-sm sm:p-12">
        <div className="relative h-56 overflow-hidden rounded-2xl border border-slate-200 sm:h-72">
          <img
            src="images/Laboratoire IT avec robotique et SaaS.png"
            alt="Laboratoire IT avec robotique et SaaS"
            className="h-full w-full object-cover"
          />
        </div>
        <Header lang={lang} onToggleLanguage={toggleLanguage} />

        <div className="space-y-6 text-base leading-relaxed text-slate-700 sm:text-lg">
          <div className="space-y-3">
            <FormationWidget lang={lang} />
            <AutoApprentissage lang={lang} />
          </div>
          <Experiences lang={lang} alwaysVisibleCount={5} />
        </div>
      </section>
    </main>
  );
}
