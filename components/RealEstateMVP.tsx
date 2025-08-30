"use client";

import React, { useMemo, useState, useEffect } from "react";

// ✅ MVP τύπου Spitogatos — v2 (Next.js Client Component)
// Προσθήκες:
// 1) Ενσωματωμένος χάρτης OpenStreetMap (iframe, χωρίς βιβλιοθήκες)
// 2) Πλουσιότερη σελίδα λεπτομερειών μέσα στο Modal: παροχές, υπολογισμός €/τ.μ., κάρτα μεσίτη, παρόμοιες αγγελίες
// 3) Μικρό "Κατάχωρησε αγγελία" flow (demo) από το Header

type Agent = { name: string; phone: string; email: string; };
type Listing = {
  id: string;
  title: string;
  location: string;
  city: string;
  type: string;
  purpose: "Ενοικίαση" | "Πώληση";
  price: number;
  beds: number;
  baths: number;
  area: number;
  lat: number;
  lng: number;
  amenities: string[];
  agent: Agent;
  images: string[];
  isPro: boolean;
  isNew: boolean;
};

const sampleListings: Listing[] = [
  {
    id: "ath-001",
    title: "Διαμέρισμα 85 τ.μ. στο Παγκράτι",
    location: "Παγκράτι, Αθήνα",
    city: "Αθήνα",
    type: "Διαμέρισμα",
    purpose: "Ενοικίαση",
    price: 950,
    beds: 2,
    baths: 1,
    area: 85,
    lat: 37.964,
    lng: 23.743,
    amenities: ["Θέρμανση Φ/Α", "Διπλά τζάμια", "Μπαλκόνι", "Ανελκυστήρας"],
    agent: { name: "UrbanNest Realty", phone: "+30 210 123 4567", email: "leads@urbannest.gr" },
    images: [
      "https://images.unsplash.com/photo-1505691723518-36a5ac3b2d95?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1600&auto=format&fit=crop",
    ],
    isPro: true,
    isNew: true,
  },
  {
    id: "ath-002",
    title: "Μονοκατοικία 150 τ.μ. στο Χαλάνδρι",
    location: "Χαλάνδρι, Αθήνα",
    city: "Αθήνα",
    type: "Μονοκατοικία",
    purpose: "Πώληση",
    price: 360000,
    beds: 3,
    baths: 2,
    area: 150,
    lat: 38.022,
    lng: 23.799,
    amenities: ["Κήπος", "Parking", "Τζάκι", "A/C"],
    agent: { name: "Halandri Homes", phone: "+30 210 765 4321", email: "info@halandrihomes.gr" },
    images: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1600&auto=format&fit=crop",
    ],
    isPro: false,
    isNew: false,
  },
  {
    id: "thes-003",
    title: "Studio 35 τ.μ. στο Κέντρο",
    location: "Κέντρο, Θεσσαλονίκη",
    city: "Θεσσαλονίκη",
    type: "Studio",
    purpose: "Ενοικίαση",
    price: 440,
    beds: 1,
    baths: 1,
    area: 35,
    lat: 40.639,
    lng: 22.944,
    amenities: ["Επιπλωμένο", "Κλιματισμός"],
    agent: { name: "ThessCity Lettings", phone: "+30 2310 555 000", email: "leads@thesscity.gr" },
    images: [
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1600&auto=format&fit=crop",
    ],
    isPro: true,
    isNew: false,
  },
  {
    id: "her-004",
    title: "Οικόπεδο 500 τ.μ. στα Μάλια",
    location: "Μάλια, Ηράκλειο",
    city: "Ηράκλειο",
    type: "Οικόπεδο",
    purpose: "Πώληση",
    price: 70000,
    beds: 0,
    baths: 0,
    area: 500,
    lat: 35.283,
    lng: 25.462,
    amenities: ["Σ.Δ. 0.4", "Πρόσοψη"],
    agent: { name: "Crete Land", phone: "+30 2810 111 222", email: "contact@creteland.gr" },
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop",
    ],
    isPro: false,
    isNew: true,
  },
  {
    id: "ath-005",
    title: "Διαμέρισμα 60 τ.μ. στο Νέο Κόσμο",
    location: "Νέος Κόσμος, Αθήνα",
    city: "Αθήνα",
    type: "Διαμέρισμα",
    purpose: "Ενοικίαση",
    price: 650,
    beds: 1,
    baths: 1,
    area: 60,
    lat: 37.955,
    lng: 23.728,
    amenities: ["Ανακαινισμένο", "Μπαλκόνι"],
    agent: { name: "CityPads", phone: "+30 210 222 3333", email: "hello@citypads.gr" },
    images: [
      "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop",
    ],
    isPro: false,
    isNew: false,
  },
  {
    id: "ath-006",
    title: "Γραφείο 110 τ.μ. στο Μαρούσι",
    location: "Μαρούσι, Αθήνα",
    city: "Αθήνα",
    type: "Επαγγελματικός χώρος",
    purpose: "Ενοικίαση",
    price: 1350,
    beds: 0,
    baths: 1,
    area: 110,
    lat: 38.054,
    lng: 23.808,
    amenities: ["Open space", "Parking", "A/C"],
    agent: { name: "NorthBiz Offices", phone: "+30 210 999 8888", email: "leads@northbiz.gr" },
    images: [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop",
    ],
    isPro: true,
    isNew: false,
  },
];

const purposeTabs = ["Ενοικίαση", "Πώληση", "Επαγγελματικά"] as const;
const types = ["Διαμέρισμα", "Μονοκατοικία", "Studio", "Οικόπεδο", "Επαγγελματικός χώρος"];

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-xs text-slate-200">
      {children}
    </span>
  );
}

function Heart({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" className={active ? "fill-pink-500" : "fill-transparent"}>
      <path
        stroke="currentColor"
        strokeWidth="1.5"
        d="M12 21s-6.716-4.444-9.428-7.157C1.3 12.57 1 11.59 1 10.58 1 8.037 3.037 6 5.58 6c1.45 0 2.839.63 3.77 1.732C10.58 6.63 11.97 6 13.42 6 15.963 6 18 8.037 18 10.58c0 1.01-.3 1.99-1.572 3.263C18.716 16.556 12 21 12 21z"
      />
    </svg>
  );
}

function ListingCard({ item, onOpen, onToggleFav, fav }:{ item: Listing; onOpen: (l: Listing)=>void; onToggleFav: (id: string)=>void; fav: boolean; }) {
  const pricePerSqm = item.purpose === "Πώληση" && item.area ? Math.round(item.price / item.area) : null;
  return (
    <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5">
      <div className="relative">
        <img src={item.images[0]} alt={item.title} className="aspect-[16/11] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          {item.isNew && <Badge>Νέο</Badge>}
          {item.isPro && <Badge>Επαγγελματίας</Badge>}
        </div>
        <button
          onClick={() => onToggleFav(item.id)}
          className="absolute right-3 top-3 rounded-full border border-white/10 bg-slate-900/70 p-2 backdrop-blur hover:bg-slate-900/90"
          aria-label="Αγαπημένο"
        >
          <Heart active={fav} />
        </button>
      </div>
      <div className="p-4">
        <div className="flex items-baseline justify-between">
          <h3 className="line-clamp-1 text-base font-semibold">{item.title}</h3>
          <div className="text-right text-lg font-extrabold">
            {item.purpose === "Ενοικίαση" ? `€${item.price}/μήνα` : `€${item.price.toLocaleString("el-GR")}`}
          </div>
        </div>
        <p className="mt-1 line-clamp-1 text-sm text-slate-300">{item.location}</p>
        <div className="mt-3 flex items-center gap-3 text-xs text-slate-300">
          <span>🛏 {item.beds}</span>
          <span>🛁 {item.baths}</span>
          <span>📐 {item.area} τ.μ.</span>
          <span>🏷 {item.type}</span>
          {pricePerSqm && <span>💶 {pricePerSqm} €/τ.μ.</span>}
        </div>
        <div className="mt-4 flex items-center justify-between">
          <button onClick={() => onOpen(item)} className="rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold hover:bg-indigo-400">
            Προβολή
          </button>
          <button className="text-sm text-indigo-300 underline underline-offset-4">Σύγκριση</button>
        </div>
      </div>
    </div>
  );
}

function ListingModal({ open, onClose, item }:{ open: boolean; onClose: ()=>void; item: Listing | null; }) {
  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, onClose]);

  if (!open || !item) return null;

  const pricePerSqm = item.purpose === "Πώληση" && item.area ? Math.round(item.price / item.area) : null;
  const osmUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${item.lng-0.02}%2C${item.lat-0.02}%2C${item.lng+0.02}%2C${item.lat+0.02}&layer=mapnik&marker=${item.lat}%2C${item.lng}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-slate-950">
        <div className="relative">
          <div className="grid grid-cols-1 gap-3 p-4 md:grid-cols-3">
            <div className="md:col-span-2">
              <img src={item.images[0]} alt={item.title} className="aspect-[16/10] w-full rounded-2xl object-cover" />
              {item.images.length > 1 && (
                <div className="mt-2 grid grid-cols-4 gap-2">
                  {item.images.slice(1).map((src, i) => (
                    <img key={i} src={src} alt="thumb" className="aspect-[4/3] w-full rounded-xl object-cover" />
                  ))}
                </div>
              )}
              <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <h4 className="text-sm font-semibold">Παροχές</h4>
                  <ul className="mt-2 grid grid-cols-2 gap-2 text-sm text-slate-300">
                    {item.amenities?.map((a) => (
                      <li key={a}>• {a}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <h4 className="text-sm font-semibold">Χάρτης</h4>
                  <div className="mt-2 overflow-hidden rounded-xl border border-white/10">
                    <iframe title="map" src={osmUrl} className="h-52 w-full"></iframe>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <div>
                <div className="text-xs text-slate-400">{item.city} / {item.type}</div>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-slate-300">{item.location}</p>
              </div>
              <div className="text-2xl font-extrabold">
                {item.purpose === "Ενοικίαση" ? `€${item.price}/μήνα` : `€${item.price.toLocaleString("el-GR")}`}
                {pricePerSqm && <span className="ml-2 text-base text-slate-300">({pricePerSqm} €/τ.μ.)</span>}
              </div>
              <div className="flex flex-wrap gap-3 text-sm text-slate-300">
                <Badge>🛏 {item.beds}</Badge>
                <Badge>🛁 {item.baths}</Badge>
                <Badge>📐 {item.area} τ.μ.</Badge>
                <Badge>🏷 {item.type}</Badge>
                <Badge>🎯 {item.purpose}</Badge>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <h4 className="text-sm font-semibold">Μεσίτης/Εταιρεία</h4>
                <div className="mt-2 text-sm text-slate-300">
                  <div className="font-semibold">{item.agent?.name}</div>
                  <div>📞 {item.agent?.phone}</div>
                  <div>✉️ {item.agent?.email}</div>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <h4 className="text-sm font-semibold">Επικοινωνία ενδιαφέροντος</h4>
                <div className="mt-3 grid grid-cols-1 gap-3">
                  <input placeholder="Ονοματεπώνυμο" className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  <input placeholder="Email" type="email" className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  <input placeholder="Τηλέφωνο" className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  <textarea rows={3} placeholder="Μήνυμα" className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  <button className="rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold hover:bg-indigo-400">Αποστολή</button>
                </div>
              </div>
              <button onClick={onClose} className="text-sm text-slate-300 underline underline-offset-4">
                Κλείσιμο
              </button>
            </div>
          </div>

          {/* Παρόμοιες αγγελίες */}
          <div className="border-t border-white/10 p-4">
            <h4 className="mb-3 text-sm font-semibold">Παρόμοιες αγγελίες</h4>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {sampleListings.filter((x) => x.type === item.type && x.id !== item.id).slice(0, 3).map((x) => (
                <div key={x.id} className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
                  <img src={x.images[0]} alt={x.title} className="aspect-[16/11] w-full object-cover" />
                  <div className="p-3 text-sm">
                    <div className="line-clamp-1 font-medium">{x.title}</div>
                    <div className="text-slate-300">{x.location}</div>
                    <div className="mt-1 text-base font-bold">{x.purpose === "Ενοικίαση" ? `€${x.price}/μήνα` : `€${x.price.toLocaleString("el-GR")}`}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SubmitListingModal({ open, onClose }:{ open: boolean; onClose: ()=>void; }) {
  const [purpose, setPurpose] = useState<"Ενοικίαση"|"Πώληση">("Ενοικίαση");
  const [type, setType] = useState<string>("Διαμέρισμα");
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-slate-950">
        <div className="flex items-center justify-between border-b border-white/10 p-4">
          <h3 className="text-lg font-semibold">Κατάχωρησε αγγελία (Demo)</h3>
          <button onClick={onClose} className="text-sm underline">Κλείσιμο</button>
        </div>
        <div className="grid grid-cols-1 gap-3 p-4 md:grid-cols-2">
          <select value={purpose} onChange={(e) => setPurpose(e.target.value as any)} className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2">
            {purposeTabs.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
          <select value={type} onChange={(e) => setType(e.target.value)} className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2">
            {types.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <input placeholder="Πόλη/Περιοχή" className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2" />
          <input placeholder="Τίτλος αγγελίας" className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 md:col-span-2" />
          <input type="number" placeholder="Τιμή (€ ή €/μήνα)" className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2" />
          <input type="number" placeholder="Εμβαδό (τ.μ.)" className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2" />
          <input type="number" placeholder="Υπνοδωμάτια" className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2" />
          <textarea rows={4} placeholder="Περιγραφή" className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 md:col-span-2" />
          <button className="md:col-span-2 rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold hover:bg-indigo-400">Υποβολή</button>
        </div>
      </div>
    </div>
  );
}

export default function RealEstateMVP() {
  const [purpose, setPurpose] = useState<(typeof purposeTabs)[number]>(purposeTabs[0]);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [beds, setBeds] = useState("");
  const [favs, setFavs] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<Listing | null>(null);
  const [submitOpen, setSubmitOpen] = useState(false);

  const pageSize = 6;

  const filtered = useMemo(() => {
    return sampleListings.filter((x) => {
      if (purpose === "Επαγγελματικά") {
        if (x.type !== "Επαγγελματικός χώρος") return false;
      } else if (purpose) {
        if (x.purpose !== purpose) return false;
      }
      if (type && x.type != type) return false;
      if (query && !`${x.title} ${x.location}`.toLowerCase().includes(query.toLowerCase())) return false;
      if (minPrice && x.price < Number(minPrice)) return false;
      if (maxPrice && x.price > Number(maxPrice)) return false;
      if (beds && x.beds < Number(beds)) return false;
      return true;
    });
  }, [purpose, query, type, minPrice, maxPrice, beds]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageItems = filtered.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => { setPage(1); }, [purpose, query, type, minPrice, maxPrice, beds]);

  const openModal = (item: Listing) => { setActiveItem(item); setOpen(true); };
  const toggleFav = (id: string) => {
    setFavs((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const center = useMemo(() => {
    if (activeItem) return { lat: activeItem.lat, lng: activeItem.lng };
    const lat = sampleListings.reduce((a, b) => a + b.lat, 0) / sampleListings.length;
    const lng = sampleListings.reduce((a, b) => a + b.lng, 0) / sampleListings.length;
    return { lat, lng };
  }, [activeItem]);

  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${center.lng-0.25}%2C${center.lat-0.25}%2C${center.lng+0.25}%2C${center.lat+0.25}&layer=mapnik&marker=${center.lat}%2C${center.lng}`;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-indigo-500/20 ring-1 ring-inset ring-indigo-400/30">
                <span className="text-lg font-black tracking-tight">Α</span>
              </span>
              <span className="text-lg font-semibold">Portal Ακινήτων</span>
            </div>
            <nav className="hidden items-center gap-6 md:flex text-sm">
              <a className="hover:text-indigo-300" href="#">Αγγελίες</a>
              <a className="hover:text-indigo-300" href="#">Μεσίτες</a>
              <a className="hover:text-indigo-300" href="#">Εταιρείες</a>
              <a className="hover:text-indigo-300" href="#">Τιμοκατάλογος</a>
              <button onClick={() => setSubmitOpen(true)} className="rounded-xl bg-indigo-500 px-4 py-2 font-medium hover:bg-indigo-400">Κατάχωρησε αγγελία</button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Search */}
      <section className="bg-[radial-gradient(1200px_500px_at_50%_-100px,rgba(59,130,246,.25),transparent)]">
        <div className="mx-auto max-w-7xl px-4 py-10 md:py-14">
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Βρες το επόμενο σπίτι σου</h1>
          <p className="mt-2 max-w-prose text-slate-300">Χιλιάδες αγγελίες για ενοικίαση, αγορά και επαγγελματικά ακίνητα σε όλη την Ελλάδα.</p>

          {/* Tabs */}
          <div className="mt-6 inline-flex overflow-hidden rounded-2xl border border-white/10">
            {purposeTabs.map((t) => (
              <button
                key={t}
                onClick={() => setPurpose(t)}
                className={`px-4 py-2 text-sm ${purpose === t ? "bg-indigo-500" : "bg-white/5 hover:bg-white/10"}`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="mt-4 grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 md:grid-cols-6">
            <input
              placeholder="Τοποθεσία, περιοχή ή λέξη-κλειδί"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="md:col-span-2 rounded-xl border border-white/10 bg-slate-900 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <select value={type} onChange={(e) => setType(e.target.value)} className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="">Τύπος ακινήτου</option>
              {types.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Ελάχιστη τιμή (€)"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="number"
              placeholder="Μέγιστη τιμή (€)"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <select value={beds} onChange={(e) => setBeds(e.target.value)} className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="">Υπνοδωμάτια</option>
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n}+
                </option>
              ))}
            </select>
            <div className="md:col-span-6 flex items-center justify-between">
              <div className="flex items-center gap-3 text-sm">
                <button className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 hover:bg-white/10">Περισσότερα φίλτρα</button>
                <button className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 hover:bg-white/10">Αποθήκευση αναζήτησης</button>
              </div>
              <button className="rounded-xl bg-indigo-500 px-5 py-2 text-sm font-semibold hover:bg-indigo-400">Αναζήτηση</button>
            </div>
          </div>
        </div>
      </section>

      {/* Results + Map */}
      <section>
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 lg:grid-cols-3">
          {/* List */}
          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <div className="text-sm text-slate-300">Βρέθηκαν {filtered.length} ακίνητα</div>
              <select className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option>Ταξινόμηση: Προτεινόμενα</option>
                <option>Τιμή (αύξουσα)</option>
                <option>Τιμή (φθίνουσα)</option>
                <option>Εμβαδό</option>
              </select>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {pageItems.map((item) => (
                <ListingCard
                  key={item.id}
                  item={item}
                  onOpen={openModal}
                  onToggleFav={toggleFav}
                  fav={favs.has(item.id)}
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-6 flex items-center justify-center gap-2">
              <button
                className="rounded-lg border border-white/10 px-3 py-2 text-sm disabled:opacity-40"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                Προηγούμενη
              </button>
              <div className="text-sm">Σελίδα {page} από {pageCount}</div>
              <button
                className="rounded-lg border border-white/10 px-3 py-2 text-sm disabled:opacity-40"
                onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                disabled={page === pageCount}
              >
                Επόμενη
              </button>
            </div>
          </div>

          {/* Map */}
          <aside className="sticky top-20 h-[70vh] overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b border-white/10 p-3">
                <div className="text-sm font-semibold">Χάρτης</div>
                <a className="rounded-xl border border-white/10 bg-white/5 px-3 py-1 text-xs hover:bg-white/10" href={mapUrl} target="_blank" rel="noreferrer">Μεγέθυνση</a>
              </div>
              <iframe title="map" src={mapUrl} className="h-full w-full"></iframe>
            </div>
          </aside>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <p className="text-sm text-slate-400">© {new Date().getFullYear()} Portal Ακινήτων — MVP.</p>
            <nav className="flex items-center gap-6 text-sm">
              <a className="hover:text-indigo-300" href="#">Όροι</a>
              <a className="hover:text-indigo-300" href="#">Απόρρητο</a>
              <a className="hover:text-indigo-300" href="#">Cookies</a>
            </nav>
          </div>
        </div>
      </footer>

      <ListingModal open={open} onClose={() => setOpen(false)} item={activeItem} />
      <SubmitListingModal open={submitOpen} onClose={() => setSubmitOpen(false)} />
    </div>
  );
}
