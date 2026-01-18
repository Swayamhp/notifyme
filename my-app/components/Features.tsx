import FeatureCard from "./FeatureCard";

export default function Features() {
  return (
    <section className="bg-primary text-white grid grid-cols-1 md:grid-cols-3 gap-6 px-8 py-16">
      <FeatureCard
        title="Change Detection"
        text="Detect text, price, or layout changes precisely."
      />
      <FeatureCard
        title="Smart Alerts"
        text="Get notified only when meaningful changes happen."
      />
      <FeatureCard
        title="History & Proof"
        text="View screenshots and historical differences."
      />
    </section>
  );
}
