export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="h-[420px] rounded-3xl bg-[url('/images/coffee3.png')] bg-cover bg-center" />

        <div>
          <span className="uppercase tracking-[0.3em] text-gray-500">
            About Us
          </span>

          <h2 className="text-5xl font-bold mt-4">
            A local coffee stop near the beach.
          </h2>

          <p className="text-gray-600 text-lg mt-6 leading-relaxed">
            Al Cappuccino Coffee House brings together fresh coffee, breakfast,
            bagels, sandwiches and smoothies for locals and visitors in Newport
            Beach.
          </p>

          <p className="text-gray-600 text-lg mt-4 leading-relaxed">
            Whether you are grabbing a quick iced coffee, starting your morning
            with a bagel sandwich, or stopping by after the beach, we make it
            easy to enjoy something fresh.
          </p>
        </div>
      </div>
    </section>
  );
}