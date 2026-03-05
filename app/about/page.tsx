"use client";

import React from "react";
import { Section } from "../components/Section";

const visions = [
  "To be the most trusted name in premium automotive in Pakistan and beyond.",
  "To combine cutting-edge technology with timeless design in every vehicle we offer.",
  "To create a seamless, luxury experience from first visit to ownership.",
  "To lead in sustainability and innovation in the automotive industry.",
];

const goals = [
  "Expand our showroom and service network across major cities.",
  "Launch an exclusive line of SSA Motors custom editions.",
  "Achieve top customer satisfaction ratings in the luxury segment.",
  "Partner with leading manufacturers to bring the best global models to our customers.",
];

export default function AboutPage() {
  return (
    <div className="page-enter-active min-h-screen">
      <Section title="About SSA Motors" subtitle="Premium automotive excellence by Shahzain Adnan">
        <div className="max-w-3xl mx-auto space-y-8 text-[var(--text-muted)] leading-relaxed">
          <p className="text-lg">
            SSA Motors is a luxury automotive brand founded by Shahzain Adnan, dedicated to delivering
            high-performance vehicles that combine cutting-edge technology with timeless design.
          </p>
          <p>
            From sports cars to SUVs and trucks, we offer a curated selection of premium vehicles
            built for those who demand the best. Our commitment to quality and customer experience
            sets us apart in the automotive industry.
          </p>
          <p>
            Visit us in Rawalpindi, Pakistan, or get in touch to schedule a test drive and discover
            your next vehicle.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          <div className="rounded-2xl border-2 border-[var(--border)] bg-[var(--card)] p-8">
            <h3 className="text-2xl font-bold text-[var(--text)] mb-4" style={{ color: "var(--accent)" }}>
              My Visions
            </h3>
            <ul className="space-y-3">
              {visions.map((v, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-[var(--accent)] shrink-0">▸</span>
                  <span className="text-[var(--text-muted)]">{v}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border-2 border-[var(--border)] bg-[var(--card)] p-8">
            <h3 className="text-2xl font-bold text-[var(--text)] mb-4" style={{ color: "var(--accent)" }}>
              My Goals
            </h3>
            <ul className="space-y-3">
              {goals.map((g, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-[var(--accent)] shrink-0">▸</span>
                  <span className="text-[var(--text-muted)]">{g}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </div>
  );
}
