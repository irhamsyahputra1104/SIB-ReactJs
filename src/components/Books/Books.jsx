import React from "react";

const books = [
    {
        title: "Sejarah Dunia yang Disembunyikan",
        author: "Jonathan Black",
        img: "/images/book1.jpg"
    },
    {
        title: "Emotional Intelligence",
        author: "Daniel Goleman",
        img: "/images/book2.jpg"
    },
    {
        title: "The Psychology of Money",
        author: "Morgan Housel",
        img: "/images/book3.png"
    },
    {
        title: "Sebuah Seni untuk Bersikap Bodo Amat",
        author: "Mark Manson",
        img: "/images/book4.jpeg"
    },
    {
        title: "Atomic Habits",
        author: "James Clear",
        img: "/images/book5.jpg"
    },
];

const Books = () => {
    return (
        <section className="px-6 py-12" id="popular">
            <h2 className="text-2xl font-bold mb-6">Popular Now</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                {books.map((book, idx) => (
                    <div key={idx} className="bg-white shadow rounded-md p-3 flex flex-col items-center">
                        <img src={book.img} alt={book.title} className="h-40 object-cover mb-3" />
                        <h3 className="font-semibold text-sm text-center">{book.title}</h3>
                        <p className="text-xs text-gray-600 mb-3">by {book.author}</p>
                        <div className="flex flex-col space-y-2 w-full">
                            <button className="w-full bg-blue-500 text-white py-1 rounded hover:bg-blue-600">
                                See Detail
                            </button>
                            <button className="w-full bg-gray-200 text-gray-700 py-1 rounded hover:bg-gray-300">
                                Borrow Now
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Books;
