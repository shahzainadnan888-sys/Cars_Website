"use client";

import React, { useMemo, useState } from "react";
import { getCarsByCategory } from "../data/cars";
import { Section } from "../components/Section";
import { CarCard } from "../components/CarCard";
import { Checkbox } from "../components/Checkbox";
import { RadioGroup } from "../components/RadioGroup";

const priceRanges = [
  { label: "Under $60k", min: 0, max: 60000 },
  { label: "$60k - $75k", min: 60000, max: 75000 },
  { label: "Over $75k", min: 75000, max: Infinity },
];

const payloadOptions = [
  { value: "all", label: "All" },
  { value: "1,800 lbs", label: "Up to 1,800 lbs" },
  { value: "2,500 lbs", label: "Up to 2,500 lbs" },
];

const driveOptions = [
  { value: "all", label: "All" },
  { value: "RWD", label: "RWD" },
  { value: "4WD", label: "4WD" },
];

const featureOptions = ["Tow Package", "Bed Liner", "Utility Bed"];

function parsePrice(price: string): number {
  return parseInt(price.replace(/[$,]/g, ""), 10) || 0;
}

export default function TruckPage() {
  const [priceRange, setPriceRange] = useState(0);
  const [payload, setPayload] = useState("all");
  const [driveType, setDriveType] = useState("all");
  const [features, setFeatures] = useState<Record<string, boolean>>({});

  const allCars = useMemo(() => getCarsByCategory("truck"), []);
  const filtered = useMemo(() => {
    const range = priceRanges[priceRange];
    return allCars.filter((car) => {
      const p = parsePrice(car.price);
      if (p < range.min || p > range.max) return false;
      if (payload !== "all" && car.payloadCapacity !== payload) return false;
      if (driveType !== "all" && car.driveType !== driveType) return false;
      const selectedFeatures = Object.entries(features).filter(([, v]) => v).map(([k]) => k);
      if (selectedFeatures.length && car.features) {
        const hasAll = selectedFeatures.every((f) => car.features!.includes(f));
        if (!hasAll) return false;
      }
      return true;
    });
  }, [allCars, priceRange, payload, driveType, features]);

  return (
    <div className="page-enter-active min-h-screen">
      <Section title="Trucks" subtitle="Rugged capability and durability">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 shrink-0 space-y-6">
            <div className="rounded-xl border-2 border-[var(--border)] bg-[var(--card)] p-4">
              <h3 className="font-semibold text-[var(--text)] mb-3">Price Range</h3>
              <div className="space-y-2">
                {priceRanges.map((r, i) => (
                  <label key={i} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="price-truck"
                      checked={priceRange === i}
                      onChange={() => setPriceRange(i)}
                      className="rounded-full border-[var(--border)]"
                    />
                    <span className="text-sm text-[var(--text)]">{r.label}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="rounded-xl border-2 border-[var(--border)] bg-[var(--card)] p-4">
              <h3 className="font-semibold text-[var(--text)] mb-3">Payload Capacity</h3>
              <RadioGroup name="payload" options={payloadOptions} value={payload} onChange={setPayload} />
            </div>
            <div className="rounded-xl border-2 border-[var(--border)] bg-[var(--card)] p-4">
              <h3 className="font-semibold text-[var(--text)] mb-3">Drive Type</h3>
              <RadioGroup name="drive" options={driveOptions} value={driveType} onChange={setDriveType} />
            </div>
            <div className="rounded-xl border-2 border-[var(--border)] bg-[var(--card)] p-4">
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
              <CarCard key={car.id} car={car} variant="truck" />
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
