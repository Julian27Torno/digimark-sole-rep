// src/app/drops/page.jsx
"use client";

import React, { useMemo, useState } from "react";
import { trackEvent } from "../analytics";

/* Same demo data — you can keep this in sync with homepage */
const PRODUCTS = [
  {
    title: "Jordan 1 Low",
    subtitle: "SZ 8–10 • VNDS",
    price: "₱5,490",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&q=80&auto=format&fit=crop",
    fb: "https://www.facebook.com/solerepresent.ph",
  },
  {
    title: "Nike Dunk High",
    subtitle: "SZ 9 • Like New",
    price: "₱4,990",
    img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=1200&q=80&auto=format&fit=crop",
    fb: "https://www.facebook.com/solerepresent.ph",
  },
  {
    title: "Asics Game FF",
    subtitle: "White/Dark Cobalt • SZ 10",
    price: "₱2,990",
    img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=1200&q=80&auto=format&fit=crop",
    fb: "https://www.facebook.com/solerepresent.ph",
  },
  {
    title: "Adidas Campus",
    subtitle: "SZ 8.5 • OG Box",
    price: "₱3,790",
    img: "https://assets.adidas.com/images/w_600,f_auto,q_auto/4659ee058ba34bd2a5d0af500104c17d_9366/Campus_00s_Shoes_Black_HQ8708_01_standard.jpg",
    fb: "https://www.facebook.com/solerepresent.ph",
  },
  {
    title: "New Balance 530",
    subtitle: "SZ 9.5 • Clean",
    price: "₱4,590",
    img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=1200&q=80&auto=format&fit=crop",
    fb: "https://www.facebook.com/solerepresent.ph/",
  },
  {
    title: "Converse Chuck 70",
    subtitle: "SZ 7.5 • Worn Once",
    price: "₱2,290",
    img: "https://scontent.fmnl37-2.fna.fbcdn.net/v/t51.82787-15/559005080_17927328630136349_2417124513267509195_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=127cfc&_nc_ohc=QGY4VpyJ2xYQ7kNvwE73CS0&_nc_oc=AdmBTDaDeyggZoh_qQhIfV_VrV6hj_PFEbb9qHz74Usx9QrOZiHIROhrjscX1QMrVrM&_nc_zt=23&_nc_ht=scontent.fmnl37-2.fna&_nc_gid=nRy0WSCQRNZfpy0Nwe4eiA&oh=00_AfeJmqlD2-QQ0IuNMk7SWRUnM4U-cM-B-b-mPgeSNCtbVg&oe=68F357B8",
    fb: "https://www.facebook.com/solerepresent.ph",
  },
];

export default function HotProductsPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter((p) =>
      `${p.title} ${p.subtitle} ${p.price}`.toLowerCase().includes(q)
    );
  }, [query]);

  // ----- "Find My Pair" request form state -----
  const [request, setRequest] = useState({
    name: "",
    email: "",
    model: "",
    size: "",
    budget: "",
    notes: "",
  });
  const [sending, setSending] = useState(false);
  const [requestMsg, setRequestMsg] = useState("");

  const submitRequest = async (e) => {
    e.preventDefault();
    setSending(true);
    setRequestMsg("");

    try {
      const res = await fetch("/api/find-pair", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || "Something went wrong");

      // track event
      trackEvent("submit_find_pair_request", {
        model: request.model,
        size: request.size,
        budget: request.budget,
      });

      setRequestMsg("Got it — we’ll check for that pair and reply ASAP. ✅");
      setRequest({
        name: "",
        email: "",
        model: "",
        size: "",
        budget: "",
        notes: "",
      });
    } catch (err) {
      setRequestMsg(`Oops — ${err.message}`);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700;800&display=swap');

        body {
          margin: 0;
          padding: 0;
        }

        .font-display {
          font-family: 'Bebas Neue', cursive;
        }

        .font-body {
          font-family: 'Inter', sans-serif;
        }

        .bg-ink {
          background-color: #0a0a0a;
        }

        .text-ink {
          color: #0a0a0a;
        }

        .text-ink\\/60 {
          color: rgba(10, 10, 10, 0.6);
        }

        .text-ink\\/70 {
          color: rgba(10, 10, 10, 0.7);
        }

        .bg-red {
          background-color: #ef4444;
        }

        .text-red {
          color: #ef4444;
        }

        .shadow-retro {
          box-shadow: 4px 4px 0px rgba(0, 0, 0, 0.8);
        }
      `}</style>

      <div className="min-h-screen bg-ink text-white font-body flex flex-col">
        {/* Simple header bar to match main site */}
        <header className="border-b border-white/10 bg-ink/95 sticky top-0 z-20">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <a href="/" className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Sole Represent logo"
                className="h-10 w-auto object-contain rounded-[2px]"
              />
              <span className="font-display text-2xl tracking-wide">
                SOLE REPRESENT
              </span>
            </a>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              <a href="/" className="hover:opacity-80 transition">
                Home
              </a>
              <a href="/about" className="hover:opacity-80 transition">
                About
              </a>
              <span className="bg-red text-white px-3 py-1 shadow-retro text-xs font-bold tracking-wide">
                HOT PRODUCTS
              </span>
            </nav>
          </div>
        </header>

        {/* Page content */}
        <main className="max-w-6xl mx-auto px-4 py-10 md:py-16 flex-1">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div className="space-y-3">
              <div className="inline-block bg-red text-white px-3 py-1 text-xs font-bold tracking-wider shadow-retro">
                LATEST DROPS
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl">
                Browse Hot Products
              </h1>
              <p className="text-sm md:text-base text-white/80 max-w-xl">
                Search by model, size notes, or price. Click any pair to DM on
                Facebook and lock in your size.
              </p>
            </div>

            {/* Search bar */}
            <div className="w-full md:max-w-md">
              <label
                htmlFor="search"
                className="block text-xs font-bold uppercase tracking-wide text-white/70 mb-2"
              >
                Search Sneakers
              </label>
              <div className="flex items-stretch gap-2">
                <input
                  id="search"
                  type="text"
                  placeholder="e.g. Jordan 1, size 9, 4,990"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 bg-white text-ink px-4 py-3 rounded-sm border-4 border-white shadow-retro text-sm md:text-base focus:outline-none focus:ring-4 focus:ring-red"
                />
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="px-4 py-3 bg-red text-white text-sm font-bold rounded-sm shadow-retro hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-150"
                >
                  Clear
                </button>
              </div>
              <p className="mt-2 text-xs text-white/60">
                Showing {filtered.length}{" "}
                {filtered.length === 1 ? "pair" : "pairs"}.
              </p>
            </div>
          </div>

          {/* Products grid */}
          <div className="grid gap-8 md:grid-cols-3">
            {filtered.map((p, i) => (
              <div
                key={i}
                className="group border-4 border-white bg-white p-5 shadow-retro relative hover:-translate-y-2 transition-all duration-300"
              >
                <div className="absolute -top-4 -right-4 bg-red text-white text-sm px-4 py-2 font-bold rotate-3 shadow-retro z-10">
                  🔥 HOT
                </div>

                <a
                  href={p.fb}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    trackEvent("view_product_search_page", {
                      product_title: p.title,
                      price_value: p.price,
                      source_section: "Hot Products Page",
                      query_used: query,
                    })
                  }
                  className="block"
                >
                  <div className="overflow-hidden bg-ink/5">
                    <img
                      src={p.img}
                      alt={p.title}
                      loading="lazy"
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="mt-5 space-y-3">
                    <div>
                      <h2 className="font-display text-2xl md:text-3xl leading-tight text-ink group-hover:text-red transition-colors">
                        {p.title}
                      </h2>
                      <p className="text-sm text-ink/60 mt-1 font-medium">
                        {p.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t-2 border-ink/10">
                      <div className="font-display text-2xl text-red font-bold">
                        {p.price}
                      </div>
                      <div className="text-sm text-ink/60 group-hover:text-ink transition-colors">
                        View on Facebook →
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            ))}

            {filtered.length === 0 && (
              <div className="md:col-span-3 text-center py-16 border-2 border-dashed border-white/20 rounded-sm">
                <p className="text-lg font-semibold mb-2">
                  No pairs match that search yet.
                </p>
                <p className="text-sm text-white/70">
                  Try a simpler keyword (like &quot;Jordan&quot; or &quot;size
                  9&quot;) or{" "}
                  <a
                    href="https://www.facebook.com/solerepresent.ph"
                    target="_blank"
                    rel="noreferrer"
                    className="underline font-bold hover:text-red transition"
                  >
                    DM us on Facebook
                  </a>{" "}
                  for help finding your size.
                </p>
              </div>
            )}
          </div>
        </main>

        {/* FOOTER: Find My Pair Form */}
        <footer className="border-t border-white/10 bg-ink">
          <div className="max-w-6xl mx-auto px-4 py-10 md:py-14">
            <div className="grid gap-10 md:grid-cols-[1.4fr,1.6fr] items-start">
              <div className="space-y-4">
                <div className="inline-block bg-white text-ink px-3 py-1 text-xs font-bold tracking-wider shadow-retro">
                  DIDN'T SEE YOUR PAIR?
                </div>
                <h2 className="font-display text-3xl md:text-4xl">
                  Tell us what you&apos;re looking for
                </h2>
                <p className="text-sm md:text-base text-white/80 max-w-md">
                  If your size or grail isn&apos;t listed yet, drop the details
                  here. We&apos;ll check our channels and get back to you once
                  we find a match.
                </p>
              </div>

              <form
                onSubmit={submitRequest}
                className="grid gap-4 sm:grid-cols-2"
              >
                <div className="space-y-1 sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wide text-white/70">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Juan Dela Cruz"
                    value={request.name}
                    onChange={(e) =>
                      setRequest({ ...request, name: e.target.value })
                    }
                    className="w-full bg-white text-ink px-4 py-3 rounded-sm border-4 border-white shadow-retro text-sm md:text-base focus:outline-none focus:ring-4 focus:ring-red"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wide text-white/70">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={request.email}
                    onChange={(e) =>
                      setRequest({ ...request, email: e.target.value })
                    }
                    className="w-full bg-white text-ink px-4 py-3 rounded-sm border-4 border-white shadow-retro text-sm md:text-base focus:outline-none focus:ring-4 focus:ring-red"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase tracking-wide text-white/70">
                    Sneaker model
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Jordan 1 Low, NB 530"
                    value={request.model}
                    onChange={(e) =>
                      setRequest({ ...request, model: e.target.value })
                    }
                    className="w-full bg-white text-ink px-4 py-3 rounded-sm border-4 border-white shadow-retro text-sm md:text-base focus:outline-none focus:ring-4 focus:ring-red"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase tracking-wide text-white/70">
                    Size
                  </label>
                  <input
                    type="text"
                    placeholder="US / EU size"
                    value={request.size}
                    onChange={(e) =>
                      setRequest({ ...request, size: e.target.value })
                    }
                    className="w-full bg-white text-ink px-4 py-3 rounded-sm border-4 border-white shadow-retro text-sm md:text-base focus:outline-none focus:ring-4 focus:ring-red"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wide text-white/70">
                    Budget (optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., ₱4,000–₱5,000"
                    value={request.budget}
                    onChange={(e) =>
                      setRequest({ ...request, budget: e.target.value })
                    }
                    className="w-full bg-white text-ink px-4 py-3 rounded-sm border-4 border-white shadow-retro text-sm md:text-base focus:outline-none focus:ring-4 focus:ring-red"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wide text-white/70">
                    Extra details
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Color preference, condition (BNDS/VNDS), meet-up area, or anything else."
                    value={request.notes}
                    onChange={(e) =>
                      setRequest({ ...request, notes: e.target.value })
                    }
                    className="w-full bg-white text-ink px-4 py-3 rounded-sm border-4 border-white shadow-retro text-sm md:text-base focus:outline-none focus:ring-4 focus:ring-red resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className={`sm:col-span-2 px-8 py-4 rounded-sm shadow-retro font-bold text-lg transition-all duration-200 ${
                    sending
                      ? "bg-red/60 cursor-not-allowed"
                      : "bg-red hover:translate-x-[2px] hover:translate-y-[2px]"
                  }`}
                >
                  {sending ? "Sending request…" : "Send Find My Pair Request"}
                </button>

                {!!requestMsg && (
                  <div
                    className={`sm:col-span-2 mt-2 inline-block px-4 py-3 rounded-sm border-2 text-sm ${
                      requestMsg.startsWith("Oops")
                        ? "bg-red/20 border-red text-red"
                        : "bg-white/10 border-white text-white"
                    }`}
                  >
                    {requestMsg}
                  </div>
                )}
              </form>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
