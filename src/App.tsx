import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Phone, Mail, MapPin, Clock, ShieldCheck,
  Award, CheckCircle2, ArrowRight,
  ChevronLeft, ChevronRight, Menu, X,
  Star, Building2, Briefcase, Factory,
  ShoppingBag, Stethoscope, UserCheck,
  CalendarCheck, Send, Users, Layers
} from "lucide-react";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    vorname: "", nachname: "", firma: "", email: "",
    telefon: "", objektTyp: "", flaeche: "", nachricht: ""
  });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const stats = [
    {
      icon: <CalendarCheck className="w-6 h-6" />,
      title: "Zuverlässige Einsatzplanung",
      desc: "Feste Reinigungsteams – pünktlich, regelmäßig und ohne Ausfall. Sie können sich auf uns verlassen."
    },
    {
      icon: <CheckCircle2 className="w-6 h-6" />,
      title: "Festpreis ohne Überraschungen",
      desc: "Transparente Kalkulation ohne versteckte Kosten. Das Angebot gilt – Punkt."
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "Zertifiziertes Fachpersonal",
      desc: "Geschult, versichert und regelmäßig geprüft. Unsere Mitarbeiter stehen für höchste Hygienestandards."
    },
    {
      icon: <UserCheck className="w-6 h-6" />,
      title: "Direkter Ansprechpartner",
      desc: "Kein Callcenter. Sie haben einen festen Objektleiter – erreichbar und verantwortlich."
    }
  ];

  const services = [
    {
      title: "Büroreinigung",
      desc: "Tägliche oder wöchentliche Unterhaltsreinigung für Büros und Verwaltungsgebäude – sauber, diskret und termingerecht.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      cta: "Angebot anfordern"
    },
    {
      title: "Glasreinigung",
      desc: "Professionelle Reinigung von Fenstern, Fassaden und Schaufenstern – streifenfrei und sicher auch in großen Höhen.",
      image: "https://images.unsplash.com/photo-1527515545081-5db817172677?auto=format&fit=crop&w=800&q=80",
      cta: "Jetzt anfragen"
    },
    {
      title: "Grundreinigung",
      desc: "Intensive Einmalreinigung für Böden, Oberflächen und schwer zugängliche Bereiche – wenn es wirklich gründlich sein muss.",
      image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=800&q=80",
      cta: "Termin vereinbaren"
    },
    {
      title: "Treppenhausreinigung",
      desc: "Regelmäßige Pflege für Wohnanlagen und Gewerbeimmobilien – ordentlich, zuverlässig, nach Plan.",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
      cta: "Angebot anfordern"
    },
    {
      title: "Sanitärreinigung",
      desc: "Hygienische Reinigung nach gewerblichen Standards – für Betriebe, die keine Kompromisse bei Sauberkeit eingehen.",
      image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80",
      cta: "Mehr erfahren"
    },
    {
      title: "Sonderreinigung",
      desc: "Bauendreinigung, Veranstaltungsreinigung, Notfallreinigung – wir sind da, wenn es schnell gehen muss.",
      image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=800&q=80",
      cta: "Hilfe anfordern"
    }
  ];

  const [serviceIndex, setServiceIndex] = useState(0);

  const nextService = () => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 1024;
    const itemsVisible = isMobile ? (window.innerWidth < 640 ? 1 : 2) : 3;
    const maxIndex = services.length - itemsVisible;
    setServiceIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevService = () => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 1024;
    const itemsVisible = isMobile ? (window.innerWidth < 640 ? 1 : 2) : 3;
    const maxIndex = services.length - itemsVisible;
    setServiceIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const branchen = [
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Büro & Verwaltung",
      desc: "Saubere Arbeitsumgebungen für produktive Teams – täglich, wöchentlich oder nach Bedarf."
    },
    {
      icon: <Stethoscope className="w-8 h-8" />,
      title: "Arztpraxen & Kliniken",
      desc: "Hygiene auf medizinischem Niveau – nach RKI-Richtlinien und mit zertifiziertem Personal."
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Hotels & Gastronomie",
      desc: "Erster Eindruck zählt – bei jedem Gast. Wir sorgen für makellose Sauberkeit rund um die Uhr."
    },
    {
      icon: <ShoppingBag className="w-8 h-8" />,
      title: "Einzelhandel",
      desc: "Einladende Verkaufsflächen und Schaufenster – für mehr Umsatz durch Sauberkeit."
    },
    {
      icon: <Factory className="w-8 h-8" />,
      title: "Industrie & Produktion",
      desc: "Reinigung für Produktionshallen und Lagerflächen – sicher, effizient und nach Vorschrift."
    }
  ];

  const partners = [
    { name: "Partner 1", logo: "https://sichtbr.b-cdn.net/Dachdecker%20Sample%20Site/Beispiel%20Logos/logoipsum-232.svg" },
    { name: "Partner 2", logo: "https://sichtbr.b-cdn.net/Dachdecker%20Sample%20Site/Beispiel%20Logos/logoipsum-242.svg" },
    { name: "Partner 3", logo: "https://sichtbr.b-cdn.net/Dachdecker%20Sample%20Site/Beispiel%20Logos/logoipsum-332.svg" },
    { name: "Partner 4", logo: "https://sichtbr.b-cdn.net/Dachdecker%20Sample%20Site/Beispiel%20Logos/logoipsum-348.svg" },
    { name: "Partner 5", logo: "https://sichtbr.b-cdn.net/Dachdecker%20Sample%20Site/Beispiel%20Logos/logoipsum-356.svg" },
    { name: "Partner 6", logo: "https://sichtbr.b-cdn.net/Dachdecker%20Sample%20Site/Beispiel%20Logos/logoipsum-404.svg" },
    { name: "Partner 7", logo: "https://sichtbr.b-cdn.net/Dachdecker%20Sample%20Site/Beispiel%20Logos/logoipsum-408.svg" },
    { name: "Partner 8", logo: "https://sichtbr.b-cdn.net/Dachdecker%20Sample%20Site/Beispiel%20Logos/logoipsum-414.svg" }
  ];

  const reviews = [
    {
      name: "Michael B., Geschäftsführer",
      date: "vor 3 Wochen",
      rating: 5,
      text: "Seit 2 Jahren beauftragen wir Mayer für unsere Büroräume. Immer pünktlich, immer top. Kein einziger Ausfall. Das ist die Verlässlichkeit, die wir brauchen.",
      initial: "M",
      color: "bg-sky-600"
    },
    {
      name: "Dr. Petra S., Allgemeinmedizin",
      date: "vor 6 Wochen",
      rating: 5,
      text: "Als Arztpraxis stellen wir höchste Anforderungen an die Hygiene. Mayer Gebäudereinigung erfüllt diese ohne Abstriche – und das wochentäglich.",
      initial: "P",
      color: "bg-teal-600"
    },
    {
      name: "Thomas H., Hotelmanager",
      date: "vor 2 Monaten",
      rating: 5,
      text: "Unsere Gäste bemerken den Unterschied. Saubere Lobbys, makellose Zimmer. Wir würden nie zu einem anderen Reinigungsunternehmen wechseln.",
      initial: "T",
      color: "bg-indigo-600"
    },
    {
      name: "Sandra K., Facility Management",
      date: "vor 4 Monaten",
      rating: 5,
      text: "Die Grundreinigung unserer Produktionshalle war eine Herausforderung. Mayer hat sie gemeistert. Professionell, schnell, ohne unser Betrieb zu stören.",
      initial: "S",
      color: "bg-violet-600"
    },
    {
      name: "Frank W., Filialleiter",
      date: "vor 5 Monaten",
      rating: 5,
      text: "Unsere Schaufenster und Verkaufsflächen sehen immer aus wie am ersten Tag. Toller Service, faire Preise und immer ein direkter Ansprechpartner.",
      initial: "F",
      color: "bg-cyan-600"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-brand-accent selection:text-white">

      {/* Top Bar */}
      <div className="hidden lg:block bg-slate-50 border-b border-slate-200 py-2">
        <div className="container-custom flex justify-end items-center gap-6 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-brand-accent" />
            <span>Musterstraße 12, 80331 München</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-brand-accent" />
            <a href="tel:08912345678" className="hover:text-brand-accent transition-colors">089 – 123 456 78</a>
          </div>
          <div className="flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-brand-accent" />
            <a href="mailto:info@mayer-gebaeudereinigung.de" className="hover:text-brand-accent transition-colors">info@mayer-gebaeudereinigung.de</a>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 py-4 shadow-sm">
        <div className="container-custom flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-brand-dark p-2 rounded-lg">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-xl font-display font-black tracking-tighter uppercase text-brand-dark">
                Mayer <span className="text-brand-accent">Gebäudereinigung</span>
              </span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-0.5">Zertifizierter Fachbetrieb</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-10 text-sm font-bold text-slate-600">
            <a href="#" className="hover:text-brand-accent transition-colors">Start</a>
            <a href="#leistungen" className="hover:text-brand-accent transition-colors">Leistungen</a>
            <a href="#branchen" className="hover:text-brand-accent transition-colors">Branchen</a>
            <a href="#ablauf" className="hover:text-brand-accent transition-colors">Ablauf</a>
            <a href="#kontakt" className="hover:text-brand-accent transition-colors">Kontakt</a>
            <a
              href="#kontakt"
              className="bg-brand-dark hover:bg-slate-800 text-white px-6 py-2.5 rounded-full flex items-center gap-2 group transition-all shadow-md"
            >
              Angebot anfragen
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-brand-dark">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6 font-bold text-slate-700">
              <a href="#" onClick={() => setIsMenuOpen(false)}>Start</a>
              <a href="#leistungen" onClick={() => setIsMenuOpen(false)}>Leistungen</a>
              <a href="#branchen" onClick={() => setIsMenuOpen(false)}>Branchen</a>
              <a href="#ablauf" onClick={() => setIsMenuOpen(false)}>Ablauf</a>
              <a href="#kontakt" onClick={() => setIsMenuOpen(false)}>Kontakt</a>
              <a
                href="#kontakt"
                onClick={() => setIsMenuOpen(false)}
                className="bg-brand-accent text-white py-3 rounded-lg text-center"
              >
                Angebot anfordern
              </a>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[80vh] pt-32 pb-44 overflow-hidden flex flex-col justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1600&q=80"
            alt="Professionelle Gebäudereinigung"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-dark/80"></div>
        </div>

        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-accent/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 bg-brand-accent/20 border border-brand-accent/30 rounded-full px-4 py-2 mb-8">
              <CheckCircle2 className="w-4 h-4 text-brand-accent" />
              <span className="text-sm font-bold text-white tracking-wide">Zertifizierter Fachbetrieb · München & Umgebung</span>
            </div>

            <h1 className="text-white text-5xl md:text-7xl mb-8 leading-[1.05] font-display font-black tracking-tight">
              Sauberkeit,<br />
              auf die Sie sich<br />
              <span className="text-brand-accent">verlassen können.</span>
            </h1>

            <p className="text-slate-300 text-lg md:text-xl mb-12 max-w-2xl font-medium leading-relaxed">
              Professionelle Gebäudereinigung für Büros, Praxen und Gewerbeimmobilien – zuverlässig, termingerecht, zum Festpreis.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#kontakt"
                className="bg-brand-accent hover:bg-brand-accent-hover text-white px-10 py-4 rounded-full font-black text-lg transition-all shadow-[0_20px_50px_rgba(2,132,199,0.35)] flex items-center justify-center gap-3 group"
              >
                Kostenloses Angebot
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="tel:08912345678"
                className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-10 py-4 rounded-full font-black text-lg transition-all flex items-center justify-center gap-3"
              >
                <Phone className="w-5 h-5 text-brand-accent" />
                Jetzt anrufen
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="relative -mt-20 z-20 mb-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-7 shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-slate-100"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-accent/10 flex items-center justify-center text-brand-accent mb-5">
                  {stat.icon}
                </div>
                <h3 className="font-display font-black text-brand-dark mb-2 text-base leading-tight">{stat.title}</h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed">{stat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="ueber-uns" className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 text-brand-accent font-black text-sm uppercase tracking-widest mb-6">
                <div className="w-8 h-0.5 bg-brand-accent"></div>
                Über uns
              </div>
              <h2 className="text-4xl md:text-5xl mb-8 font-display font-black tracking-tight text-brand-dark leading-tight">
                Reinigung ist Vertrauenssache.<br />
                <span className="text-brand-accent">Wir verdienen es täglich.</span>
              </h2>
              <p className="text-slate-600 font-medium leading-relaxed mb-6">
                Mayer Gebäudereinigung steht seit über 20 Jahren für zuverlässige, professionelle Reinigung im gewerblichen Bereich. Was uns auszeichnet: feste Teams, klare Kommunikation und ein Qualitätsanspruch, der keine Kompromisse kennt.
              </p>
              <p className="text-slate-600 font-medium leading-relaxed mb-10">
                Von der kleinen Arztpraxis bis zur Büroimmobilie mit 5.000 m² – wir entwickeln individuelle Reinigungskonzepte, die zu Ihrem Objekt und Ihrem Budget passen.
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { value: "20+", label: "Jahre Erfahrung" },
                  { value: "150+", label: "Zufriedene Kunden" },
                  { value: "98%", label: "Weiterempfehlung" }
                ].map((item, i) => (
                  <div key={i} className="text-center">
                    <p className="text-3xl font-display font-black text-brand-accent mb-1">{item.value}</p>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{item.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80"
                  alt="Mayer Gebäudereinigung Team"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-brand-accent text-white rounded-2xl p-6 shadow-xl">
                <p className="font-display font-black text-3xl">100%</p>
                <p className="text-sm font-bold opacity-90">Versichert & geprüft</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partner Logos (Scrolling) */}
      <section className="py-12 bg-white border-y border-slate-100 overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>
        <motion.div
          animate={{ x: [0, -1200] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-16 items-center"
        >
          {[...partners, ...partners, ...partners].map((p, i) => (
            <img key={i} src={p.logo} alt={p.name} className="h-8 opacity-30 hover:opacity-60 transition-opacity shrink-0" />
          ))}
        </motion.div>
      </section>

      {/* Leistungen Section */}
      <section id="leistungen" className="section-padding bg-slate-50 overflow-hidden">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-brand-accent font-black text-sm uppercase tracking-widest mb-4">
                <div className="w-8 h-0.5 bg-brand-accent"></div>
                Unsere Leistungen
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-brand-dark">
                Was wir für Sie tun
              </h2>
            </div>
            <div className="flex gap-3">
              <button
                onClick={prevService}
                className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-brand-accent hover:text-white hover:border-brand-accent transition-all shadow-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextService}
                className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-brand-accent hover:text-white hover:border-brand-accent transition-all shadow-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="overflow-hidden">
            <motion.div
              animate={{ x: `-${serviceIndex * (100 / 3)}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="flex gap-6"
            >
              {services.map((service, i) => (
                <div key={i} className="w-full sm:w-1/2 lg:w-1/3 shrink-0">
                  <div className="bg-white rounded-3xl overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-slate-100 group h-full flex flex-col">
                    <div className="overflow-hidden h-56">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-8 flex flex-col flex-1">
                      <h3 className="text-xl font-display font-black text-brand-dark mb-3">{service.title}</h3>
                      <p className="text-slate-500 font-medium leading-relaxed text-sm mb-6 flex-1">{service.desc}</p>
                      <a
                        href="#kontakt"
                        className="inline-flex items-center gap-2 text-brand-accent font-black text-sm hover:gap-3 transition-all"
                      >
                        {service.cta}
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Branchen Section */}
      <section id="branchen" className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-brand-accent font-black text-sm uppercase tracking-widest mb-4">
              <div className="w-8 h-0.5 bg-brand-accent"></div>
              Branchen
              <div className="w-8 h-0.5 bg-brand-accent"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-brand-dark mb-4">
              Wir reinigen für Ihre Branche
            </h2>
            <p className="text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
              Jede Branche hat eigene Anforderungen. Wir kennen sie – und liefern maßgeschneiderte Reinigungskonzepte.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {branchen.map((branche, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-50 rounded-2xl p-8 text-center hover:bg-brand-accent hover:text-white group transition-all duration-300 cursor-default border border-slate-100 hover:border-brand-accent hover:shadow-lg"
              >
                <div className="w-16 h-16 rounded-2xl bg-brand-accent/10 group-hover:bg-white/20 flex items-center justify-center text-brand-accent group-hover:text-white mx-auto mb-5 transition-all">
                  {branche.icon}
                </div>
                <h3 className="font-display font-black text-brand-dark group-hover:text-white mb-2 text-sm leading-tight transition-colors">{branche.title}</h3>
                <p className="text-slate-500 group-hover:text-white/80 text-xs font-medium leading-relaxed transition-colors">{branche.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ablauf Section */}
      <section id="ablauf" className="py-20 md:py-32 bg-slate-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-brand-accent font-black text-sm uppercase tracking-widest mb-4">
              <div className="w-8 h-0.5 bg-brand-accent"></div>
              Unser Ablauf
              <div className="w-8 h-0.5 bg-brand-accent"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-brand-dark">
              So einfach starten wir zusammen
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-slate-200 z-0"></div>
            {[
              { step: "01", icon: <MapPin className="w-6 h-6" />, title: "Kostenlose Besichtigung", desc: "Wir kommen zu Ihnen, besichtigen das Objekt und verstehen Ihre Anforderungen." },
              { step: "02", icon: <CheckCircle2 className="w-6 h-6" />, title: "Individuelles Festpreis-Angebot", desc: "Sie erhalten ein transparentes Angebot – klar kalkuliert, ohne versteckte Kosten." },
              { step: "03", icon: <Users className="w-6 h-6" />, title: "Reinigungsstart mit festem Team", desc: "Ihr persönliches Reinigungsteam startet – pünktlich und professionell." },
              { step: "04", icon: <Award className="w-6 h-6" />, title: "Regelmäßige Qualitätskontrolle", desc: "Ihr Objektleiter prüft regelmäßig die Qualität und steht für Rückfragen bereit." }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="w-24 h-24 rounded-full bg-white border-2 border-brand-accent/20 flex items-center justify-center text-brand-accent shadow-lg mb-6">
                  {item.icon}
                </div>
                <span className="text-[10px] font-black text-brand-accent uppercase tracking-[0.3em] mb-2">{item.step}</span>
                <h3 className="font-display font-black text-brand-dark mb-3 text-base">{item.title}</h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials (Scrolling) */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container-custom mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-brand-accent font-black text-sm uppercase tracking-widest mb-4">
                <div className="w-8 h-0.5 bg-brand-accent"></div>
                Bewertungen
              </div>
              <h2 className="text-4xl md:text-5xl mb-6 font-display font-black tracking-tight">Was unsere Kunden sagen</h2>
              <p className="text-slate-500 font-medium leading-relaxed">
                Büros, Praxen, Hotels, Industrie – unsere Kunden schätzen Verlässlichkeit, Qualität und einen Ansprechpartner, der zuhört.
              </p>
            </div>
          </div>
        </div>

        <div className="relative flex">
          <motion.div
            animate={{ x: [0, -1920] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="flex gap-6 pr-6"
          >
            {[...reviews, ...reviews, ...reviews].map((review, i) => (
              <div
                key={i}
                className="w-[350px] shrink-0 bg-white border border-slate-100 rounded-2xl p-8 shadow-[0_10px_30px_rgba(0,0,0,0.03)] flex flex-col"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex gap-4 items-center">
                    <div className={`w-12 h-12 rounded-full ${review.color} flex items-center justify-center text-white font-bold text-lg`}>
                      {review.initial}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 leading-none mb-1">{review.name}</h4>
                      <p className="text-xs text-slate-400 font-medium">{review.date}</p>
                    </div>
                  </div>
                  <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                  </svg>
                </div>
                <div className="flex text-yellow-400 gap-0.5 mb-4">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-slate-600 font-medium leading-relaxed text-sm">{review.text}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Kontaktformular */}
      <section id="kontakt" className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80"
            alt="Bürogebäude Hintergrund"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-dark/95 backdrop-blur-sm"></div>
        </div>

        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-accent/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-accent/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>

        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-white text-4xl md:text-5xl mb-4 font-display font-black tracking-tight">
                Kostenloses Angebot <span className="text-brand-accent">anfordern</span>
              </h2>
              <p className="text-slate-300 font-medium leading-relaxed">
                Füllen Sie das Formular aus – wir melden uns innerhalb von 24 Stunden mit einem unverbindlichen Festpreis-Angebot.
              </p>
            </motion.div>

            {formSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl p-12 text-center"
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-display font-black text-brand-dark mb-3">Anfrage erhalten!</h3>
                <p className="text-slate-500 font-medium">Vielen Dank, {formData.vorname}. Wir melden uns innerhalb von 24 Stunden bei Ihnen.</p>
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onSubmit={handleFormSubmit}
                className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Vorname *</label>
                    <input
                      type="text"
                      name="vorname"
                      required
                      value={formData.vorname}
                      onChange={handleFormChange}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all"
                      placeholder="Max"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Nachname *</label>
                    <input
                      type="text"
                      name="nachname"
                      required
                      value={formData.nachname}
                      onChange={handleFormChange}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all"
                      placeholder="Mustermann"
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Firma *</label>
                  <input
                    type="text"
                    name="firma"
                    required
                    value={formData.firma}
                    onChange={handleFormChange}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all"
                    placeholder="Mustermann GmbH"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">E-Mail *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleFormChange}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all"
                      placeholder="max@mustermann.de"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Telefon</label>
                    <input
                      type="tel"
                      name="telefon"
                      value={formData.telefon}
                      onChange={handleFormChange}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all"
                      placeholder="089 – 123 456"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Objekt-Typ *</label>
                    <select
                      name="objektTyp"
                      required
                      value={formData.objektTyp}
                      onChange={handleFormChange}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all bg-white"
                    >
                      <option value="">Bitte auswählen</option>
                      <option value="buero">Büro / Verwaltung</option>
                      <option value="praxis">Arztpraxis / Klinik</option>
                      <option value="hotel">Hotel / Gastronomie</option>
                      <option value="einzelhandel">Einzelhandel</option>
                      <option value="industrie">Industrie / Produktion</option>
                      <option value="sonstiges">Sonstiges</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Fläche (m²)</label>
                    <input
                      type="number"
                      name="flaeche"
                      value={formData.flaeche}
                      onChange={handleFormChange}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all"
                      placeholder="z.B. 500"
                      min="0"
                    />
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Nachricht</label>
                  <textarea
                    name="nachricht"
                    value={formData.nachricht}
                    onChange={handleFormChange}
                    rows={4}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all resize-none"
                    placeholder="Beschreiben Sie kurz Ihre Anforderungen..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-accent hover:bg-brand-accent-hover text-white py-4 rounded-full font-black text-lg transition-all shadow-[0_10px_30px_rgba(2,132,199,0.3)] flex items-center justify-center gap-3 group"
                >
                  <Send className="w-5 h-5" />
                  Angebot anfordern
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <p className="text-center text-xs text-slate-400 font-medium mt-4">
                  Unverbindlich · Kostenlos · Antwort innerhalb von 24h
                </p>
              </motion.form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white pt-20 pb-10 border-t border-slate-100">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-8">
                <div className="bg-brand-dark p-2 rounded-lg">
                  <Layers className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-display font-black tracking-tighter uppercase text-brand-dark">
                  Mayer <span className="text-brand-accent">Gebäudereinigung</span>
                </span>
              </div>
              <p className="text-slate-500 font-medium leading-relaxed text-sm mb-8">
                Professionelle Gebäudereinigung im Großraum München. Zuverlässig, zertifiziert, fair.
              </p>
            </div>

            <div>
              <h4 className="text-brand-dark font-black text-sm uppercase tracking-widest mb-8">Navigation</h4>
              <ul className="space-y-4 text-sm font-bold text-slate-500 uppercase tracking-tighter">
                <li><a href="#" className="hover:text-brand-accent transition-colors">Startseite</a></li>
                <li><a href="#leistungen" className="hover:text-brand-accent transition-colors">Leistungen</a></li>
                <li><a href="#branchen" className="hover:text-brand-accent transition-colors">Branchen</a></li>
                <li><a href="#kontakt" className="hover:text-brand-accent transition-colors">Angebot anfordern</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-brand-dark font-black text-sm uppercase tracking-widest mb-8">Standort</h4>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-brand-accent shrink-0" />
                  <p className="text-sm font-bold text-slate-600">Musterstraße 12,<br/> 80331 München</p>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-brand-accent shrink-0" />
                  <p className="text-sm font-bold text-slate-600">Mo–Fr: 07:00 – 18:00<br/>Notfälle: 24/7</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-brand-dark font-black text-sm uppercase tracking-widest mb-8">Zertifiziert</h4>
              <div className="bg-slate-50 p-6 rounded-2xl border border-dotted border-slate-300">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 text-center">Fachbetrieb</p>
                <div className="flex justify-center mb-4">
                  <Award className="w-10 h-10 text-brand-dark" />
                </div>
                <p className="text-center font-bold text-xs text-slate-600">Mitglied im Bundesinnungsverband Gebäudereinigung</p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-400 text-xs font-bold">© {new Date().getFullYear()} Mayer Gebäudereinigung GmbH. <br className="md:hidden"/> Alle Rechte vorbehalten.</p>
            <div className="flex gap-8 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <a href="#" className="hover:text-brand-dark">Impressum</a>
              <a href="#" className="hover:text-brand-dark">Datenschutz</a>
              <a href="#" className="hover:text-brand-dark">Cookies</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
