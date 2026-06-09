import { business } from "@/data/business";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="font-bold text-xl">
          {business.name}
        </h1>

        <div className="hidden md:flex items-center gap-8">
          <a href="#menu" className="leading-none">Menu</a>
          <a href="#about" className="leading-none">About</a>
          <a href="#reviews" className="leading-none">Reviews</a>
          <a href="#location" className="leading-none">Location</a>

          <a
            href={business.instagram}
            target="_blank"
            className="bg-black text-white px-5 py-3 rounded-full leading-none"
          >
            Instagram
          </a>
        </div>
      </div>
    </nav>
  );
}