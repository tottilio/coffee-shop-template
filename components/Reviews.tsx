export default function Reviews() {
  const reviews = [
    {
      name: "Sarah M.",
      review:
        "Amazing coffee and one of the best breakfast sandwiches I've had in Newport Beach.",
    },
    {
      name: "David R.",
      review:
        "Perfect location near the beach. Friendly staff and great iced coffee.",
    },
    {
      name: "Jessica T.",
      review:
        "Fresh bagels, great smoothies and a cozy atmosphere. Highly recommend.",
    },
  ];

  return (
    <section
      id="reviews"
      className="py-24 bg-stone-900 text-white"
    >
      <div className="max-w-6xl mx-auto px-6">
        <span className="uppercase tracking-[0.3em] text-stone-400">
          Reviews
        </span>

        <h2 className="text-5xl font-bold mt-4 mb-12">
          Loved by locals and visitors
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-stone-800 p-8 rounded-2xl"
            >
              <p className="text-yellow-400 text-xl mb-4">
                ★★★★★
              </p>

              <p className="text-stone-300">
                "{review.review}"
              </p>

              <p className="mt-6 font-semibold">
                {review.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}