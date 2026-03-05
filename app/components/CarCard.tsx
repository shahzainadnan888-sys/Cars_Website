"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Car } from "../data/cars";
import { Badge } from "./Badge";
import { ProgressBar } from "./ProgressBar";
import { Tooltip } from "./Tooltip";

interface CarCardProps {
  car: Car;
  showBookTestDrive?: boolean;
  onBookTestDrive?: (car: Car) => void;
  variant?: "default" | "suv" | "truck";
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className="text-amber-400"
          style={i <= rating ? { color: "var(--accent)" } : { color: "var(--border)" }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export function CarCard({
  car,
  showBookTestDrive = false,
  onBookTestDrive,
  variant = "default",
}: CarCardProps) {
  const progressValue =
    car.popularity ?? car.safetyScore ?? car.durability ?? 0;
  const progressLabel =
    variant === "suv"
      ? "Safety"
      : variant === "truck"
        ? "Durability"
        : "Popularity";

  return (
    <div className="group rounded-2xl bg-[var(--card)] border border-[var(--border)] overflow-hidden shadow-premium transition-all duration-300 hover:scale-[1.02] hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={car.image}
          alt={car.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
          unoptimized
        />
        <div className="absolute top-3 left-3 flex gap-2">
          {car.badge && (
            <Badge variant={car.badge === "Discount" ? "accent" : "default"}>
              {car.badge}
            </Badge>
          )}
        </div>
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <Tooltip content="Compare this car">
            <button
              type="button"
              className="rounded-full bg-[var(--card)]/90 p-2 text-[var(--text)] hover:bg-[var(--accent)] hover:text-white transition-colors"
              aria-label="Compare"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </button>
          </Tooltip>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <Link
            href={`/best-selling#${car.id}`}
            className="inline-block rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white btn-glow"
          >
            View Details
          </Link>
        </div>
      </div>
      <div className="p-4 md:p-5">
        <h3 className="font-semibold text-lg text-[var(--text)] mb-1">{car.name}</h3>
        <p className="text-[var(--accent)] font-bold text-xl mb-2">{car.price}</p>
        <div className="flex items-center justify-between gap-2 mb-2">
          <StarRating rating={car.rating} />
        </div>
        {(car.popularity !== undefined || car.safetyScore !== undefined || car.durability !== undefined) && (
          <ProgressBar
            value={progressValue}
            label={progressLabel}
            showLabel
            className="mt-2"
          />
        )}
        {showBookTestDrive && onBookTestDrive && (
          <button
            type="button"
            onClick={() => onBookTestDrive(car)}
            className="mt-4 w-full rounded-lg border-2 border-[var(--accent)] py-2.5 text-sm font-medium text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white transition-colors btn-glow"
          >
            Book Test Drive
          </button>
        )}
      </div>
    </div>
  );
}
