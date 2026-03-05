"use client";

import React, { useState } from "react";
import { Modal } from "./Modal";
import { useToast } from "../context/ToastContext";

interface TestDriveModalProps {
  isOpen: boolean;
  onClose: () => void;
  carName?: string;
}

export function TestDriveModal({ isOpen, onClose, carName }: TestDriveModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const { addToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !date) {
      addToast("Please fill all fields.", "error");
      return;
    }
    addToast("Test drive booked successfully! We'll contact you soon.", "success");
    setName("");
    setPhone("");
    setDate("");
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={carName ? `Book Test Drive: ${carName}` : "Book Test Drive"}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[var(--text)] mb-1">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-2.5 text-[var(--text)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
            placeholder="Your name"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--text)] mb-1">Phone</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-2.5 text-[var(--text)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
            placeholder="Phone number"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--text)] mb-1">Preferred Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-2.5 text-[var(--text)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-lg bg-[var(--accent)] px-4 py-3 font-medium text-white transition-all hover:opacity-90 btn-glow"
        >
          Submit
        </button>
      </form>
    </Modal>
  );
}
