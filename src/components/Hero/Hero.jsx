import React from "react";

const Hero = () => {
    return (
        <section
            id="home"
            className="relative h-[90vh] bg-[url('/images/lb.jpg')] bg-cover bg-center flex items-center justify-center"
        >
            <div className="bg-black/50 w-full h-full absolute"></div>
            <div className="relative text-center text-white max-w-xl px-6">
                <h1 className="text-3xl md:text-5xl font-bold">Online Book Library</h1>
                <p className="mt-4 text-sm md:text-base">
                    Temukan berbagai koleksi buku favoritmu dengan mudah. Baca, pinjam, dan nikmati pengalaman membaca kapan saja, di mana saja.
                </p>
                <button className="mt-6 px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">
                    Get More
                </button>
            </div>
        </section>
    );
};

export default Hero;
