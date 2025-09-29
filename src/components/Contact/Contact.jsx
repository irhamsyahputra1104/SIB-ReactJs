import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl w-full bg-white shadow-lg rounded-2xl p-8">

        {/* Left Section - Information Contact */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800">Contact Us</h2>
          <p className="text-gray-600">
            Please contact us through the following information or use the form on the right.
          </p>

          <div className="space-y-4 text-gray-700">
            <p><span className="font-semibold">📍 Address:</span> Jl. Merdeka No.123, Jakarta</p>
            <p><span className="font-semibold">📞 Phone:</span> +62 812 3456 7890</p>
            <p><span className="font-semibold">📧 Email:</span> irham@example.com</p>
            <p><span className="font-semibold">🕒 Operating Hours:</span> Senin - Jumat (09:00 - 15:00)</p>
          </div>
        </div>

        {/* Right Section - Form */}
        <div>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Nama</label>
              <input
                type="text"
                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring focus:ring-blue-400 focus:outline-none"
                placeholder="Masukkan nama"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring focus:ring-blue-400 focus:outline-none"
                placeholder="Masukkan email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Pesan</label>
              <textarea
                rows="4"
                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring focus:ring-blue-400 focus:outline-none"
                placeholder="Tulis pesan anda"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
            >
              Kirim Pesan
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
