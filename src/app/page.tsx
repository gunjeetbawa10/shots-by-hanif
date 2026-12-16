"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Camera,
  Check,
  Film,
  Heart,
  Phone,
  Sparkles,
  Star,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const CHAPTERS = [
  {
    id: "nikkah",
    label: "Nikkah & Ceremony",
    title: "Quiet vows, trembling hands, and the glances nobody else noticed.",
    desc: "We move through the room with calm discretion — capturing the quiet tears in the back row, the jewellery details, and the weight of the moment without turning your ceremony into a film set.",
    deliverable: "Full Documentary Stills + 4K Highlight Film",
  },
  {
    id: "walima",
    label: "Walima & Reception",
    title: "Grand entrances, candlelit speeches, and unguarded laughter.",
    desc: "From intricate embroidered couture to high-energy dance floors, we balance dramatic editorial portraits with spontaneous, kinetic frames that feel alive decades from now.",
    deliverable: "Dual-Shooter Coverage + Same-Week Teasers",
  },
  {
    id: "prewedding",
    label: "Pre-Wedding & Mehndi",
    title: "Warm golden-hour portraits with zero awkward posing.",
    desc: "You don't need to know what to do with your hands. We keep you laughing, walking, and present with each other so every frame looks like a still from your favourite film.",
    deliverable: "Editorial Location Shoot + Colour-Graded Gallery",
  },
];

const QUOTES = [
  {
    text: "Hanif and the team completely understood our vision. On a wedding day, things get hectic, but they brought such a calm, friendly energy that instantly put us at ease.",
    author: "Verified Wedding Couple",
    event: "Birmingham · Full Weekend Coverage",
  },
  {
    text: "The attention to detail is unmatched. Looking back at our photos and videos feels like reliving the exact seconds of the day. They didn't just take pictures; they told our story.",
    author: "Verified Bride & Groom",
    event: "West Midlands · Nikkah & Walima",
  },
  {
    text: "Super professional, punctual, and easy to work with from the first inquiry all the way to the final gallery drop. Couldn't recommend them enough!",
    author: "Verified Couple",
    event: "UK Destination Wedding",
  },
];

export default function ShotsByHanifHome() {
  const [activeChapter, setActiveChapter] = useState("nikkah");
  const [submitted, setSubmitted] = useState(false);
  const [booking, setBooking] = useState({
    couple: "",
    date: "",
    venue: "",
    phone: "",
    coverage: "Photography + Cinema Film",
  });

  const current = CHAPTERS.find((c) => c.id === activeChapter) ?? CHAPTERS[0];

  return (
    <div className="min-h-screen bg-[#0E0C0A] text-[#F5EFE6]">
      {/* Minimal Editorial Header */}
      <header className="fixed top-0 right-0 left-0 z-50 border-b border-white/10 bg-[#0E0C0A]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#" className="flex flex-col">
            <span className="font-serif text-2xl tracking-wide text-[#F5EFE6]">
              Shots By Hanif
            </span>
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#D4AF6A]">
              Birmingham · UK Weddings
            </span>
          </a>

          <nav className="hidden items-center gap-9 text-xs font-medium uppercase tracking-[0.18em] text-[#F5EFE6]/70 md:flex">
            <a href="#chapters" className="transition hover:text-[#D4AF6A]">
              Chapters
            </a>
            <a href="#philosophy" className="transition hover:text-[#D4AF6A]">
              Approach
            </a>
            <a href="#reviews" className="transition hover:text-[#D4AF6A]">
              142 Reviews
            </a>
            <a href="#inquire" className="transition hover:text-[#D4AF6A]">
              Check Date
            </a>
          </nav>

          <a
            href="#inquire"
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/60 bg-[#D4AF6A]/10 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF6A] transition hover:bg-[#D4AF6A] hover:text-[#0E0C0A]"
          >
            Reserve Date
          </a>
        </div>
      </header>

      {/* Full-Bleed Cinema Hero */}
      <section className="relative flex min-h-[95vh] items-end overflow-hidden pt-28 pb-16 lg:pb-24">
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: EASE }}
          className="absolute inset-0"
        >
          <img
            src="/images/hanif-hero.jpg"
            alt="Candid luxury South Asian wedding couple walking at golden hour"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0A] via-[#0E0C0A]/45 to-[#0E0C0A]/30" />
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-4 py-1.5 text-xs text-[#F5EFE6]/90 backdrop-blur-md"
          >
            <Star className="h-3.5 w-3.5 fill-[#D4AF6A] text-[#D4AF6A]" />
            <span>4.8★ across 142 Verified Google Reviews · Birmingham & UK</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            className="mt-6 max-w-4xl font-serif text-5xl leading-[1.02] font-normal tracking-tight text-[#F5EFE6] sm:text-7xl"
          >
            Unscripted love stories, captured with{" "}
            <span className="italic text-[#D4AF6A]">calm cinema</span>.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: EASE }}
            className="mt-8 flex flex-col justify-between gap-8 border-t border-white/15 pt-8 md:flex-row md:items-end"
          >
            <p className="max-w-xl text-base leading-relaxed text-[#F5EFE6]/80">
              No stiff posing. No barking orders through a busy wedding hall.
              Just warm, intuitive storytelling that catches the lace on the
              dress, the laughter between cousins, and the quiet seconds you
              never want to forget.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#inquire"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#D4AF6A] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#0E0C0A] transition hover:bg-[#e5c484]"
              >
                Check 2026–2027 Availability
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="https://instagram.com/shotsbyhanif"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/30 px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#F5EFE6] backdrop-blur-md transition hover:border-[#D4AF6A]"
              >
                <Camera className="h-4 w-4 text-[#D4AF6A]" />
                @shotsbyhanif
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interactive Wedding Chapters */}
      <section id="chapters" className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF6A]">
                Every Chapter of Your Celebration
              </span>
              <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
                Built for multi-day weddings and intimate moments alike.
              </h2>

              <div className="mt-8 flex flex-wrap gap-2.5">
                {CHAPTERS.map((chap) => (
                  <button
                    key={chap.id}
                    onClick={() => setActiveChapter(chap.id)}
                    className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                      activeChapter === chap.id
                        ? "bg-[#D4AF6A] text-[#0E0C0A]"
                        : "border border-white/15 text-[#F5EFE6]/70 hover:border-[#D4AF6A]/60"
                    }`}
                  >
                    {chap.label}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="mt-8 rounded-3xl border border-white/10 bg-[#171411] p-8"
                >
                  <h3 className="font-serif text-3xl font-normal text-[#F5EFE6]">
                    {current.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#F5EFE6]/75">
                    {current.desc}
                  </p>
                  <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-xs uppercase tracking-[0.16em] text-[#D4AF6A]">
                    <Sparkles className="h-4 w-4" />
                    {current.deliverable}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[2rem] border border-[#D4AF6A]/20">
                <img
                  src="/images/hanif-detail.jpg"
                  alt="Fine-art bridal henna hands and gold jewelry in soft window light"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0A]/75 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#F5EFE6]/85">
                  <span>Microscopic Detail</span>
                  <span className="text-[#D4AF6A]">35mm Editorial Grade</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Act Philosophy */}
      <section id="philosophy" className="border-y border-white/10 bg-[#14110E] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Heart,
                title: "Calm Energy in the Chaos",
                desc: "Weddings run late, families get emotional, timelines shift. Couples tell us our calm presence is what let them actually enjoy their own day.",
              },
              {
                icon: Camera,
                title: "Zero Stiff Posing",
                desc: "Gentle direction when you want iconic portraits, invisible documentary coverage everywhere else — so your gallery feels unmistakably like you.",
              },
              {
                icon: Film,
                title: "Stills & Cinema in Harmony",
                desc: "Our photo and video team works as one cohesive unit — never fighting for angles, never blocking guests, delivering unified colour and emotion.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-[#0E0C0A] p-8"
                >
                  <Icon className="h-6 w-6 text-[#D4AF6A]" />
                  <h3 className="mt-6 font-serif text-2xl text-[#F5EFE6]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F5EFE6]/70">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 142 Reviews */}
      <section id="reviews" className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF6A]">
              Loved Across the West Midlands & UK
            </span>
            <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
              142 Couples. One Consistent Feeling.
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {QUOTES.map((q, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#15120F] p-8"
              >
                <div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-[#D4AF6A] text-[#D4AF6A]"
                      />
                    ))}
                  </div>
                  <p className="mt-5 font-serif text-xl leading-relaxed italic text-[#F5EFE6]/90">
                    &ldquo;{q.text}&rdquo;
                  </p>
                </div>
                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="text-sm font-semibold text-[#F5EFE6]">
                    {q.author}
                  </p>
                  <p className="text-xs text-[#D4AF6A]">{q.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Date Availability & Booking */}
      <section id="inquire" className="border-t border-white/10 bg-[#15120F] py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="rounded-[2.25rem] border border-[#D4AF6A]/25 bg-[#0E0C0A] p-8 sm:p-12">
            <div className="text-center">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
                <Calendar className="h-3.5 w-3.5" />
                Limited Peak Weekend Dates
              </span>
              <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
                Tell us about your wedding day.
              </h2>
              <p className="mt-3 text-sm text-[#F5EFE6]/65">
                Based in Birmingham (205 Kings Rd, B11 2AA) · Travelling
                nationwide. Call or WhatsApp{" "}
                <a
                  href="tel:+447983275382"
                  className="text-[#D4AF6A] underline underline-offset-4"
                >
                  +44 7983 275382
                </a>
                .
              </p>
            </div>

            {submitted ? (
              <div className="mt-10 rounded-2xl border border-[#D4AF6A]/30 bg-[#171411] p-8 text-center">
                <Check className="mx-auto h-10 w-10 text-[#D4AF6A]" />
                <h3 className="mt-4 font-serif text-3xl">
                  We&apos;ve received your date enquiry!
                </h3>
                <p className="mt-2 text-sm text-[#F5EFE6]/70">
                  Hanif will check availability for {booking.date || "your date"}{" "}
                  and message you on {booking.phone} with packages & full
                  galleries.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-10 grid gap-5 sm:grid-cols-2"
              >
                <input
                  required
                  type="text"
                  placeholder="Couple names (e.g. Ayesha & Bilal)"
                  value={booking.couple}
                  onChange={(e) =>
                    setBooking({ ...booking, couple: e.target.value })
                  }
                  className="rounded-xl border border-white/15 bg-[#161310] px-4 py-3.5 text-sm text-[#F5EFE6] outline-none focus:border-[#D4AF6A]"
                />
                <input
                  required
                  type="tel"
                  placeholder="WhatsApp / Phone number"
                  value={booking.phone}
                  onChange={(e) =>
                    setBooking({ ...booking, phone: e.target.value })
                  }
                  className="rounded-xl border border-white/15 bg-[#161310] px-4 py-3.5 text-sm text-[#F5EFE6] outline-none focus:border-[#D4AF6A]"
                />
                <input
                  type="date"
                  value={booking.date}
                  onChange={(e) =>
                    setBooking({ ...booking, date: e.target.value })
                  }
                  className="rounded-xl border border-white/15 bg-[#161310] px-4 py-3.5 text-sm text-[#F5EFE6] outline-none focus:border-[#D4AF6A]"
                />
                <select
                  value={booking.coverage}
                  onChange={(e) =>
                    setBooking({ ...booking, coverage: e.target.value })
                  }
                  className="rounded-xl border border-white/15 bg-[#161310] px-4 py-3.5 text-sm text-[#F5EFE6] outline-none focus:border-[#D4AF6A]"
                >
                  <option>Photography + Cinema Film</option>
                  <option>Wedding Photography Only</option>
                  <option>Multi-Day Coverage (Mehndi + Nikkah + Walima)</option>
                  <option>Pre-Wedding Editorial Shoot</option>
                </select>
                <button
                  type="submit"
                  className="rounded-full bg-[#D4AF6A] py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#0E0C0A] transition hover:bg-[#e5c484] sm:col-span-2"
                >
                  Check Availability & Request Brochure
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-10 text-xs text-[#F5EFE6]/50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row lg:px-10">
          <p>© {new Date().getFullYear()} Shots By Hanif · Birmingham, UK</p>
          <div className="flex items-center gap-6">
            <a href="tel:+447983275382" className="hover:text-[#D4AF6A]">
              +44 7983 275382
            </a>
            <a
              href="https://instagram.com/shotsbyhanif"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#D4AF6A]"
            >
              Instagram @shotsbyhanif
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
