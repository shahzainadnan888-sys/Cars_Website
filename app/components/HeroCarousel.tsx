"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Tooltip } from "./Tooltip";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920",
    title: "Drive the Future with SSA Motors",
    subtitle: "Premium automotive excellence. Sports, SUV, and Trucks built for performance and luxury.",
  },
  {
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920",
    title: "Performance Redefined",
    subtitle: "Experience power and precision in every model.",
  },
  {
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1920",
    title: "Luxury Meets Innovation",
    subtitle: "Cutting-edge technology meets timeless design.",
  },
  {
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1920",
    title: "Your Journey Starts Here",
    subtitle: "Find the perfect vehicle for your lifestyle.",
  },
];

interface HeroCarouselProps {
  onBookTestDrive: () => void;
}

export function HeroCarousel({ onBookTestDrive }: HeroCarouselProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === index ? "opacity-100 z-0" : "opacity-0 z-0"
          }`}
        >
          <Image
            src={slide.image}
            alt=""
            fill
            className="object-cover"
            priority={i === 0}
            unoptimized
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-black/60 z-[1]" />
      <div className="relative z-10 container-custom text-center text-white px-4 w-full">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 animate-[fadeIn_0.6s_ease-out]">
          {slides[index].title}
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          {slides[index].subtitle}
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Tooltip content="Browse our full catalog of vehicles">
            <Link
              href="/best-selling"
              className="inline-flex rounded-lg bg-[var(--accent)] px-8 py-4 font-semibold text-white transition-all hover:opacity-90 btn-glow"
            >
              Explore Cars
            </Link>
          </Tooltip>
          <Tooltip content="Schedule a test drive at your convenience">
            <button
              type="button"
              onClick={onBookTestDrive}
              className="inline-flex rounded-lg border-2 border-white px-8 py-4 font-semibold text-white transition-all hover:bg-white hover:text-black"
            >
              Book Test Drive
            </button>
          </Tooltip>
        </div>
      </div>
      <div className="absolute bottom-8 left-0 right-0 z-10 flex justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-8 bg-[var(--accent)]" : "w-2 bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={() => setIndex((i) => (i + 1) % slides.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white transition-colors"
        aria-label="Next slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white transition-colors"
        aria-label="Previous slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
    </section>
  );
}
