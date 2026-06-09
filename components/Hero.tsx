import { business } from "@/data/business";

export default function Hero() {
    return (
        <section
            className="min-h-[90vh] bg-cover bg-center relative"
            style={{
                backgroundImage: "url('/images/coffeee.png')",
            }}
        >
            <div className="absolute inset-0 bg-black/50" />

            <div className="relative z-10 max-w-6xl mx-auto px-6 min-h-[90vh] flex items-center">
                <div className="text-white">
                    <span className="uppercase tracking-[0.3em]">
                        Newport Beach, California
                    </span>

                    <h1 className="text-6xl md:text-7xl font-bold mt-6">
                        Fresh Coffee &
                        <br />
                        Breakfast by the Beach
                    </h1>

                    <p className="text-2xl mt-4 text-gray-200 max-w-2xl">
                        Start your day with handcrafted coffee,
                        fresh bagels and sandwiches in Newport Beach.
                    </p>

                    <p className="mt-8 text-stone-300">
                        Al Cappuccino Coffee House
                    </p>

                    <div className="flex gap-4 mt-8">
                        <a
                            href={business.orderUrl}
                            className="bg-white text-black px-6 py-3 rounded-lg font-medium"
                        >
                            Instagram
                        </a>

                        <a
                            href="#menu"
                            className="border border-white px-6 py-3 rounded-lg"
                        >
                            View Menu
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}