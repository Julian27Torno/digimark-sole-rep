// src/app/page.jsx
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { trackEvent } from "./analytics";

/* Demo data — swap imgs with your own */
const PRODUCTS = [
  {
    title: "On Cloud Tilt",
    subtitle: "SZ 8–10 • BNDS",
    price: "₱5,490",
    img: "https://scontent.fmnl33-1.fna.fbcdn.net/v/t51.82787-15/583326280_17931842823136349_3259316089789484936_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=127cfc&_nc_ohc=ggmx15PkfnoQ7kNvwGGbJ5r&_nc_oc=AdmDyo5h0n8YFjxRWv06VOvqMQmVA3G-hRlSbIVSGClGjazzKmV_8GEAfxY7Mh8VkA0&_nc_zt=23&_nc_ht=scontent.fmnl33-1.fna&_nc_gid=6reNzdKLyL_zNu__siyVNg&oh=00_AfijI0hRcgttpbSYy4fNhzgAzbQQShi_Te1mSxORh3YCXQ&oe=6928A725",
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

const chunk = (arr, size) =>
  Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, (i + 1) * size)
  );

export default function App() {
  const slides = useMemo(() => chunk(PRODUCTS, 3), []);
  const [active, setActive] = useState(0);
  const timerRef = useRef(null);

  const next = () => setActive((a) => (a + 1) % slides.length);
  const prev = () => setActive((a) => (a - 1 + slides.length) % slides.length);

  // autoplay + pause on hover
  const pause = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };
  const resume = () => {
    pause();
    timerRef.current = setInterval(next, 4000);
  };

  useEffect(() => {
    resume();
    return pause;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slides.length]);

  // --- Mailchimp subscribe (via Vercel function) ---
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  async function submitEmail(e) {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    try {
      const r = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j?.error || "Subscription failed");

      // ---- GA4 TRACK: successful subscribe attempt
      trackEvent("subscribe_vip_list", {
        email_domain: email.split("@")[1],
        form_location: "Subscribe Section",
      });

      setMsg("Check your inbox to confirm your subscription. 🙌");
      setEmail("");
    } catch (err) {
      // ---- GA4 TRACK: subscription error
      trackEvent("subscription_error", {
        error_message: err.message,
      });

      setMsg(`Oops — ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  // Order/Inquiry form (stub)
  const [form, setForm] = useState({
    name: "",
    phone: "",
    model: "",
    size: "",
    method: "Meet-up (SM Clark/Marquee)",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const submitForm = async (e) => {
    e.preventDefault();
    setSent(true);

    // ---- GA4 TRACK: lead / buyer intent
    trackEvent("submit_order_inquiry", {
      name: form.name,
      model: form.model,
      size: form.size,
      method: form.method,
    });

    setForm({
      name: "",
      phone: "",
      model: "",
      size: "",
      method: "Meet-up (SM Clark/Marquee)",
      message: "",
    });
  };

  return (
    <>
      {/* global styles + utility classes */}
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

        /* extra utilities so your text shows on white cards */
        .text-ink\\/70 {
          color: rgba(10, 10, 10, 0.7);
        }

        .text-ink\\/60 {
          color: rgba(10, 10, 10, 0.6);
        }
        
        .bg-red {
          background-color: #ef4444;
        }
        
        .text-red {
          color: #ef4444;
        }
        
        .border-red {
          border-color: #ef4444;
        }
        
        .shadow-retro {
          box-shadow: 4px 4px 0px rgba(0, 0, 0, 0.8);
        }
        
        .ring-red {
          --tw-ring-color: #ef4444;
        }
      `}</style>
      
      {/* Primary = INK BLACK (dark) with HEAT RED accents */}
      <div className="min-h-screen flex flex-col font-body bg-ink text-white">
        {/* Top strip — tagline + phone */}
        <div className="bg-ink border-b border-white/10 text-sm">
          <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between">
            <span className="font-semibold">Walk Your Way.</span>
            <a href="tel:+639057580458" className="hover:opacity-80">
              📞 0905 758 0458
            </a>
          </div>
        </div>

        {/* Header (logo only) */}
        <header className="sticky top-0 z-20 bg-ink/95 backdrop-blur border-b border-white/10">
          <div className="max-w-6xl mx-auto px-4 py-5 flex items-center justify-between">
            <a
              href="#top"
              className="flex items-center"
              aria-label="Sole Represent — Home"
            >
              <img
                src="/logo.png"
                alt="Sole Represent logo"
                className="h-14 md:h-16 lg:h-20 w-auto object-contain rounded-[2px] shrink-0 select-none"
                draggable="false"
              />
            </a>

            <nav className="hidden md:flex items-center gap-6 font-medium">
              <a href="/drops" onClick={() => trackEvent("nav_click", { label: "Hot Drops" })} className="hover:opacity-80 transition">
                Hot Drops
              </a>
              <a href="/about" onClick={() => trackEvent("nav_click", { label: "About" })} className="hover:opacity-80 transition">
                About
              </a>
              <a href="#subscribe" onClick={() => trackEvent("nav_click", { label: "Subscribe" })} className="hover:opacity-80 transition">
                Subscribe
              </a>
              <a
                href="#order"
                onClick={() => trackEvent("nav_click", { label: "Order/Inquire" })}
                className="bg-red text-white px-4 py-2 rounded-sm shadow-retro hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                
              >
                Order / Inquire
              </a>
            </nav>
          </div>
        </header>

        {/* HERO */}
        <section className="bg-ink border-b border-white/10 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-20 right-10 w-64 h-64 bg-red/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
          
          <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center relative">
            <div className="space-y-6">
              <div className="inline-block">
                <div className="bg-red text-white px-4 py-2 text-sm font-bold tracking-wider shadow-retro">
                  🔥 PAMPANGA'S TRUSTED
                </div>
              </div>
              
              <h1 className="font-display text-6xl md:text-7xl lg:text-8xl leading-none">
                LEGIT.<br/>
                LOCAL.<br/>
                <span className="relative inline-block">
                  <span className="relative z-10">READY.</span>
                  <span className="absolute bottom-2 left-0 w-full h-4 bg-red -rotate-1"></span>
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-lg">
                Pampanga-based <span className="font-bold text-red">legit reseller</span> with
                proof-first listings, fair prices, and fast meet-ups or
                shipping.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <a
                  href="/drops"
                  onClick={() => trackEvent("hero_cta_click", { cta: "View Hot Drops" })}
                  className="group bg-red text-white px-8 py-4 rounded-sm shadow-retro font-bold text-lg hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-200"
                >
                  View Hot Drops
                  <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </a>
                <a
                  href="#subscribe"
                  onClick={() => trackEvent("hero_cta_click", { cta: "Get Notified" })}
                  className="border-2 border-white px-8 py-4 rounded-sm hover:bg-white hover:text-ink transition-all duration-200 font-bold text-lg"
                >
                  Get Notified
                </a>
              </div>
              
              <p className="text-sm text-white/50 pt-2">
                ⚡ Reseller — not affiliated with brands.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -top-6 -left-6 w-44 h-12 -rotate-6 bg-red text-white font-display text-lg grid place-items-center shadow-retro z-10 font-bold tracking-wider">
                NEW DROP
              </div>
              
              <div className="absolute -bottom-6 -right-6 w-32 h-12 rotate-3 bg-white text-ink font-display text-lg grid place-items-center shadow-retro z-10 font-bold">
                HOT 🔥
              </div>
              
              <div className="bg-white border-4 border-white p-4 -rotate-1 shadow-retro hover:rotate-0 transition-transform duration-300">
                <img
                  className="w-full h-[380px] object-cover"
                  src="https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1200&auto=format&fit=crop"
                  alt="Sneaker hero"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* HOT PRODUCTS */}
        <section id="drops" className="max-w-6xl mx-auto px-4 py-16 md:py-24">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="inline-block bg-red text-white px-3 py-1 text-xs font-bold tracking-wider mb-3">
                LATEST DROPS
              </div>
              <h2 className="font-display text-5xl md:text-6xl text-white">Hot Products</h2>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => { prev(); trackEvent("carousel_nav", { direction: "prev" }); }}
                className="border-2 border-white bg-ink px-5 py-3 rounded-sm shadow-retro text-white hover:translate-x-[2px] hover:translate-y-[2px] transition-all font-bold"
                aria-label="Previous"
              >
                ←
              </button>
              <button
                onClick={() => { next(); trackEvent("carousel_nav", { direction: "next" }); }}
                className="border-2 border-white bg-ink px-5 py-3 rounded-sm shadow-retro text-white hover:translate-x-[2px] hover:translate-y-[2px] transition-all font-bold"
                aria-label="Next"
              >
                →
              </button>
            </div>
          </div>

          <div
            className="overflow-hidden"
            onMouseEnter={pause}
            onMouseLeave={resume}
          >
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${active * 100}%)` }}
            >
              {slides.map((slide, s) => (
                <div
                  key={s}
                  className="min-w-full grid md:grid-cols-3 gap-8"
                >
                  {slide.map((p, i) => (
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
                          trackEvent("view_product", {
                            product_title: p.title,
                            price_value: p.price,
                            source_section: "Hot Products",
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
                            <h3 className="font-display text-2xl md:text-3xl leading-tight text-ink group-hover:text-red transition-colors">
                              {p.title}
                            </h3>
                            <p className="text-sm text-ink/60 mt-1 font-medium">
                              {p.subtitle}
                            </p>
                          </div>
                          
                          <div className="flex items-center justify-between pt-2 border-t-2 border-ink/10">
                            <div className="font-display text-2xl text-red font-bold">
                              {p.price}
                            </div>
                            <div className="text-sm text-ink/60 group-hover:text-ink transition-colors">
                              View →
                            </div>
                          </div>
                        </div>
                      </a>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          
          {/* Pagination dots */}
          <div className="flex justify-center gap-2 mt-8">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  i === active ? "bg-red w-8" : "bg-white/30"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="bg-ink border-y border-white/10 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-red/5 rounded-full blur-3xl"></div>
          
          <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 relative">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div className="space-y-6">
                <div className="inline-block bg-white text-ink px-3 py-1 text-xs font-bold tracking-wider">
                  WHY CHOOSE US
                </div>
                <h2 className="font-display text-5xl md:text-6xl leading-tight">
                  Why Sole Represent?
                </h2>
                <p className="text-xl leading-relaxed text-white/90">
                  Proof-first reselling with fair prices. Each pair includes
                  close-up legit-check shots, clear size runs, and quick
                  coordination for meet-ups or courier.
                </p>
                <div className="pt-4">
                  <div className="inline-block border-4 border-red px-6 py-3 font-bold text-lg bg-red shadow-retro">
                    NO FLUFF—JUST VALUE AND TRUST
                  </div>
                </div>
              </div>
              
              <div className="space-y-5">
                <div className="border-4 border-white p-6 bg-white shadow-retro -rotate-1 hover:rotate-0 transition-transform">
                  <div className="flex items-start gap-4">
                    <div className="text-3xl shrink-0 text-ink">✔</div>
                    <div>
                      <h3 className="font-display text-xl text-ink mb-1">Authenticity First</h3>
                      <p className="text-sm text-ink/70">
                        Standardized proof: heel stitch, tongue tag & insole shots
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="border-4 border-white p-6 bg-white shadow-retro rotate-1 hover:rotate-0 transition-transform">
                  <div className="flex items-start gap-4">
                    <div className="text-3xl shrink-0 text-ink">✔</div>
                    <div>
                      <h3 className="font-display text-xl text-ink mb-1">Customer Proof</h3>
                      <p className="text-sm text-ink/70">
                        Weekly review highlights & customer UGC
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="border-4 border-white p-6 bg-white shadow-retro -rotate-1 hover:rotate-0 transition-transform">
                  <div className="flex items-start gap-4">
                    <div className="text-3xl shrink-0 text-ink">✔</div>
                    <div>
                      <h3 className="font-display text-xl text-ink mb-1">Quick Response</h3>
                      <p className="text-sm text-ink/70">
                        ≤24h replies; Angeles City meet-ups available
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="border-4 border-red p-6 bg-red shadow-retro rotate-1 hover:rotate-0 transition-transform">
                  <div className="flex items-start gap-4">
                    <div className="text-3xl shrink-0">🔥</div>
                    <div>
                      <h3 className="font-display text-xl text-white mb-1">VIP Access</h3>
                      <p className="text-sm text-white/90">
                        Early access to hot sizes before they sell out
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SUBSCRIBE (Mailchimp via /api/subscribe) */}
        <section
          id="subscribe"
          className="max-w-6xl mx-auto px-4 py-16 md:py-24 text-white"
        >
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-block bg-red text-white px-3 py-1 text-xs font-bold tracking-wider">
              🔔 VIP ACCESS
            </div>
            
            <h2 className="font-display text-5xl md:text-6xl leading-tight">
              Join the VIP Drop List
            </h2>
            
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Get hot-drop alerts, restocks by size, and early-bird perks straight to your inbox.
            </p>

            <form
              onSubmit={submitEmail}
              className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto pt-4"
            >
              <label htmlFor="email" className="sr-only">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 border-4 border-white px-6 py-4 rounded-sm bg-white text-ink placeholder-ink/50 focus:outline-none focus:ring-4 focus:ring-red font-medium text-lg shadow-retro"
              />
              <button
                type="submit"
                disabled={loading}
                className={`px-8 py-4 rounded-sm shadow-retro transition-all duration-200 font-bold text-lg ${
                  loading
                    ? "bg-red/60 cursor-not-allowed"
                    : "bg-red hover:translate-x-[2px] hover:translate-y-[2px]"
                } text-white`}
              >
                {loading ? "Submitting…" : "Notify Me"}
              </button>
            </form>

            {!!msg && (
              <div className={`inline-block px-6 py-3 rounded-sm ${
                msg.startsWith("Oops")
                  ? "bg-red/20 border-2 border-red text-red"
                  : "bg-white/10 border-2 border-white text-white"
              }`}>
                {msg}
              </div>
            )}
          </div>
        </section>

        {/* ORDER / INQUIRY */}
        <section
          id="order"
          className="bg-ink border-t border-white/10 text-white"
        >
          <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
            <div className="max-w-3xl mx-auto">
              <div className="space-y-4 mb-10">
                <div className="inline-block bg-white text-ink px-3 py-1 text-xs font-bold tracking-wider">
                  GET IN TOUCH
                </div>
                <h2 className="font-display text-5xl md:text-6xl">Order / Inquiry</h2>
                <p className="text-lg text-white/80">
                  Prefer DM? Message us on{" "}
                  <a className="underline font-bold hover:text-red transition" href="https://www.facebook.com/solerepresent.ph" target="_blank" rel="noreferrer">
                    Facebook
                  </a>
                  {" "}or call{" "}
                  <a className="underline font-bold hover:text-red transition" href="tel:+639057580458">
                    0905 758 0458
                  </a>
                  .
                </p>
              </div>

              <form
                onSubmit={submitForm}
                className="grid gap-5 sm:grid-cols-2"
              >
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-bold text-white/80">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    required
                    placeholder="Juan Dela Cruz"
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    className="w-full border-4 border-white bg-white text-ink px-5 py-4 rounded-sm shadow-retro focus:outline-none focus:ring-4 focus:ring-red font-medium"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="phone" className="block text-sm font-bold text-white/80">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    required
                    placeholder="09xx xxx xxxx"
                    inputMode="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="w-full border-4 border-white bg-white text-ink px-5 py-4 rounded-sm shadow-retro focus:outline-none focus:ring-4 focus:ring-red font-medium"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="model" className="block text-sm font-bold text-white/80">
                    Sneaker Model
                  </label>
                  <input
                    id="model"
                    placeholder="e.g., Jordan 1 Low"
                    value={form.model}
                    onChange={(e) =>
                      setForm({ ...form, model: e.target.value })
                    }
                    className="w-full border-4 border-white bg-white text-ink px-5 py-4 rounded-sm shadow-retro focus:outline-none focus:ring-4 focus:ring-red font-medium"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="size" className="block text-sm font-bold text-white/80">
                    Preferred Size
                  </label>
                  <input
                    id="size"
                    placeholder="EU/US size"
                    value={form.size}
                    onChange={(e) =>
                      setForm({ ...form, size: e.target.value })
                    }
                    className="w-full border-4 border-white bg-white text-ink px-5 py-4 rounded-sm shadow-retro focus:outline-none focus:ring-4 focus:ring-red font-medium"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="method" className="block text-sm font-bold text-white/80">
                    Delivery Method
                  </label>
                  <select
                    id="method"
                    value={form.method}
                    onChange={(e) =>
                      setForm({ ...form, method: e.target.value })
                    }
                    className="w-full border-4 border-white bg-white text-ink px-5 py-4 rounded-sm shadow-retro focus:outline-none focus:ring-4 focus:ring-red font-medium"
                  >
                    <option>Meet-up (SM Clark/Marquee)</option>
                    <option>Courier (Lalamove / J&T / JRS)</option>
                  </select>
                </div>
                
                <div className="space-y-2 sm:col-span-2">
                  <label htmlFor="message" className="block text-sm font-bold text-white/80">
                    Additional Notes
                  </label>
                  <textarea
                    id="message"
                    rows="4"
                    placeholder="Any questions or special requests?"
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full border-4 border-white bg-white text-ink px-5 py-4 rounded-sm shadow-retro focus:outline-none focus:ring-4 focus:ring-red font-medium resize-none"
                  />
                </div>
                
                <button
                  type="submit"
                  className="sm:col-span-2 bg-red text-white px-8 py-5 rounded-sm shadow-retro font-bold text-xl hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-200"
                >
                  Send Request →
                </button>
              </form>

              {sent && (
                <div className="mt-6 p-5 bg-white/10 border-4 border-white rounded-sm text-center">
                  <p className="text-lg font-bold">
                    ✅ Got it! We'll reply ASAP.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-auto bg-ink border-t border-white/10 text-white">
          <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/70">
              © {new Date().getFullYear()} Sole Represent — Resale you can trust.
            </p>
            <div className="flex gap-6">
              <a
                href="https://www.facebook.com/solerepresent.ph"
                target="_blank"
                rel="noreferrer"
                className="hover:text-red transition font-medium"
              >
                Facebook
              </a>
              <a href="#" className="hover:text-red transition font-medium">
                Instagram
              </a>
              <a href="#" className="hover:text-red transition font-medium">
                TikTok
              </a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
