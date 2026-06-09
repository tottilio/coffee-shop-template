import { menuItems } from "@/data/business";

export default function FeaturedMenu() {
  return (
    <section id="menu" className="py-24 bg-stone-50">
      <div className="max-w-6xl mx-auto px-6">
        <span className="uppercase tracking-[0.3em] text-gray-500">
          Featured Menu
        </span>

        <h2 className="text-5xl font-bold mt-4 mb-12">
          Customer Favorites
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {menuItems.map((item) => (
            <div
              key={item.name}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition"
            >
              <h3 className="text-2xl font-semibold">
                {item.name}
              </h3>

              <p className="text-gray-600 mt-3">
                {item.description}
              </p>

              <p className="text-xl font-bold mt-6">
                {item.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}