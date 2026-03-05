"use client";

import React from "react";
import { Section } from "../components/Section";
import { Accordion } from "../components/Accordion";
import { Tooltip } from "../components/Tooltip";

const services = [
  {
    title: "Vehicle Sales",
    description: "New and premium pre-owned vehicles.",
    icon: "🚗",
  },
  {
    title: "Financing",
    description: "Flexible financing options for every budget.",
    icon: "💰",
  },
  {
    title: "Trade-In",
    description: "Get the best value for your current vehicle.",
    icon: "🔄",
  },
  {
    title: "Maintenance",
    description: "Expert service and genuine parts.",
    icon: "🔧",
  },
];

const visions = [
  "To be the most trusted name in premium automotive.",
  "To combine cutting-edge technology with timeless design.",
  "To create a seamless, luxury experience from first visit to ownership.",
];

const goals = [
  "Expand our showroom and service network across major cities.",
  "Launch an exclusive line of SSA Motors custom editions.",
  "Achieve top customer satisfaction ratings in the luxury segment.",
];

const faqItems = [
  {
    title: "What financing options do you offer?",
    content:
      "We offer various financing plans including low APR rates, extended terms, and lease options. Our team will work with you to find the best solution.",
  },
  {
    title: "Do you accept trade-ins?",
    content:
      "Yes. We accept trade-ins and provide fair valuations. Bring your vehicle for a free appraisal and we'll apply the value toward your new purchase.",
  },
  {
    title: "Where is SSA Motors located?",
    content:
      "We are located in Rawalpindi, Pakistan. Contact us for directions or to schedule a visit.",
  },
  {
    title: "How do I book a test drive?",
    content:
      "You can book a test drive through our website using the 'Book Test Drive' button, or contact us directly by phone or email.",
  },
];

export default function ServicesPage() {
  return (
    <div className="page-enter-active min-h-screen">
      <Section title="Our Services" subtitle="Everything you need for your automotive journey">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {services.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 text-center transition-all duration-300 hover:scale-[1.02] hover:shadow-premium group"
            >
              <Tooltip content={s.description}>
                <div
                  className="text-4xl mb-3 transition-transform group-hover:scale-110"
                  style={{ filter: "grayscale(0)" }}
                >
                  {s.icon}
                </div>
              </Tooltip>
              <h3 className="font-semibold text-lg text-[var(--text)]">{s.title}</h3>
              <p className="text-sm text-[var(--text-muted)] mt-1">{s.description}</p>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto mb-20">
          <h2 className="text-2xl font-bold text-[var(--text)] text-center mb-8">
            My Visions & Goals
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl border-2 border-[var(--border)] bg-[var(--card)] p-6">
              <h3 className="text-xl font-bold mb-4" style={{ color: "var(--accent)" }}>My Visions</h3>
              <ul className="space-y-2 text-[var(--text-muted)]">
                {visions.map((v, i) => (
                  <li key={i} className="flex gap-2"><span style={{ color: "var(--accent)" }}>▸</span> {v}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border-2 border-[var(--border)] bg-[var(--card)] p-6">
              <h3 className="text-xl font-bold mb-4" style={{ color: "var(--accent)" }}>My Goals</h3>
              <ul className="space-y-2 text-[var(--text-muted)]">
                {goals.map((g, i) => (
                  <li key={i} className="flex gap-2"><span style={{ color: "var(--accent)" }}>▸</span> {g}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-[var(--text)] text-center mb-6">
            Frequently Asked Questions
          </h2>
          <Accordion
            items={faqItems.map((item) => ({
              title: item.title,
              content: item.content,
            }))}
          />
        </div>
      </Section>
    </div>
  );
}
