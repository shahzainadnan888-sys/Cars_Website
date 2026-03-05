"use client";

import React, { useMemo, useState } from "react";
import { getCarsByCategory } from "../data/cars";
import { Section } from "../components/Section";
import { CarCard } from "../components/CarCard";
import { Checkbox } from "../components/Checkbox";
import { RadioGroup } from "../components/RadioGroup";
import { Tooltip } from "../components/Tooltip";
import type { Car } from "../data/cars";

const priceRanges = [
  { label: "Under $100k", min: 0, max: 100000 },
  { label: "$100k - $500k", min: 100000, max: 500000 },
  { label: "Over $500k", min: 500000, max: Infinity },
];

const fuelOptions = [
  { value: "all", label: "All" },
  { value: "Petrol", label: "Petrol" },
  { value: "Diesel", label: "Diesel" },
  { value: "Hybrid", label: "Hybrid" },
];

const transmissionOptions = [
  { value: "all", label: "All" },
  { value: "Automatic", label: "Automatic" },
  { value: "Manual", label: "Manual" },
];

const featureOptions = ["Leather", "Sunroof", "Sport Mode", "Carbon Fiber", "Track Mode"];

function parsePrice(price: string): number {
  return parseInt(price.replace(/[$,]/g, ""), 10) || 0;
}

export default function SportsPage() {
  const [priceRange, setPriceRange] = useState(0);
  const [fuel, setFuel] = useState("all");
  const [transmission, setTransmission] = useState("all");
  const [features, setFeatures] = useState<Record<string, boolean>>({});

  const allCars = useMemo(() => getCarsByCategory("sports"), []);
  const filtered = useMemo(() => {
    const range = priceRanges[priceRange];
    return allCars.filter((car) => {
      const p = parsePrice(car.price);
      if (p < range.min || p > range.max) return false;
      if (fuel !== "all" && car.fuelType !== fuel) return false;
      if (transmission !== "all" && car.transmission !== transmission) return false;
      const selectedFeatures = Object.entries(features).filter(([, v]) => v).map(([k]) => k);
      if (selectedFeatures.length && car.features) {
        const hasAll = selectedFeatures.every((f) => car.features!.includes(f));
        if (!hasAll) return false;
      }
      return true;
    });
  }, [allCars, priceRange, fuel, transmission, features]);

  const toggleFeature = (f: string) => {
    setFeatures((prev) => ({ ...prev, [f]: !prev[f] }));
  };

  return (
    <div className="page-enter-active min-h-screen">
      <Section title="Sports Cars" subtitle="Performance and style">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 shrink-0 space-y-6">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
              <h3 className="font-semibold text-[var(--text)] mb-3">Price Range</h3>
              <div className="space-y-2">
                {priceRanges.map((r, i) => (
                  <label key={i} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="price"
                      checked={priceRange === i}
                      onChange={() => setPriceRange(i)}
                      className="rounded-full border-[var(--border)]"
                    />
                    <span className="text-sm text-[var(--text)]">{r.label}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
              <div className="flex items-center gap-2 mb-3">
                <h3 className="font-semibold text-[var(--text)]">Fuel Type</h3>
                <Tooltip content="Filter by fuel type">
                  <span className="text-[var(--text-muted)] cursor-help">ⓘ</span>
                </Tooltip>
              </div>
              <RadioGroup name="fuel" options={fuelOptions} value={fuel} onChange={setFuel} />
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
              <h3 className="font-semibold text-[var(--text)] mb-3">Transmission</h3>
              <RadioGroup name="trans" options={transmissionOptions} value={transmission} onChange={setTransmission} />
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
              <h3 className="font-semibold text-[var(--text)] mb-3">Features</h3>
              {featureOptions.map((f) => (
                <Checkbox
                  key={f}
                  label={f}
                  checked={features[f] ?? false}
                  onChange={(v) => toggleFeature(f)}
                />
              ))}
            </div>
          </aside>
          <div className="flex-1 grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((car) => (
              <CarCard key={car.id} car={car} variant="default" />
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
