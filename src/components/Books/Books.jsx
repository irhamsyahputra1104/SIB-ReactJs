import React, { useState } from "react";
import booksData from "../../utils/databooks";

const Books = () => {
  const [books, setBooks] = useState(booksData);
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    img: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewBook({ ...newBook, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newBook.title || !newBook.author || !newBook.img) {
      alert("Semua field wajib diisi!");
      return;
    }
    setBooks([...books, newBook]);
    setNewBook({ title: "", author: "", img: "" });
  };

  return (
    <section className="px-6 py-12 flex flex-col items-center" id="popular">
      <h2 className="text-3xl font-bold mb-8 text-center">📚 Popular Now</h2>

      {/* Daftar Buku */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-12">
        {books.map((book, idx) => (
          <div
            key={idx}
            className="bg-white shadow-lg rounded-xl p-4 flex flex-col items-center transform transition duration-300 hover:scale-105 hover:shadow-2xl opacity-0 animate-fadeIn"
            style={{ animationDelay: `${idx * 0.1}s`, animationFillMode: "forwards" }}
          >
            <img
              src={book.img}
              alt={book.title}
              className="h-40 object-cover mb-3 rounded-md"
            />
            <h3 className="font-semibold text-sm text-center">{book.title}</h3>
            <p className="text-xs text-gray-600 mb-3">by {book.author}</p>
            <div className="flex flex-col space-y-2 w-full">
              <button className="w-full bg-blue-500 text-white py-1 rounded hover:bg-blue-600 transition">
                See Detail
              </button>
              <button className="w-full bg-gray-200 text-gray-700 py-1 rounded hover:bg-gray-300 transition">
                Borrow Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Form Book*/}
      <h3 className="text-xl font-semibold mb-4 text-center">➕ Tambah Buku Baru</h3>
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-lg max-w-md w-full text-center transform transition hover:shadow-2xl"
      >
        <div className="mb-3">
            <label className="block text-left mb-1">Title</label>
          <input
            type="text"
            name="title"
            value={newBook.title}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-blue-400"
            placeholder="Masukkan judul buku"
          />
        </div>

        <div className="mb-3">
          <label className="block text-left mb-1">Author</label>
          <input
            type="text"
            name="author"
            value={newBook.author}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-blue-400"
            placeholder="Masukkan nama penulis"
          />
        </div>

        <div className="mb-4">
          <label className="block text-left mb-1">Image URL</label>
          <input
            type="text"
            name="img"
            value={newBook.img}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-blue-400"
            placeholder="Masukkan URL gambar"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
        >
          Tambah Buku
        </button>
      </form>

      {/* Animasi Fade In */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease forwards;
        }
      `}</style>
    </section>
  );
};

export default Books;
