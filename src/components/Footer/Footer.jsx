import React from "react";
import { FaInstagram, FaTiktok, FaTwitter } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-blue-500 text-white py-6 mt-12">
            <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
                <div>
                    <h4 className="font-bold mb-2">Popular Authors</h4>
                    <p>Stephen King</p>
                    <p>Freida McFadden</p>
                    <p>Sarah J. Maas</p>
                </div>
                <div>
                    <h4 className="font-bold mb-2">New Authors</h4>
                    <p>Victoria Evans</p>
                    <p>Jemimah Wei</p>
                    <p>Mary Robinette</p>
                </div>
                <div>
                    <h4 className="font-bold mb-2">New Books</h4>
                    <p>Seporsi Mie Ayam Sebelum Mati</p>
                    <p>Tanpa Ayah, Tanpa Arah</p>
                    <p>This is How You Heal</p>
                </div>
                <div>
                    <h4 className="font-bold mb-2">Follow Us</h4>
                    <div className="flex space-x-4">
                        <a href="#" className="hover:text-gray-200 transition-colors">
                            <FaInstagram className="text-2xl" />
                        </a>
                        <a href="#" className="hover:text-gray-200 transition-colors">
                            <FaTiktok className="text-2xl" />
                        </a>
                        <a href="#" className="hover:text-gray-200 transition-colors">
                            <FaTwitter className="text-2xl" />
                        </a>
                    </div>
                    <div className="mt-2 text-xs text-gray-200">
                        Ikuti kami di media sosial
                    </div>
                </div>
            </div>
            <p className="text-center mt-6 text-md">© 2025 Irham Syahputra. All rights reserved</p>
        </footer>
    );
};

export default Footer;