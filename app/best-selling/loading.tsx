import { Section } from "../components/Section";
import { CarCardSkeleton } from "../components/Skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen">
      <Section title="Best Selling" subtitle="Our most popular vehicles">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <CarCardSkeleton key={i} />
          ))}
        </div>
      </Section>
    </div>
  );
}
