import { business } from "@/data/business";

export default function Location() {
    return (
        <section id="location" className="py-24 bg-white">
            <div className="max-w-6xl mx-auto px-6">
                <span className="uppercase tracking-[0.3em] text-gray-500">
                    Visit Us
                </span>

                <h2 className="text-5xl font-bold mt-4 mb-12">
                    Find us in Newport Beach
                </h2>

                <div className="rounded-3xl overflow-hidden shadow-lg">
                    <iframe
                        src="https://maps.google.com/maps?q=Newport%20Beach&t=&z=13&ie=UTF8&iwloc=&output=embed"
                        width="100%"
                        height="450"
                        loading="lazy"
                    />
                </div>
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                    <div className="p-6 rounded-2xl bg-stone-50">
                        <h3 className="font-bold text-xl">Address</h3>
                        <p className="text-gray-600 mt-2">{business.address}</p>
                    </div>

                    <div className="p-6 rounded-2xl bg-stone-50">
                        <h3 className="font-bold text-xl">Hours</h3>
                        <p className="text-gray-600 mt-2">{business.hours}</p>
                    </div>

                    <div className="p-6 rounded-2xl bg-stone-50">
                        <h3 className="font-bold text-xl">Social media</h3>
                        <a href={business.orderUrl} className="text-black underline mt-2 block">
                            Instagram
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}