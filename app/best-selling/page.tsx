"use client";

import React, { useState } from "react";
import { getBestSelling } from "../data/cars";
import { Section } from "../components/Section";
import { CarCard } from "../components/CarCard";
import { TestDriveModal } from "../components/TestDriveModal";
import { FeedbackSection } from "../components/FeedbackSection";
import type { Car } from "../data/cars";

export default function BestSellingPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCar, setSelectedCar] = useState<Car | undefined>();
  const cars = getBestSelling();

  return (
    <div className="page-enter-active min-h-screen">
      <Section title="Best Selling" subtitle="Our most popular vehicles">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {cars.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              showBookTestDrive
              onBookTestDrive={(c) => {
                setSelectedCar(c);
                setModalOpen(true);
              }}
            />
          ))}
        </div>
      </Section>
      <FeedbackSection />
      <TestDriveModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        carName={selectedCar?.name}
      />
    </div>
  );
}
