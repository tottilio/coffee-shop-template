// components/Stats.tsx
export default function Stats() {
  return (
    <section className="bg-white py-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
        <div>
          <h3 className="text-3xl font-bold">4.6★</h3>
          <p className="text-gray-500">Google Rating</p>
        </div>

        <div>
          <h3 className="text-3xl font-bold">126+</h3>
          <p className="text-gray-500">Customer Reviews</p>
        </div>

        <div>
          <h3 className="text-3xl font-bold">Fresh</h3>
          <p className="text-gray-500">Coffee & Breakfast</p>
        </div>

        <div>
          <h3 className="text-3xl font-bold">Newport</h3>
          <p className="text-gray-500">Beach, CA</p>
        </div>
      </div>
    </section>
  );
}