// src/app/about/page.jsx
"use client";

import React from "react";

export default function AboutPage() {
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

      <div className="min-h-screen bg-ink text-white font-body">
        {/* Header */}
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
              <a href="/drops" className="hover:opacity-80 transition">
                Hot Products
              </a>
              <span className="bg-red text-white px-3 py-1 shadow-retro text-xs font-bold tracking-wide">
                ABOUT
              </span>
            </nav>
          </div>
        </header>

        {/* Main */}
        <main className="max-w-6xl mx-auto px-4 py-10 md:py-16 space-y-12 md:space-y-16">
          {/* Page title + intro */}
          <section className="space-y-6">
            <div className="inline-block bg-red text-white px-3 py-1 text-xs font-bold tracking-wider shadow-retro">
              BRAND OVERVIEW
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight">
              about sole represent.ph
            </h1>

            <div className="border-4 border-white bg-white text-ink p-6 md:p-8 shadow-retro max-w-3xl">
              <p className="text-sm md:text-base text-ink/70 leading-relaxed">
                Keeps things legit, not just with pairs, but with our brand too.
                Our name, script wordmark, sneaker badge, the phrases{" "}
                <span className="font-semibold">“Walk Your Way”</span> and{" "}
                <span className="font-semibold">“Legit. Local. Ready.”</span>,
                plus our templates, packaging, SKU format, icons, and any
                photos/graphics we publish are proprietary assets that help
                customers know they’re dealing with the real us.
              </p>
            </div>
          </section>

          {/* Overview / sections */}
          <section className="space-y-6">
            <h2 className="font-display text-3xl md:text-4xl">
              Overview
            </h2>

            <div className="grid gap-8 md:grid-cols-2">
              {/* Words We Walk By */}
              <div className="border-4 border-white bg-white text-ink p-6 md:p-8 shadow-retro -rotate-1 hover:rotate-0 transition-transform">
                <h3 className="font-display text-2xl md:text-3xl mb-3">
                  Words We Walk By
                </h3>
                <p className="text-sm md:text-base text-ink/70 leading-relaxed">
                  <span className="font-semibold text-red">
                    “Walk Your Way”
                  </span>{" "}
                  means owning every step from the pair you choose to how you
                  get it. We keep it simple: legit sneakers, clear sizing help,
                  fast meetups or delivery, and replies that don’t leave you
                  hanging. No pressure, no gimmicks—just the right pair, on your
                  terms.
                </p>
              </div>

              {/* Where It Started */}
              <div className="border-4 border-white bg-white text-ink p-6 md:p-8 shadow-retro rotate-1 hover:rotate-0 transition-transform">
                <h3 className="font-display text-2xl md:text-3xl mb-3">
                  Where It Started
                </h3>
                <p className="text-sm md:text-base text-ink/70 leading-relaxed">
                  We started as sneaker fans helping friends land the right
                  pairs—then the DMs kept coming. Sole Represent grew from local
                  meetups and late-night sizing advice into a go-to spot for
                  legit, hassle-free buys. No storefront, no fluff—just care,
                  clarity, and community. The goal was simple: get real shoes on
                  real feet, fast.
                </p>
              </div>
            </div>
          </section>

          {/* Mission & Promise */}
          <section className="space-y-6">
            <h2 className="font-display text-3xl md:text-4xl">
              Mission &amp; Promise
            </h2>

            <div className="grid gap-8 md:grid-cols-[2fr,1fr]">
              <div className="border-4 border-white bg-white text-ink p-6 md:p-8 shadow-retro -rotate-1 hover:rotate-0 transition-transform">
                <p className="text-sm md:text-base text-ink/70 leading-relaxed">
                  We source legit pairs from trusted channels and bring them
                  closer via meetups &amp; shipping. Every drop, every pair, and
                  every reply is handled with the same thing in mind: make it
                  easy for you to get what you paid for—no stress, no second
                  guessing.
                </p>
              </div>

              <div className="border-4 border-red bg-red text-white p-6 md:p-8 shadow-retro rotate-1 hover:rotate-0 transition-transform flex items-center">
                <div>
                  <p className="text-xs font-bold tracking-wider mb-2">
                    HIGHLIGHT
                  </p>
                  <p className="font-display text-2xl md:text-3xl leading-tight">
                    “Fast Replies, Legit pairs, No drama”
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
