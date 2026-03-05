"use client";

import React, { useState } from "react";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";

interface Review {
  id: string;
  rating: number;
  comment: string;
  author: string;
  avatar?: string;
}

export function FeedbackSection() {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState<Review[]>([]);
  const { addToast } = useToast();
  const { user } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      addToast("Please select a rating.", "error");
      return;
    }
    if (!comment.trim()) {
      addToast("Please enter your feedback.", "error");
      return;
    }
    const newReview: Review = {
      id: `r-${Date.now()}`,
      rating,
      comment: comment.trim(),
      author: user?.name ?? "Guest",
      avatar: user?.avatar,
    };
    setReviews((prev) => [newReview, ...prev]);
    setComment("");
    setRating(0);
    addToast("Thank you for your feedback!", "success");
  };

  return (
    <section className="py-16 md:py-24 bg-[var(--card)]/50" id="feedback">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-3">
            Customer Feedback
          </h2>
          <p className="text-[var(--text-muted)] text-lg max-w-2xl mx-auto">
            Share your experience with SSA Motors. We value your opinion.
          </p>
        </div>
        <div className="max-w-2xl mx-auto mb-16">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border-2 border-[var(--border)] bg-[var(--card)] p-6 md:p-8 shadow-premium"
          >
            <div className="mb-6">
              <p className="text-sm font-semibold text-[var(--text)] mb-3">Your rating</p>
              <div className="flex gap-3 justify-center md:justify-start">
                {[1, 2, 3, 4, 5].map((i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setRating(i)}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold transition-all duration-200 hover:scale-110 ${
                      i <= rating
                        ? "bg-[var(--accent)] text-white shadow-lg"
                        : "bg-[var(--border)] text-[var(--text-muted)] hover:bg-[var(--accent)]/20"
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-semibold text-[var(--text)] mb-2">
                Your feedback
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
                className="w-full rounded-xl border-2 border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--text)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20 transition-all"
                placeholder="Tell us about your experience with SSA Motors..."
                required
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-[var(--accent)] py-4 font-semibold text-white text-lg btn-glow hover:opacity-95 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Submit Feedback
            </button>
          </form>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <div
              key={r.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-premium animate-[fadeIn_0.3s_ease-out]"
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="h-12 w-12 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0"
                  style={{ backgroundColor: "var(--accent)" }}
                >
                  {r.avatar ? (
                    <img src={r.avatar} alt="" className="h-full w-full rounded-full object-cover" />
                  ) : (
                    r.author.charAt(0).toUpperCase()
                  )}
                </div>
                <div>
                  <p className="font-semibold text-[var(--text)]">{r.author}</p>
                  <div className="flex gap-0.5" style={{ color: "var(--accent)" }}>
                    {"★".repeat(r.rating)}
                  </div>
                </div>
              </div>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{r.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
