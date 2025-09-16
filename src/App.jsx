import React from "react";
import { Link } from "react-scroll";

function App() {
  return (
    <div className="font-sans">
      {/* Topbar Promo */}
      <div className="bg-red-500 text-white text-center py-2 text-sm">
        Special Offer: Free Shipping on all orders above $100
      </div>

      {/* Navbar */}
      <header className="bg-white shadow sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">FASHIONHUB</h1>

          <nav className="flex gap-6 text-gray-700 font-medium">
            <Link to="home" smooth={true} duration={500} className="cursor-pointer hover:text-red-500">
              Home
            </Link>
            <Link to="men" smooth={true} duration={500} className="cursor-pointer hover:text-red-500">
              Men
            </Link>
            <Link to="women" smooth={true} duration={500} className="cursor-pointer hover:text-red-500">
              Women
            </Link>
            <Link to="page" smooth={true} duration={500} className="cursor-pointer hover:text-red-500">
              Page
            </Link>
            <Link to="shop" smooth={true} duration={500} className="cursor-pointer hover:text-red-500">
              Shop
            </Link>
            <Link to="sale" smooth={true} duration={500} className="cursor-pointer hover:text-red-500">
              Sale
            </Link>
          </nav>

          <div className="flex gap-4 text-xl">
            <button>🔍</button>
            <button>🛒</button>
            <button>👤</button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="w-full h-screen bg-cover bg-center flex items-center justify-center text-center"
        style={{ backgroundImage: "url('https://i.ibb.co/QP6H0n3/fashion-bg.jpg')" }}
      >
        <div className="bg-black bg-opacity-40 p-10 rounded-lg">
          <h2 className="text-5xl font-extrabold text-white">SUMMER SALE</h2>
          <p className="text-white mt-2 text-lg">Up to 50% off on selected items</p>
          <button className="mt-4 bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition">
            SHOP NOW
          </button>
        </div>
      </section>

      {/* Men Section */}
      <section id="men" className="h-screen flex flex-col items-center justify-center bg-gray-100">
        <h2 className="text-3xl font-bold mb-4">Men’s Collection</h2>
        <p className="text-gray-600">Explore the latest fashion for men</p>
      </section>

      {/* Women Section */}
      <section id="women" className="h-screen flex flex-col items-center justify-center bg-pink-100">
        <h2 className="text-3xl font-bold mb-4">Women’s Collection</h2>
        <p className="text-gray-600">Trendy styles for women</p>
      </section>

      {/* Page Section */}
      <section id="page" className="h-screen flex flex-col items-center justify-center bg-blue-100">
        <h2 className="text-3xl font-bold mb-4">Fashion Blog</h2>
        <p className="text-gray-600">Read the latest articles on fashion</p>
      </section>

      {/* Shop Section */}
      <section id="shop" className="h-screen flex flex-col items-center justify-center bg-green-100">
        <h2 className="text-3xl font-bold mb-4">Shop Now</h2>
        <p className="text-gray-600">Browse and shop your favorite items</p>
      </section>

      {/* Sale Section */}
      <section id="sale" className="h-screen flex flex-col items-center justify-center bg-yellow-100">
        <h2 className="text-3xl font-bold mb-4">Big Sale</h2>
        <p className="text-gray-600">Don’t miss out on our discounts!</p>
      </section>
    </div>
  );
}

export default App;
