"use client";

import React, { useMemo, useState } from "react";
import { getCarsByCategory } from "../data/cars";
import { Section } from "../components/Section";
import { CarCard } from "../components/CarCard";
import { Checkbox } from "../components/Checkbox";
import { RadioGroup } from "../components/RadioGroup";
import { Tooltip } from "../components/Tooltip";

const priceRanges = [
  { label: "Under $60k", min: 0, max: 60000 },
  { label: "$60k - $70k", min: 60000, max: 70000 },
  { label: "Over $70k", min: 70000, max: Infinity },
];

const seatingOptions = [
  { value: "all", label: "All" },
  { value: "5 Seater", label: "5 Seater" },
  { value: "7 Seater", label: "7 Seater" },
];

const featureOptions = ["AWD", "Third Row", "Premium Sound", "Sunroof", "Leather"];

function parsePrice(price: string): number {
  return parseInt(price.replace(/[$,]/g, ""), 10) || 0;
}

export default function SUVPage() {
  const [priceRange, setPriceRange] = useState(0);
  const [seating, setSeating] = useState("all");
  const [features, setFeatures] = useState<Record<string, boolean>>({});

  const allCars = useMemo(() => getCarsByCategory("suv"), []);
  const filtered = useMemo(() => {
    const range = priceRanges[priceRange];
    return allCars.filter((car) => {
      const p = parsePrice(car.price);
      if (p < range.min || p > range.max) return false;
      if (seating !== "all" && car.seating !== seating) return false;
      const selectedFeatures = Object.entries(features).filter(([, v]) => v).map(([k]) => k);
      if (selectedFeatures.length && car.features) {
        const hasAll = selectedFeatures.every((f) => car.features!.includes(f));
        if (!hasAll) return false;
      }
      return true;
    });
  }, [allCars, priceRange, seating, features]);

  const toggleFeature = (f: string) => {
    setFeatures((prev) => ({ ...prev, [f]: !prev[f] }));
  };

  return (
    <div className="page-enter-active min-h-screen">
      <Section title="SUV" subtitle="Space, safety, and versatility">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 shrink-0 space-y-6">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
              <h3 className="font-semibold text-[var(--text)] mb-3">Price Range</h3>
              <div className="space-y-2">
                {priceRanges.map((r, i) => (
                  <label key={i} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="price-suv"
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
              <h3 className="font-semibold text-[var(--text)] mb-3">Seating Capacity</h3>
              <RadioGroup name="seating" options={seatingOptions} value={seating} onChange={setSeating} />
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
              <h3 className="font-semibold text-[var(--text)] mb-3">Features</h3>
              {featureOptions.map((f) => (
                <Checkbox
                  key={f}
                  label={f}
                  checked={features[f] ?? false}
                  onChange={(v) => setFeatures((prev) => ({ ...prev, [f]: v }))}
                />
              ))}
            </div>
          </aside>
          <div className="flex-1 grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((car) => (
              <CarCard key={car.id} car={car} variant="suv" />
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
