export default function Gallery() {
  const images = [
    "/images/coffee1.png",
    "/images/coffee0.png",
    "/images/coffee4.png",
  ];

  return (
    <section className="py-24 bg-stone-100">
      <div className="max-w-6xl mx-auto px-6">
        <span className="uppercase tracking-[0.3em] text-gray-500">
          Gallery
        </span>

        <h2 className="text-5xl font-bold mt-4 mb-12">
          Fresh coffee, beach vibes & breakfast
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="h-[350px] rounded-3xl overflow-hidden"
            >
              <img
                src={image}
                alt="Coffee Shop"
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}