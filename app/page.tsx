"use client";

import React, { useState } from "react";
import Image from "next/image";
import { getFeaturedCars } from "./data/cars";
import { Section } from "./components/Section";
import { CarCard } from "./components/CarCard";
import { TestDriveModal } from "./components/TestDriveModal";
import { FeedbackSection } from "./components/FeedbackSection";
import { ScrollReveal } from "./components/ScrollReveal";
import { HeroCarousel } from "./components/HeroCarousel";

const homeImages = [
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600",
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600",
  "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600",
  "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600",
  "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=600",
  "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600",
];

export default function Home() {
  const [testDriveOpen, setTestDriveOpen] = useState(false);
  const featured = getFeaturedCars();

  return (
    <div className="page-enter-active">
      <HeroCarousel onBookTestDrive={() => setTestDriveOpen(true)} />

      <Section
        title="Featured Cars"
        subtitle="Handpicked performance and luxury vehicles"
      >
        <ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </ScrollReveal>
      </Section>

      <Section title="Gallery" subtitle="A glimpse of our premium fleet">
        <ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {homeImages.map((src, i) => (
              <div key={i} className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-premium group">
                <Image
                  src={src}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  unoptimized
                />
              </div>
            ))}
          </div>
        </ScrollReveal>
      </Section>

      <FeedbackSection />

      <TestDriveModal isOpen={testDriveOpen} onClose={() => setTestDriveOpen(false)} />
    </div>
  );
}
