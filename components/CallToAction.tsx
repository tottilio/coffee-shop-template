import { business } from "@/data/business";

export default function CallToAction() {
  return (
    <section className="py-24 bg-black text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <span className="uppercase tracking-[0.3em] text-stone-400">
          Visit Today
        </span>

        <h2 className="text-5xl font-bold mt-4">
          Ready for your next coffee?
        </h2>

        <p className="text-stone-300 mt-6 text-xl">
          Fresh coffee, breakfast sandwiches and beach vibes waiting for you.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-4 mt-10">
          <a
            href={business.instagram}
            target="_blank"
            className="bg-white text-black px-8 py-4 rounded-xl font-semibold"
          >
            Instagram
          </a>

          <a
            href={business.mapsUrl}
            target="_blank"
            className="border border-white px-8 py-4 rounded-xl"
          >
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}