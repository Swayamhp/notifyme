export default function Hero() {
  return (
    <section className="text-center leading-relaxed text-white px-6 py-20 bg-gradient-to-b from-secondary to-primary h-[90vh]">
      <h2 className="text-5xl font-bold mb-4">
        Monitor the web.<br />Automatically.
      </h2>

      <p className="max-w-xl mx-auto opacity-90 mb-8">
        Track website changes, prices, and updates without refreshing pages all day.
      </p>

      <div className="flex justify-center gap-4">
        <button className="bg-accent px-6 py-3 rounded-lg hover:-translate-y-0.5 transition">
          Get Started
        </button>
        <button className="border border-accent text-accent px-6 py-3 rounded-lg hover:bg-accent/10 transition">
          Live Demo
        </button>
      </div>
    </section>
  );
}
