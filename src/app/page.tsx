"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ---------------- Main Component ----------------
export default function MainSoftApp() {
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return false;
    return (
      localStorage.getItem("ms:dark") === "1" ||
      window.matchMedia?.("(prefers-color-scheme: dark)").matches
    );
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("ms:dark", dark ? "1" : "0");
  }, [dark]);

  const heroRef = useRef<HTMLDivElement | null>(null);
  const aboutRef = useRef<HTMLDivElement | null>(null);
  const servicesRef = useRef<HTMLDivElement | null>(null);
  const softwareRef = useRef<HTMLDivElement | null>(null);
  const portfolioRef = useRef<HTMLDivElement | null>(null);
  const contactRef = useRef<HTMLDivElement | null>(null);

  const scrollToRef = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      const top = ref.current.offsetTop - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [showDisclaimer, setShowDisclaimer] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-slate-900 dark:text-gray-100 transition-colors relative">
      <Header
        dark={dark}
        setDark={setDark}
        scrollToRef={scrollToRef}
        refs={{ heroRef, aboutRef, servicesRef, softwareRef, portfolioRef, contactRef }}
      />

      {!showDisclaimer ? (
        <>
          <Hero refProp={heroRef} />
          <About refProp={aboutRef} />
          <Services refProp={servicesRef} />
          <SoftwareServices refProp={softwareRef} />
          <Portfolio refProp={portfolioRef} />
          <Contact refProp={contactRef} onDisclaimer={() => setShowDisclaimer(true)} />
        </>
      ) : (
        <Disclaimer onBack={() => setShowDisclaimer(false)} />
      )}

      <AnimatePresence>
        {showTop && !showDisclaimer && (
          <motion.button
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 p-3 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition"
          >
            ↑
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

// ---------------- Header ----------------
interface HeaderProps {
  dark: boolean;
  setDark: React.Dispatch<React.SetStateAction<boolean>>;
  scrollToRef: (ref: React.RefObject<HTMLDivElement | null>) => void;
  refs: {
    heroRef: React.RefObject<HTMLDivElement | null>;
    aboutRef: React.RefObject<HTMLDivElement | null>;
    servicesRef: React.RefObject<HTMLDivElement | null>;
    softwareRef: React.RefObject<HTMLDivElement | null>;
    portfolioRef: React.RefObject<HTMLDivElement | null>;
    contactRef: React.RefObject<HTMLDivElement | null>;
  };
}

function Header({ dark, setDark, scrollToRef, refs }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "Start", ref: refs.heroRef },
    { label: "Leistungen", ref: refs.servicesRef },
    { label: "Software & Services", ref: refs.softwareRef },
    { label: "Projekte", ref: refs.portfolioRef },
    { label: "Über uns", ref: refs.aboutRef },
    { label: "Kontakt", ref: refs.contactRef },
  ];

  const handleClick = (ref: React.RefObject<HTMLDivElement | null>) => {
    scrollToRef(ref);
    setMenuOpen(false);
  };

  return (
    <header className="fixed w-full bg-white dark:bg-gray-900 z-50 shadow-md">
      <div className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 text-sm font-medium opacity-90">
          {navItems.map((item, i) => (
            <motion.button
              key={i}
              onClick={() => handleClick(item.ref)}
              whileHover={{ scale: 1.1 }}
              className="hover:underline"
            >
              {item.label}
            </motion.button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {/* Darkmode */}
          <motion.button
            aria-label={dark ? "Wechsel zu hellem Modus" : "Wechsel zu dunklem Modus"}
            onClick={() => setDark(d => !d)}
            whileTap={{ rotate: 360, scale: 1.3 }}
            className="rounded-full p-2 ring-1 ring-slate-200 dark:ring-gray-700"
          >
            {dark ? "☀️" : "🌙"}
          </motion.button>

          {/* Hamburger Mobile */}
          <button className="md:hidden p-2 rounded focus:outline-none" onClick={() => setMenuOpen(o => !o)}>
            <motion.div
              animate={{ rotate: menuOpen ? 45 : 0 }}
              className="text-2xl"
            >
              {menuOpen ? "✖" : "☰"}
            </motion.div>
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white dark:bg-gray-900 shadow-lg absolute w-full left-0 top-full"
          >
            <ul className="flex flex-col gap-4 p-6 text-lg font-medium">
              {navItems.map((item, i) => (
                <li key={i}>
                  <motion.button
                    onClick={() => handleClick(item.ref)}
                    whileHover={{ scale: 1.05 }}
                    className="block w-full text-left hover:underline"
                  >
                    {item.label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

// ---------------- Sections ----------------
const sectionStyle = "max-w-6xl mx-auto px-6 py-40";
interface SectionProps { refProp: React.RefObject<HTMLDivElement | null>; }

// -------- Hero --------
const Hero = ({ refProp }: SectionProps) => {
  const words = ["Webapps", "Backends", "Designs", "Lösungen"];
  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setCurrentWord(prev => (prev + 1) % words.length), 2000);
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <section ref={refProp} className={`${sectionStyle} h-screen flex flex-col items-center justify-center text-center bg-gradient-to-b from-indigo-50 to-white dark:from-gray-800 dark:to-gray-900 overflow-hidden`}>
      <br />
      <br />
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-extrabold mb-4"
      >
        MainSoft — Digitale <span className="text-indigo-600">{words[currentWord]}</span>, die wirklich funktionieren
      </motion.h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-lg opacity-90 max-w-xl mb-6">
        Modernes Webdesign, performante Webapps und skalierende Backends — wir verwandeln Ideen in nutzerfreundliche, wartbare und sichere Produkte.
      </motion.p>
      <motion.img
        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
        alt="Hero Bild"
        className="mt-10 w-full max-w-3xl rounded-xl shadow-lg"
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, repeat: Infinity, repeatType: "mirror" }}
        loading="lazy"
      />
    </section>
  );
};

// -------- About --------
const About = ({ refProp }: SectionProps) => (
  <section ref={refProp} className={sectionStyle}>
    <h2 className="text-3xl font-bold mb-6">Über MainSoft</h2>
    <p className="mb-4 opacity-90">Die MainSoft GmbH ist ein IT-Dienstleistungsunternehmen mit über 25 Jahren Erfahrung, spezialisiert auf Projekte im Banken- und Versicherungsumfeld.</p>
    <p className="mb-4 opacity-90">Unser Team aus erfahrenen Fachinformatikern, darunter von der IHK ausgezeichnete Experten, entwickelt innovative Lösungen auf dem neuesten Stand der Technik.</p>
    <p className="mb-4 opacity-90"> 1964 wurde der Mainframe von IBM als Meilenstein der Geschichte der Informationstechnologie vorgestellt. Auch heute noch schätzen zahlreiche Unternehmen den Großrechner als zentrale Plattform für Verfügbarkeit, Sicherheit und Wirtschaftlichkeit.</p>
    <p className="mb-4 opacity-90">Aus unseren Stärken für innovative Lösungen in dieser stabilen und ausgereiften Entwicklungs- und Betriebsumgebung entwickelte sich 1999 der Name MainSoft (<b>Main</b>frame <b>Soft</b>ware).</p>
        <p className="mb-4 opacity-90"> Mittlerweile haben sich die Systeme und Plattformen weiterentwickelt und sind aus dem alltäglichen Leben nicht mehr wegzudenken. Die MainSoft GmbH hat diese Entwicklung von Anfang an mitgemacht und bietet ihren Kunden das gesamte Spektrum der Anwendungsentwicklung - von der Planung bis zur Umsetzung sowohl in zentralen, als auch dezentralen Umfeldern.</p>
        <img
      src="https://images.unsplash.com/photo-1508830524289-0adcbe822b40?q=80&w=1200&auto=format&fit=crop"
      alt="Team Bild"
      className="mt-6 w-full rounded-xl shadow-lg"
      loading="lazy"
    />
  </section>
);

// -------- Services --------
const Services = ({ refProp }: SectionProps) => (
  <section ref={refProp} className={sectionStyle}>
    <h2 className="text-3xl font-bold mb-6">Leistungen</h2>
    <p className="mb-4 opacity-90">Wir bieten umfassende Dienstleistungen für die Erstellung von Individual-Software an. Egal ob Teilprozesse oder komplette Projektabwicklung.</p>
    <div className="grid md:grid-cols-3 gap-6">
      <div className="border rounded-xl p-5 hover:shadow-lg transition-shadow">
        <h3 className="font-semibold mb-2">Webentwicklung & Beratung</h3>
        <p className="opacity-90">Von der Konzeption bis zur Umsetzung begleiten wir Sie bei der Entwicklung moderner Webanwendungen.</p>
      </div>
      <div className="border rounded-xl p-5 hover:shadow-lg transition-shadow">
        <h3 className="font-semibold mb-2">Cloud & Backend</h3>
        <p className="opacity-90">Skalierbare Systeme, REST/GraphQL APIs, sichere Authentifizierung und stabile Cloud-Infrastrukturen.</p>
      </div>
      <div className="border rounded-xl p-5 hover:shadow-lg transition-shadow">
        <h3 className="font-semibold mb-2">Produkt & UX</h3>
        <p className="opacity-90">Nutzerzentrierte Interfaces, schnelle Prototypen und Conversion-Optimierung für optimale User Experience.</p>
      </div>
    </div>
  </section>
);

// -------- Software & Programmierung --------
const SoftwareServices = ({ refProp }: SectionProps) => (
  <section ref={refProp} className={sectionStyle}>
    <h2 className="text-3xl font-bold mb-6">Software & Services</h2>

    <h3 className="text-xl font-semibold mt-4 mb-2">Qualitätsmanagement</h3>
    <p className="mb-2 opacity-90">Qualitätsmanagement spielt zu jeder Zeit der Softwareentwicklung eine entscheidende Rolle. Egal ob in der Planung, Umsetzung oder im produktiven Betrieb.</p>
    <p className="mb-2 opacity-90">Wir untersützen Sie dabei die richtigen Maßnahmen aufzusetzen um die Qualität zu verbessern.</p>
    <p className="mb-2 opacity-90">Unsere Kern-Kompetenzen zur Sicherstellung von Softwarequalität sind:</p>
    <ul className="list-disc list-inside opacity-90 mb-4">
      <li>Definition und Durchführung von Testfällen</li>
      <li>Testautomation (mit Unit-Tests und Testfallketten)</li>
      <li>Code-Reviews (Vollständig bei Neuentwicklungen, oder Delta-Analyse bei Änderungen)</li>
      <li>Code-Analyse und Vereinfachung von bestehenden Anwendungen</li>
    </ul>



    <h3 className="text-xl font-semibold mt-4 mb-2">Programmierung</h3>
    <div className="grid md:grid-cols-2 gap-4">
      <div>
        <h4 className="font-semibold mt-2 mb-1">Programmiersprachen</h4>
        <ul className="list-disc list-inside opacity-90">
          <li>Assembler, C, C++, Cobol, Java, Groovy, ISPF/PDF, PL/1, Rexx, SAS, TSO-CList</li>
        </ul>
        <h4 className="font-semibold mt-2 mb-1">Webprogrammierung</h4>
        <ul className="list-disc list-inside opacity-90">
          <li>Ajax, ASP .NET, CSS, JavaScript, JSP/Servlets, Joomla, PHP, (X)HTML, XML, XSLT</li>
        </ul>
        <h4 className="font-semibold mt-2 mb-1">Datenbanken</h4>
        <ul className="list-disc list-inside opacity-90">
          <li>Access, DB2, Oracle, MySQL, HSQL, IMS/DB</li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mt-2 mb-1">Dateisysteme</h4>
        <ul className="list-disc list-inside opacity-90">
          <li>FAT, VSAM</li>
        </ul>
        <h4 className="font-semibold mt-2 mb-1">Frameworks</h4>
        <ul className="list-disc list-inside opacity-90">
          <li>Hibernate, JSF, Spring, Struts</li>
        </ul>
        <h4 className="font-semibold mt-2 mb-1">Betriebssysteme</h4>
        <ul className="list-disc list-inside opacity-90">
          <li>Linux/Unix, MVS/z/OS, Windows</li>
        </ul>
        <h4 className="font-semibold mt-2 mb-1">Sonstiges</h4>
        <ul className="list-disc list-inside opacity-90">
          <li>Kerberos, UML 2, Mobile-Computing Java ME, IBM MQ-Series, RPC-Anwendungen, Eclipse-Plugin-Programmierung</li>
        </ul>
      </div>
    </div>
  </section>
);

// -------- Portfolio --------
interface Project { title: string; description: string; image: string; details: string; features?: string[] }
const projects: Project[] = [
  {  
    title: "Software-Entwicklung", 
    description: "Anwendungsentwicklung und -wartung gehören zu den Kernkompetenzen der MainSoft GmbH.", 
    image: "https://cdn.pixabay.com/photo/2020/01/26/20/14/computer-4795762_1280.jpg",
    details: "Wir entwickeln auf Ihre Bedürfnisse zugeschnittene Softwarelösungen für Mainframe-, Client-Server, Web- und Mobile-Plattformen. \n \n Dabei unterstützen wir Sie im gesamten Softwareentwicklungs-Zyklus und den damit verbundenen Aktivitäten:",
    features: ["Analye von bestehenden Anwendungen (insbesondere hinsichtlich Perfomance-Optimierung und Vereinfachung)", "Prüfung der Machbarkeit und Aufwandsschätzung", "Software-Architektur-Design und Konzeption", "Realisierung, Test und Dokumentation"]
  },

  { 
    title: "Beratung", 
    description: "Anforderungen analysieren, passende und nachhaltige Lösungen entwickeln.", 
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=400&auto=format&fit=crop",
    details: "Im Rahmen der Beratung werden oft schon grundlegende Entwurfsentscheidungen getroffen. Wir führen Anforderungsanalysen durch und erstellen gemeinsam mit dem Auftraggeber die Systemarchitektur, die für das jeweilige Problem am geeignesten ist. \n \n Dabei steht für uns vor allem die Nachhaltigkeit der geplanten Maßnahmen, sowie eine realistische Einschätzung der Situation im Vordergrund. Abhängig von Zeit und Ressourcen kann die optimale Lösung für das gleiche Problem anders aussehen.",
    
  },
  {
    title: "Konzeption",
    description: "Unser Schwerpunkt liegt in der technischen Konzeption um fachliche Anforderungen optimal umzusetzen.",
    image:"https://cdn.pixabay.com/photo/2016/11/29/09/32/concept-1868728_1280.jpg",
    details: "Unser Hauptaugenmerk liegt dabei auf der Erstellung von ausbaufähigen Konzepten, die eine nachhaltige und zukunftsorientierte Anwendung garantieren. Wir bilden die Schnittstelle zwischen Fachspezialisten und konkreter Technik und berücksichtigen dabei eventuell bestehende Abhängigkeiten zu System- und Anwendungsarchitektur."
  }
];


const Portfolio = ({ refProp }: SectionProps) => {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section ref={refProp} className={sectionStyle}>
      <h2 className="text-3xl font-bold mb-6">Ausgewählte Projekte</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <div
            key={i}
            className="border rounded-xl overflow-hidden shadow hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            onClick={() => setSelected(p)} // 👈 merkt sich das Projekt
          >
            <img src={p.image} alt={p.title} className="w-full h-40 object-cover" />
            <div className="p-5">
              
              <h3 className="font-semibold mb-2">{p.title}</h3>
              <p className="opacity-90 text-sm">{p.description}</p>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-xl p-6 max-w-lg shadow-lg relative">
            <button 
              className="absolute top-2 right-2 text-gray-500 hover:text-black" 
              onClick={() => setSelected(null)}
            >
              ✕
            </button>
            <h3 className="text-xl font-bold text-white text-sm mb-2 whitespace-pre-line">{selected.title}</h3>
            <p className="text-white text-sm mb-4 whitespace-pre-line">{selected.description}</p>
            <p className="text-white text-sm mb-4 whitespace-pre-line">{selected.details}</p> {/* 👈 längerer Text */}
            {selected.features && (
              <ul className="list-disc list-inside text-white text-sm mb-4 whitespace-pre-line">
                {selected.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </section>
  );
};


// -------- Contact --------
interface ContactProps extends SectionProps { onDisclaimer: () => void; }
const Contact = ({ refProp, onDisclaimer }: ContactProps) => (
  <section ref={refProp} className={sectionStyle}>
    <h2 className="text-3xl font-bold mb-6">Kontakt & Anfrage</h2>
    <p className="mb-4 opacity-90">Haben Sie Fragen oder möchten Sie ein Projekt starten? Sie erreichen uns über die untenstehenden Kontaktmöglichkeiten oder per E-Mail.</p>
    <p className="opacity-80 mb-1">MainSoft GmbH, Heufelder Str. 80, 83052 Bruckmühl</p>
    <p className="opacity-80 mb-1">HRB 11832, USt-ID DE 198631317</p>
    <p className="opacity-80 mb-1">E-Mail: kontakt@mainsoft.de</p>
    <button className="mt-4 underline text-sm opacity-80" onClick={onDisclaimer}>Haftungsausschluss / Impressum</button>
  </section>
);

// -------- Disclaimer --------
interface DisclaimerProps { onBack: () => void; }
const Disclaimer = ({ onBack }: DisclaimerProps) => (
  <section className={`${sectionStyle} max-w-4xl`}>
    <h1 className="text-3xl font-bold mb-6">Haftungsausschluss / Impressum</h1>
    <p className="mb-2 opacity-90">
      
<h2>Inhalt des Onlineangebots</h2><br/>
Diese Website wurde mit größtmöglicher Sorgfalt zusammengestellt. Trotzdem kann keine Gewähr für die Fehlerfreiheit und Genauigkeit der enthaltenen Informationen übernommen werden. Die MainSoft GmbH übernimmt keinerlei Gewähr für die Aktualität, Korrektheit, Vollständigkeit oder Qualität der bereitgestellten Informationen. Haftungsansprüche gegen die MainSoft GmbH, welche sich auf Schäden materieller oder ideeller Art beziehen, die durch die Nutzung oder Nichtnutzung der dargebotenen Informationen bzw. durch die Nutzung fehlerhafter und unvollständiger Informationen verursacht wurden, sind grundsätzlich ausgeschlossen, sofern seitens der MainSoft GmbH kein nachweislich vorsätzliches oder grob fahrlässiges Verschulden vorliegt. Alle Angebote sind freibleibend und unverbindlich. Die MainSoft GmbH behält es sich ausdrücklich vor, Teile der Seiten oder das gesamte Angebot ohne gesonderte Ankündigung zu verändern, zu ergänzen, zu löschen oder die Veröffentlichung zeitweise oder endgültig einzustellen.<br/>
<br/>
<h2>Verweise und Links</h2><br/>
Bei direkten oder indirekten Verweisen auf fremde Webseiten (&quot;Hyperlinks&quot;), die außerhalb des Verantwortungsbereiches der MainSoft GmbH liegen, würde eine Haftungsverpflichtung ausschließlich in dem Fall in Kraft treten, in dem die MainSoft GmbH von den Inhalten Kenntnis hat und es ihr technisch möglich und zumutbar wäre, die Nutzung im Falle rechtswidriger Inhalte zu verhindern. Die MainSoft GmbH erklärt hiermit ausdrücklich, dass zum Zeitpunkt der Linksetzung keine illegalen Inhalte auf den zu verlinkenden Seiten erkennbar waren. Auf die aktuelle und zukünftige Gestaltung, die Inhalte oder die Urheberschaft der gelinkten/verknüpften Seiten hat die MainSoft GmbH keinerlei Einfluss. Deshalb distanziert sie sich hiermit ausdrücklich von allen Inhalten aller gelinkten/verknüpften Seiten, die nach der Linksetzung verändert wurden. Diese Feststellung gilt für alle innerhalb des eigenen Internetangebotes gesetzten Links und Verweise. Für illegale, fehlerhafte oder unvollständige Inhalte und insbesondere für Schäden, die aus der Nutzung oder Nichtnutzung solcherart dargebotener Informationen entstehen, haftet allein der Anbieter der Seite, auf welche verwiesen wurde, nicht derjenige, der über Links auf die jeweilige Veröffentlichung lediglich verweist.<br/>
<br/>
<h2>Urheber- und Kennzeichenrecht</h2><br/>
Die MainSoft GmbH ist bestrebt, in allen Publikationen die Urheberrechte der verwendeten Grafiken, Tondokumente, Videosequenzen und Texte zu beachten, von ihr selbst erstellte Grafiken, Tondokumente, Videosequenzen und Texte zu nutzen oder auf lizenzfreie Grafiken, Tondokumente, Videosequenzen und Texte zurückzugreifen. Alle innerhalb des Internetangebotes genannten und ggf. durch Dritte geschützten Marken- und Warenzeichen unterliegen uneingeschränkt den Bestimmungen des jeweils gültigen Kennzeichenrechts und den Besitzrechten der jeweiligen eingetragenen Eigentümer. Allein aufgrund der bloßen Nennung ist nicht der Schluss zu ziehen, dass Markenzeichen nicht durch Rechte Dritter geschützt sind! Das Copyright für veröffentlichte, von der MainSoft GmbH selbst erstellte Objekte bleibt allein bei der MainSoft GmbH. Eine Vervielfältigung oder Verwendung solcher Grafiken, Tondokumente, Videosequenzen und Texte in anderen elektronischen oder gedruckten Publikationen ist ohne ausdrückliche Zustimmung der MainSoft GmbH nicht gestattet.<br/>
<br/>
<h2>Datenschutz</h2><br/>
Sofern innerhalb des Internetangebotes die Möglichkeit zur Eingabe persönlicher oder geschäftlicher Daten (Emailadressen, Namen, Anschriften) besteht, so erfolgt die Preisgabe dieser Daten seitens des Nutzers auf ausdrücklich freiwilliger Basis. Die Inanspruchnahme und Bezahlung aller angebotenen Dienste ist - soweit technisch möglich und zumutbar - auch ohne Angabe solcher Daten bzw. unter Angabe anonymisierter Daten oder eines Pseudonyms gestattet. Die Nutzung der im Rahmen des Impressums oder vergleichbarer Angaben veröffentlichten Kontaktdaten wie Postanschriften, Telefon- und Faxnummern sowie Emailadressen durch Dritte zur Übersendung von nicht ausdrücklich angeforderten Informationen ist nicht gestattet. Rechtliche Schritte gegen die Versender von so genannten Spam-Mails bei Verstößen gegen dieses Verbot sind ausdrücklich vorbehalten.<br/>
<br/>
<h2>Rechtswirksamkeit dieses Haftungsausschlusses</h2><br/>
Dieser Haftungsausschluss ist als Teil des Internetangebotes zu betrachten, von dem aus auf diese Seite verwiesen wurde. Sofern Teile oder einzelne Formulierungen dieses Textes der geltenden Rechtslage nicht, nicht mehr oder nicht vollständig entsprechen sollten, bleiben die übrigen Teile des Dokumentes in ihrem Inhalt und ihrer Gültigkeit davon unberührt.<br/>
    </p>
    <button className="mt-4 underline" onClick={onBack}>Zurück zur Hauptseite</button>
  </section>
);

// -------- Logo --------
function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-400 flex items-center justify-center text-white font-bold">MS</div>
      <div className="leading-tight">
        <div className="text-sm font-bold">MainSoft</div>
        <div className="text-[11px] opacity-80">Digitale Produkte</div>
      </div>
    </div>
  );
}
//made by Patrick Streng
//All rights preserved 
//@mainsoft-gmbh 2025