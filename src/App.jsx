import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, ChevronLeft, ChevronRight } from 'lucide-react';

// Mock Data Configuration
const BANNER_SLIDES = [
  {
    id: 1,
    title: "Future Vision Pro",
    subtitle: "空间计算，由此开启。",
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=2070&auto=format&fit=crop",
    textColor: "text-white"
  },
  {
    id: 2,
    title: "Titanium 15",
    subtitle: "钛金属，轻而强悍。",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=2070&auto=format&fit=crop",
    textColor: "text-black"
  },
  {
    id: 3,
    title: "Sonic Max",
    subtitle: "沉浸声场，静享此刻。",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop",
    textColor: "text-black"
  }
];

const PRODUCTS = [
  {
    id: 101,
    name: "UltraWatch Series 9",
    category: "智能穿戴",
    price: "¥2,999",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=800&auto=format&fit=crop",
    tag: "新品"
  },
  {
    id: 102,
    name: "AirPods Max 2",
    category: "音频",
    price: "¥3,999",
    image: "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?q=80&w=800&auto=format&fit=crop", // 换了个更稳的耳机图
    tag: "热销"
  },
  {
    id: 103,
    name: "MacBook Air M3",
    category: "笔记本",
    price: "¥8,999",
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=800&auto=format&fit=crop", // 🔴 已修复：换了张 MacBook 图
  },
  {
    id: 104,
    name: "Phone 15 Pro",
    category: "手机",
    price: "¥7,999",
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 105,
    name: "HomePod Mini",
    category: "家居",
    price: "¥749",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 106,
    name: "Magic Keyboard",
    category: "配件",
    price: "¥1,299",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b91add1?q=80&w=800&auto=format&fit=crop", // 🔴 尝试保留，如果还不行就用下面的备用
  },
  {
    id: 107,
    name: "GaN Charger 65W",
    category: "配件",
    price: "¥129",
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 108,
    name: "Pad Air 5",
    category: "平板",
    price: "¥4,399",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop", // 复用图片
    tag: "教育优惠"
  }
];

// Navbar Component
// Implements sticky positioning and backdrop blur for modern UI feel
const Navbar = () => (
  <nav className="bg-black/90 backdrop-blur-md text-gray-300 sticky top-0 z-50 w-full transition-all duration-300">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between text-xs sm:text-sm font-medium">
      {/* Mobile Trigger */}
      <div className="sm:hidden">
        <Menu size={20} className="cursor-pointer hover:text-white" />
      </div>

      <div className="text-white font-bold text-lg tracking-tighter cursor-pointer">
        Mixun Store.
      </div>

      {/* Desktop Navigation Links */}
      <div className="hidden sm:flex space-x-8">
        {['商店', 'Mac', 'iPad', 'iPhone', 'Watch', 'AirPods', '家居', '配件'].map((item) => (
          <a key={item} href="#" className="hover:text-white transition-colors duration-200">
            {item}
          </a>
        ))}
      </div>

      <div className="flex items-center space-x-4 sm:space-x-6">
        <Search size={18} className="cursor-pointer hover:text-white" />
        <ShoppingBag size={18} className="cursor-pointer hover:text-white" />
      </div>
    </div>
  </nav>
);

// Hero Carousel Component
const HeroCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-play logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === BANNER_SLIDES.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrentIndex((prev) => (prev === BANNER_SLIDES.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentIndex((prev) => (prev === 0 ? BANNER_SLIDES.length - 1 : prev - 1));

  return (
    <div className="relative h-[500px] md:h-[600px] w-full overflow-hidden bg-gray-100 group">
      {BANNER_SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img 
            src={slide.image} 
            alt={slide.title} 
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 flex flex-col items-center justify-end pb-20 text-center ${slide.textColor}`}>
            <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight drop-shadow-lg">{slide.title}</h2>
            <p className="text-xl md:text-2xl font-light mb-6 drop-shadow-md">{slide.subtitle}</p>
            <div className="flex gap-4">
              <button className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition text-sm font-medium">
                进一步了解
              </button>
              <button className="border border-current bg-transparent px-6 py-2 rounded-full hover:bg-white hover:text-black transition text-sm font-medium backdrop-blur-sm">
                购买
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Controls */}
      <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-2 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
        <ChevronLeft className="text-white" />
      </button>
      <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-2 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
        <ChevronRight className="text-white" />
      </button>
      
      {/* Indicators */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
        {BANNER_SLIDES.map((_, idx) => (
          <div 
            key={idx} 
            onClick={() => setCurrentIndex(idx)}
            className={`w-2 h-2 rounded-full cursor-pointer transition-all ${idx === currentIndex ? 'bg-white w-4' : 'bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  );
};

// Product Card Component
// Uses native lazy loading for performance optimization
const ProductCard = ({ product }) => (
  <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 ease-out border border-gray-100 flex flex-col">
    {product.tag && (
      <div className="absolute top-3 left-3 bg-orange-500 text-white text-[10px] px-2 py-1 rounded-full uppercase font-bold tracking-wider z-10">
        {product.tag}
      </div>
    )}
    
    <div className="h-64 w-full overflow-hidden bg-gray-50 p-8 flex items-center justify-center">
      <img 
        src={product.image} 
        alt={product.name} 
        loading="lazy"
        className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
      />
    </div>

    <div className="p-6 flex flex-col flex-grow text-center">
      <p className="text-orange-600 text-xs font-semibold mb-2">{product.tag || "现货"}</p>
      <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">{product.name}</h3>
      <p className="text-gray-500 text-sm mb-4">{product.category}</p>
      
      <div className="mt-auto pt-4 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
         <span className="text-gray-900 font-medium">{product.price}</span>
         <button className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-xs hover:bg-blue-700 transition">
           购买
         </button>
      </div>
      
      <div className="absolute bottom-6 left-0 right-0 text-center group-hover:opacity-0 transition-opacity duration-300">
         <span className="text-gray-900 font-medium">{product.price}</span>
      </div>
    </div>
  </div>
);

// Main Application Layout
export default function App() {
  return (
    <div className="min-h-screen bg-[#fbfbfd] font-sans">
      <Navbar />
      <HeroCarousel />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">最新产品</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">探索最前沿的科技美学，为您精心打造的每一处细节。</p>
        </div>

        {/* Responsive Grid System: 1 column on mobile, 4 columns on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        <div className="mt-20 text-center">
          <a href="#" className="text-blue-600 hover:underline text-lg inline-flex items-center gap-1">
            浏览所有配件 <ChevronRight size={16}/>
          </a>
        </div>
      </main>

      <footer className="bg-gray-50 border-t border-gray-200 py-12 text-xs text-gray-500">
         <div className="max-w-7xl mx-auto px-4 text-center">
           <p>&copy; 2024 Mixun Store. All rights reserved.</p>
         </div>
      </footer>
    </div>
  );
}