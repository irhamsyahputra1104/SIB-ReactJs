import React from 'react';

export default function Contact() {
  return (
    <div id='contact' className="container mx-auto py-20 px-6">
      <h2 className="text-3xl font-bold text-center mb-10">Contact Us</h2>
      <form className="max-w-lg mx-auto bg-white p-8 shadow-md rounded-lg space-y-6">
        <div>
          <label className="block text-left mb-2 font-medium">Nama</label>
          <input type="text" className="w-full border rounded-lg px-4 py-2 focus:outline-blue-600" placeholder="Masukkan nama Anda" />
        </div>
        <div>
          <label className="block text-left mb-2 font-medium">Email</label>
          <input type="email" className="w-full border rounded-lg px-4 py-2 focus:outline-blue-600" placeholder="Masukkan email Anda" />
        </div>
        <div>
          <label className="block text-left mb-2 font-medium">Pesan</label>
          <textarea className="w-full border rounded-lg px-4 py-2 focus:outline-blue-600" rows="4" placeholder="Tulis pesan Anda..."></textarea>
        </div>
        <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">Kirim</button>
      </form>
    </div>
  );
}

