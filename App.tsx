import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  Menu, 
  X, 
  Star, 
  ArrowRight, 
  Truck, 
  Palette, 
  Clock, 
  ShieldCheck,
  Camera,
  MessageSquare,
  Send,
  Mail,
  Phone,
  MapPin,
  Trash2,
  ChevronRight
} from 'lucide-react';
import { PRODUCTS, TESTIMONIALS, type Product } from './src/data';
import { cn } from './src/lib/utils';

// --- Components ---

const Navbar = ({ 
  cartCount, 
  wishlistCount, 
  onCartClick, 
  onSearch,
  activeSection,
  setActiveSection
}: { 
  cartCount: number; 
  wishlistCount: number; 
  onCartClick: () => void;
  onSearch: (q: string) => void;
  activeSection: string;
  setActiveSection: (s: string) => void;
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = ['Home', 'Products', 'New Collection', 'About Us', 'Testimonials', 'Contact'];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 flex items-center justify-between",
      isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
    )}>
      <div className="flex items-center gap-8">
        <h1 className="text-2xl font-serif font-bold text-brand-gold tracking-tight select-none cursor-pointer" onClick={() => setActiveSection('Home')}>
          Hijab_Yu
        </h1>
        <div className="hidden lg:flex items-center gap-6">
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => {
                setActiveSection(item);
                const element = document.getElementById(item.toLowerCase().replace(' ', '-'));
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={cn(
                "text-sm font-medium transition-colors hover:text-brand-gold relative",
                activeSection === item ? "text-brand-gold after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-0.5 after:bg-brand-gold" : "text-gray-600"
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center bg-gray-100 rounded-full px-3 py-1.5 gap-2 border border-transparent focus-within:border-brand-gold transition-all">
          <Search size={16} className="text-gray-400" />
          <input 
            type="text" 
            placeholder="Search Hijab..." 
            className="bg-transparent border-none outline-none text-sm w-40"
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
        <button className="relative p-2 hover:bg-brand-blue rounded-full transition-colors">
          <Heart size={20} className="text-gray-600" />
          {wishlistCount > 0 && (
            <span className="absolute top-0 right-0 bg-brand-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              {wishlistCount}
            </span>
          )}
        </button>
        <button 
          onClick={onCartClick}
          className="relative p-2 hover:bg-brand-blue rounded-full transition-colors"
        >
          <ShoppingBag size={20} className="text-gray-600" />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 bg-brand-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              {cartCount}
            </span>
          )}
        </button>
        <button 
          className="lg:hidden p-2 text-gray-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl border-t p-6 lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {menuItems.map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    setActiveSection(item);
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-left py-2 font-medium text-gray-600 border-b border-gray-100 last:border-none"
                >
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const ProductCard = ({ 
  product, 
  onAddToCart, 
  onToggleWishlist,
  isWishlisted
}: { 
  product: Product; 
  onAddToCart: (p: Product) => void;
  onToggleWishlist: (p: Product) => void;
  isWishlisted: boolean;
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden product-card-shadow hover:product-card-shadow-hover transition-all group"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {product.isNew && (
          <div className="absolute top-4 left-4 bg-brand-gold text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            New
          </div>
        )}
        <button 
          onClick={() => onToggleWishlist(product)}
          className={cn(
            "absolute top-4 right-4 p-2 rounded-full backdrop-blur-sm transition-all",
            isWishlisted ? "bg-red-50 text-red-500" : "bg-white/50 text-gray-800 hover:bg-white"
          )}
        >
          <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={12} className={cn(i < product.rating ? "text-brand-gold fill-brand-gold" : "text-gray-300")} />
          ))}
        </div>
        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">{product.category}</p>
        <h3 className="font-serif text-lg text-gray-800 mb-4 group-hover:text-brand-gold transition-colors">{product.name}</h3>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
          <button 
            onClick={() => onAddToCart(product)}
            className="bg-brand-blue hover:bg-brand-gold hover:text-white text-gray-800 p-3 rounded-xl transition-all duration-300"
          >
            <ShoppingBag size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [cart, setCart] = useState<{product: Product, quantity: number}[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState('Home');
  const [checkoutStatus, setCheckoutStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  const categories = ['All', 'Pashmina', 'Square Hijab', 'Instant Hijab', 'Premium Collection'];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const toggleWishlist = (product: Product) => {
    setWishlist(prev => prev.includes(product.id) ? prev.filter(id => id !== product.id) : [...prev, product.id]);
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handleCheckout = () => {
    setCheckoutStatus('processing');
    setTimeout(() => {
      setCheckoutStatus('success');
      setTimeout(() => {
        setCart([]);
        setCheckoutStatus('idle');
        setIsCartOpen(false);
      }, 2000);
    }, 1500);
  };

  return (
    <div className="min-h-screen">
      <Navbar 
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)}
        wishlistCount={wishlist.length}
        onCartClick={() => setIsCartOpen(true)}
        onSearch={setSearchQuery}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Hero Section */}
      <section id="home" className="relative h-[90vh] flex items-center bg-brand-blue-dark/20 pt-20">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-gold font-bold uppercase tracking-[0.3em] text-sm mb-4 block">Elegance in Modesty</span>
            <h2 className="text-5xl md:text-7xl font-serif leading-tight mb-6 text-gray-900 italic">
              Look Stylish <br />
              <span className="font-sans not-italic text-brand-gold italic">and Modest</span> <br />
              with Hijab_Yu
            </h2>
            <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
              Experience the perfect blend of luxury materials and modern designs. Crafted for the contemporary woman who values comfort and elegance.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => {
                  const el = document.getElementById('products');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-brand-gold text-white px-10 py-4 rounded-full font-bold hover:bg-gray-900 transition-all flex items-center gap-2 group"
              >
                Shop Now <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </button>
              <button className="border-2 border-brand-gold text-brand-gold px-10 py-4 rounded-full font-bold hover:bg-brand-gold hover:text-white transition-all">
                View Collection
              </button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative hidden lg:block"
          >
            <div className="aspect-[4/5] rounded-[4rem] overflow-hidden border-[12px] border-white shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1574701148212-8518049c7b2c?auto=format&fit=crop&q=80&w=800" 
                alt="Hijab Yu Model" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-xl border border-brand-blue max-w-[200px]">
              <div className="flex -space-x-4 mb-4">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-10 h-10 rounded-full border-2 border-white" alt="customer" />
                ))}
              </div>
              <p className="text-xs font-semibold text-gray-500">Trusted by over 10,000+ Happy Customers</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Promo Banner */}
      <div className="bg-brand-gold-pale py-6 overflow-hidden">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap gap-12 items-center"
        >
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-4 text-brand-gold font-bold tracking-widest uppercase text-sm">
              <ShieldCheck /> Flash Sale: Up to 30% Off on New Collection • Free Delivery for Orders over $50 • High Quality Materials 
            </div>
          ))}
        </motion.div>
      </div>

      {/* Categories / Products */}
      <section id="products" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">Our Curated Collection</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Discover our wide range of hijabs, from casual daily wear to elegant premium pieces for special occasions.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-8 py-3 rounded-full text-sm font-bold transition-all",
                  activeCategory === cat 
                    ? "bg-brand-gold text-white shadow-lg shadow-brand-gold/30" 
                    : "bg-brand-blue text-gray-600 hover:bg-brand-blue-dark"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart}
                  onToggleWishlist={toggleWishlist}
                  isWishlisted={wishlist.includes(product.id)}
                />
              ))}
            </AnimatePresence>
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-400 italic">No products found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-brand-blue/30 overflow-hidden">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { icon: <Palette className="text-brand-gold" size={32} />, title: "Many Color Choices", desc: "Over 50+ beautiful shades to match your style." },
            { icon: <ShieldCheck className="text-brand-gold" size={32} />, title: "Premium Quality", desc: "Using the finest silk and breathable cotton materials." },
            { icon: <Truck className="text-brand-gold" size={32} />, title: "Fast Delivery", desc: "Quick delivery within 2-3 business days worldwide." },
            { icon: <Clock className="text-brand-gold" size={32} />, title: "24/7 Support", desc: "Our friendly team is always here to assist you." },
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-8 bg-white rounded-3xl shadow-sm hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 bg-brand-gold-pale rounded-2xl flex items-center justify-center mx-auto mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-serif mb-3 italic">{feature.title}</h3>
              <p className="text-gray-500 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <span className="text-brand-gold font-bold tracking-widest uppercase text-xs">Testimonials</span>
              <h2 className="text-4xl font-serif mt-2 italic">What our beautiful <span className="text-brand-gold">Muslima community</span> says about us.</h2>
            </div>
            <div className="flex items-center gap-2 text-brand-gold font-bold">
              <span className="text-5xl">4.9/5</span>
              <div className="text-xs">
                <div className="flex">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-gray-500">Global Rating</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div 
                key={t.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-[2rem] bg-brand-blue/20 border border-brand-blue relative"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <h4 className="font-bold text-gray-800">{t.name}</h4>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => <Star key={i} size={10} className={cn(i < t.rating ? "text-brand-gold fill-brand-gold" : "text-gray-300")} />)}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic leading-relaxed">"{t.comment}"</p>
                <div className="absolute top-8 right-8 opacity-10">
                  <ShoppingBag size={64} className="text-brand-gold" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-1">
              <h1 className="text-3xl font-serif font-bold text-brand-gold mb-6 italic">Hijab_Yu</h1>
              <p className="text-gray-400 mb-8 max-w-xs">Elevating modest fashion with a touch of elegance and premium comfort. Join our global community today.</p>
              <div className="flex gap-4">
                <a href="#" className="p-3 bg-gray-800 rounded-full hover:bg-brand-gold transition-colors"><Camera size={20} /></a>
                <a href="#" className="p-3 bg-gray-800 rounded-full hover:bg-brand-gold transition-colors"><MessageSquare size={20} /></a>
                <a href="#" className="p-3 bg-gray-800 rounded-full hover:bg-brand-gold transition-colors"><Send size={20} /></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-serif text-xl mb-6 italic">Quick Links</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#home" className="hover:text-brand-gold transition-colors">Home</a></li>
                <li><a href="#products" className="hover:text-brand-gold transition-colors">Products</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">New Collection</a></li>
                <li><a href="#testimonials" className="hover:text-brand-gold transition-colors">Testimonials</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-xl mb-6 italic">Customer Care</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-brand-gold transition-colors">Shipping Policy</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Return & Exchange</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Track Order</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">FAQs</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-xl mb-6 italic">Contact Info</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-center gap-3"><MapPin size={18} className="text-brand-gold" /> 123 Fashion St, Modest City, MC 4567</li>
                <li className="flex items-center gap-3"><Phone size={18} className="text-brand-gold" /> +1 (234) 567-8910</li>
                <li className="flex items-center gap-3"><Mail size={18} className="text-brand-gold" /> hello@hijabyu.com</li>
              </ul>
              <div className="mt-8 bg-gray-800 rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-2">Subscribe to our newsletter</p>
                <div className="flex gap-2">
                  <input type="text" placeholder="Email" className="bg-transparent border-none text-sm w-full outline-none" />
                  <button className="text-brand-gold hover:text-white transition-colors"><ArrowRight size={20} /></button>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
            <p>&copy; 2026 Hijab_Yu Official. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b flex items-center justify-between">
                <h3 className="text-2xl font-serif italic">Your Bag ({cart.reduce((s, i) => s + i.quantity, 0)})</h3>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-gray-400">
                    <ShoppingBag size={80} className="mb-4 opacity-20" />
                    <p className="italic">Your bag is empty.</p>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="mt-4 text-brand-gold font-bold hover:underline"
                    >
                      Continue Shopping
                    </button>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.product.id} className="flex gap-4 group">
                      <div className="w-24 h-32 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-serif italic text-lg">{item.product.name}</h4>
                          <button 
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-gray-400 hover:text-red-500"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                        <p className="text-xs text-gray-400 mb-4 uppercase">{item.product.category}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border rounded-lg bg-gray-50">
                            <button onClick={() => updateQuantity(item.product.id, -1)} className="p-2 hover:text-brand-gold"><X size={12} /></button>
                            <span className="w-8 text-center font-bold text-sm">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.product.id, 1)} className="p-2 hover:text-brand-gold"><ArrowRight size={12} className="rotate-[-90deg]" /></button>
                          </div>
                          <span className="font-bold text-gray-900">${(item.product.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t bg-gray-50">
                  <div className="flex justify-between mb-2 text-gray-500">
                    <span>Subtotal</span>
                    <span className="font-bold">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between mb-6 text-gray-900 text-lg font-bold">
                    <span>Total</span>
                    <span className="text-2xl">${cartTotal.toFixed(2)}</span>
                  </div>
                  
                  {checkoutStatus === 'success' ? (
                    <div className="bg-green-100 text-green-700 p-4 rounded-2xl flex items-center justify-center gap-2 font-bold animate-bounce">
                      <ShieldCheck /> Order Placed Successfully!
                    </div>
                  ) : (
                    <button 
                      onClick={handleCheckout}
                      disabled={checkoutStatus === 'processing'}
                      className={cn(
                        "w-full py-4 rounded-full font-bold flex items-center justify-center gap-2 transition-all shadow-xl shadow-brand-gold/20",
                        checkoutStatus === 'processing' ? "bg-gray-400 text-white cursor-not-allowed" : "bg-brand-gold text-white hover:bg-gray-900"
                      )}
                    >
                      {checkoutStatus === 'processing' ? "Processing..." : <>Checkout Now <ChevronRight size={20} /></>}
                    </button>
                  )}
                  <p className="text-center text-[10px] text-gray-400 mt-4 uppercase tracking-[0.2em]">Secure Checkout Guaranteed</p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
