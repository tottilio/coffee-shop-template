import { business } from "@/data/business";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-bold">
          {business.name}
        </h3>

        <p className="text-gray-400 mt-2">
          Coffee, Bagels, Sandwiches, Smoothies & More
        </p>

        <p className="text-gray-500 mt-8">
          © 2026 All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}