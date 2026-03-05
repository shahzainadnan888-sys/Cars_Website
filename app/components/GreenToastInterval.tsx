"use client";

import { useEffect, useRef } from "react";
import { useToast } from "../context/ToastContext";

const messages = [
  "Welcome to SSA Motors!",
  "Check out our latest arrivals.",
  "Book a test drive today.",
  "Premium cars at SSA Motors.",
  "Thank you for visiting SSA Motors.",
  "Explore our best-selling vehicles.",
];

export function GreenToastInterval() {
  const { addToast } = useToast();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const TOAST_INTERVAL_MS = 7000;
    const scheduleNext = () => {
      intervalRef.current = setTimeout(() => {
        const msg = messages[Math.floor(Math.random() * messages.length)];
        addToast(msg, "success");
        scheduleNext();
      }, TOAST_INTERVAL_MS);
    };
    scheduleNext();
    return () => {
      if (intervalRef.current) clearTimeout(intervalRef.current);
    };
  }, [addToast]);

  return null;
}
