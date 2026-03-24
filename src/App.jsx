import React, { useState } from 'react';
import { ArrowRight, UtensilsCrossed, Clock, MapPin, Phone, ShoppingBag, X, Trash2 } from 'lucide-react';

const MENU_ITEMS = [
  {
    id: 1,
    name: "Zanzanit Misal Pav",
    desc: "Spicy sprouted moth bean curry topped with crunchy farsan, served with soft pav and lemon.",
    price: 150,
    image: "/misal_pav.png",
    badge: "Chef's Special"
  },
  {
    id: 2,
    name: "Mumbai Vada Pav",
    desc: "The classic street food: spicy golden potato dumpling served in a soft bun with dry garlic chutney.",
    price: 40,
    image: "/vada_pav.png",
    badge: "Bestseller"
  },
  {
    id: 3,
    name: "Authentic Puran Poli",
    desc: "Traditional sweet flatbread stuffed with a rich filling of chana dal and jaggery, served with pure ghee.",
    price: 120,
    image: "/puran_poli.png",
    badge: "Sweet"
  }
];

const BRANCHES = [
  {
    id: 'mumbai',
    city: 'Mumbai',
    address: '45 Marine Drive, Nariman Point, Mumbai, Maharashtra 400021, India',
    phone: '+91 98765 43210',
    hours: 'Mon-Sun: 11:30 AM - 11:00 PM',
  },
  {
    id: 'pune',
    city: 'Pune',
    address: 'A-12, Koregaon Park, Main Road, Pune, Maharashtra 411001, India',
    phone: '+91 87654 32109',
    hours: 'Mon-Sun: 11:00 AM - 10:30 PM',
  },
  {
    id: 'nagpur',
    city: 'Nagpur',
    address: 'Plot 55, West High Court Road, Dharampeth, Nagpur, Maharashtra 440010, India',
    phone: '+91 76543 21098',
    hours: 'Mon-Sun: 12:00 PM - 11:00 PM',
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [isCheckout, setIsCheckout] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeLocation, setActiveLocation] = useState(BRANCHES[0]);

  // Coupon State
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");

  const addToCart = (item) => {
    setCart((prevCart) => {
      const existing = prevCart.find(i => i.id === item.id);
      if (existing) {
        return prevCart.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQ = item.quantity + delta;
        return newQ > 0 ? { ...item, quantity: newQ } : item;
      }
      return item;
    }));
  };

  // Financial Calculations
  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const gstAmount = cartTotal * 0.18;
  const subtotalWithGst = cartTotal + gstAmount;

  let discountAmount = 0;
  if (appliedCoupon) {
    discountAmount = subtotalWithGst * (appliedCoupon.percent / 100);
  }

  const finalTotal = subtotalWithGst - discountAmount;
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  const handleApplyCoupon = () => {
    setCouponError("");
    const code = couponInput.trim().toLowerCase();
    
    if (code === "first50") {
      setAppliedCoupon({ code: "First50", percent: 50 });
    } else if (code === "first10") {
      setAppliedCoupon({ code: "First10", percent: 10 });
    } else if (code === "luckywinner") {
      const randomValue = Math.floor(Math.random() * 50) + 1; // 1% to 50%
      setAppliedCoupon({ code: "Luckywinner", percent: randomValue });
    } else {
      setAppliedCoupon(null);
      setCouponError("Invalid promo code.");
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponError("");
  };

  const scrollTo = (id) => {
    if (isCheckout) setIsCheckout(false);
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  if (isCheckout) {
    return (
      <div className="checkout-page">
        <nav className="navbar container" style={{ position: 'relative', background: 'var(--color-bg)', padding: '1rem 0' }}>
          <div className="nav-brand" style={{ cursor: 'pointer' }} onClick={() => setIsCheckout(false)}>
            <UtensilsCrossed size={32} color="var(--color-primary)" />
            Assal <span>Chaav</span>
          </div>
          <button className="btn btn-outline" onClick={() => setIsCheckout(false)}>Back to Menu</button>
        </nav>

        <div className="container checkout-container">
          <div className="checkout-header">
            <h2>Checkout</h2>
            <p>Please review your order and complete your payment.</p>
          </div>
          
          <div className="checkout-grid">
            <div className="checkout-form">
              <h3>Delivery Details</h3>
              <form onSubmit={(e) => { 
                e.preventDefault(); 
                alert(`Order placed successfully! Paid ₹${Math.round(finalTotal).toLocaleString()}. Thank you for dining with Assal Chaav.`); 
                setCart([]); 
                removeCoupon();
                setIsCheckout(false); 
              }}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" required placeholder="User" />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" required placeholder="+91 98765 43210" />
                </div>
                <div className="form-group">
                  <label>Delivery Address</label>
                  <textarea required placeholder="Marine Drive, Mumbai, Maharashtra" rows="3"></textarea>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Card Number</label>
                    <input type="text" required placeholder="XXXX-XXXX-XXXX-XXXX" />
                  </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <input type="text" required placeholder="123" />
                  </div>
                </div>
                <button className="btn btn-primary" type="submit" style={{ width: '100%', marginTop: '1rem', fontSize: '1.2rem' }}>
                  Pay ₹{Math.round(finalTotal).toLocaleString()}
                </button>
              </form>
            </div>

            <div className="checkout-summary">
              <h3>Order Summary</h3>
              {cart.length === 0 ? (
                <p>Your cart is empty.</p>
              ) : (
                <div className="summary-items">
                  {cart.map(item => (
                    <div className="summary-item" key={item.id}>
                      <div className="summary-item-info">
                        <h4>{item.name}</h4>
                        <p>Qty: {item.quantity}</p>
                      </div>
                      <div className="summary-item-price">
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </div>
                    </div>
                  ))}
                  
                  <div className="summary-calculations" style={{ marginTop: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem', fontSize: '1.05rem' }}>
                      <span>Subtotal</span>
                      <span>₹{cartTotal.toLocaleString()}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', color: '#666' }}>
                      <span>GST (18%)</span>
                      <span>+ ₹{Math.round(gstAmount).toLocaleString()}</span>
                    </div>
                    
                    {/* Coupon Section */}
                    <div className="coupon-section" style={{ borderTop: '1px solid #eee', borderBottom: '1px solid #eee', padding: '1.5rem 0', margin: '1rem 0' }}>
                       <span style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.95rem' }}>Promo Code</span>
                       <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <input 
                            type="text" 
                            placeholder="Enter Code (e.g. First50)" 
                            value={couponInput} 
                            onChange={(e) => setCouponInput(e.target.value)}
                            style={{ flex: 1, padding: '0.8rem', borderRadius: '8px', border: '1px solid #ddd', fontFamily: 'var(--font-sans)', outline: 'none' }}
                            disabled={!!appliedCoupon}
                          />
                          {!appliedCoupon ? (
                            <button type="button" className="btn btn-outline" onClick={handleApplyCoupon} style={{ padding: '0.8rem 1.5rem', borderRadius: '8px' }}>Apply</button>
                          ) : (
                            <button type="button" className="btn btn-outline" onClick={removeCoupon} style={{ padding: '0.8rem 1.5rem', borderRadius: '8px', color: 'red', borderColor: 'red' }}>Remove</button>
                          )}
                       </div>
                       {couponError && <p style={{ color: '#E60000', fontSize: '0.85rem', marginTop: '0.5rem', fontWeight: 600 }}>{couponError}</p>}
                       {appliedCoupon && <p style={{ color: '#00A651', fontSize: '0.9rem', marginTop: '0.5rem', fontWeight: 800 }}>Success! '{appliedCoupon.code}' applied. {appliedCoupon.percent}% off!</p>}
                    </div>

                    {appliedCoupon && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: '#00A651', fontWeight: 800, fontSize: '1.1rem' }}>
                        <span>Discount ({appliedCoupon.percent}%)</span>
                        <span>- ₹{Math.round(discountAmount).toLocaleString()}</span>
                      </div>
                    )}

                    <div className="summary-total" style={{ fontSize: '1.8rem', color: 'var(--color-secondary)' }}>
                      <span>Total</span>
                      <span>₹{Math.round(finalTotal).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <nav className="navbar container">
        <div className="nav-brand">
          <UtensilsCrossed size={32} color="var(--color-primary)" />
          Assal <span>Chaav</span>
        </div>
        <div className="nav-links">
          <button type="button" onClick={() => scrollTo('menu')} style={{ background: 'none', color: 'inherit', fontSize: '1rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', transition: 'color 0.3s' }}>Menu</button>
          <button type="button" onClick={() => scrollTo('about')} style={{ background: 'none', color: 'inherit', fontSize: '1rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', transition: 'color 0.3s' }}>Our Story</button>
          <button type="button" onClick={() => scrollTo('locations')} style={{ background: 'none', color: 'inherit', fontSize: '1rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', transition: 'color 0.3s' }}>Locations</button>
          <button type="button" onClick={() => scrollTo('contact')} style={{ background: 'none', color: 'inherit', fontSize: '1rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', transition: 'color 0.3s' }}>Contact</button>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
            <ShoppingBag size={24} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
          <button className="btn btn-primary" onClick={() => scrollTo('contact')}>Book a Table</button>
        </div>
      </nav>

      <div className={`cart-overlay ${isCartOpen ? 'open' : ''}`} onClick={() => setIsCartOpen(false)}></div>
      <div className={`cart-sidebar ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="close-cart" onClick={() => setIsCartOpen(false)}><X size={24} /></button>
        </div>
        
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <ShoppingBag size={48} color="#ccc" />
              <p>Your cart is empty.</p>
              <button className="btn btn-primary" onClick={() => { setIsCartOpen(false); scrollTo('menu'); }}>Browse Menu</button>
            </div>
          ) : (
            cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <div className="cart-item-controls">
                    <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>
                </div>
                <div className="cart-item-right">
                  <span className="cart-item-price">₹{(item.price * item.quantity).toLocaleString()}</span>
                  <button className="remove-item" onClick={() => removeFromCart(item.id)}><Trash2 size={16} /></button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Subtotal</span>
              <span>₹{cartTotal.toLocaleString()}</span>
            </div>
            <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => { setIsCartOpen(false); setIsCheckout(true); }}>
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>

      <header className="hero container">
        <div className="hero-content">
          <span className="hero-subtitle">Authentic Maharashtrian</span>
          <h1>Taste the <span>Soul</span> of Maharashtra.</h1>
          <p>Experience the bold, vibrant spices and rich culinary heritage of Maharashtrian street food and traditional homestyle meals in a modern setting.</p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => scrollTo('menu')}>
              View Menu <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </button>
            <button className="btn btn-outline" onClick={() => scrollTo('locations')}>Visit Us</button>
          </div>
        </div>
        <div className="hero-image-container">
          <div className="hero-blob"></div>
          <img 
            src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=2070&auto=format&fit=crop" 
            alt="Authentic Indian Food" 
            className="hero-img"
          />
        </div>
      </header>

      <section className="about-section" id="about">
        <div className="container about-grid">
           <div className="about-content">
             <span className="section-subtitle">Our Story</span>
             <h2 className="section-title">A Journey of Flavors</h2>
             <p>Founded in the heart of Maharashtra, Assal Chaav celebrates the true, unadulterated taste ("Assal Chaav") of Marathi cuisine. From the sizzling streets of Mumbai to the traditional kitchens of Pune, we bring you recipes that have been perfected over generations.</p>
           </div>
           <div className="about-image">
             <img src="https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?q=80&w=800&auto=format&fit=crop" alt="Spices and Herbs" className="interior-img" />
           </div>
        </div>
      </section>

      <section className="featured" id="menu">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Our Specialties</span>
            <h2 className="section-title">Maharashtrian Classics</h2>
          </div>
          
          <div className="menu-grid">
            {MENU_ITEMS.map(item => (
              <div className="menu-card" key={item.id}>
                {item.badge && <span className="menu-badge">{item.badge}</span>}
                <img src={item.image} alt={item.name} className="menu-img" />
                <div className="menu-content">
                  <h3 className="menu-title">{item.name}</h3>
                  <p className="menu-desc">{item.desc}</p>
                  <div className="menu-footer">
                    <span className="menu-price">₹{item.price.toLocaleString()}</span>
                    <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }} onClick={() => addToCart(item)}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="locations">
        <div className="container" id="contact">
          <div className="section-header">
            <span className="section-subtitle">Visit Us</span>
            <h2 className="section-title">Our Branches</h2>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {BRANCHES.map(branch => (
              <button 
                key={branch.id}
                className={`btn ${activeLocation.id === branch.id ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setActiveLocation(branch)}
                style={{ padding: '0.6rem 2rem', fontSize: '0.95rem' }}
              >
                {branch.city} Branch
              </button>
            ))}
          </div>

          <div className="contact-grid">
             <div className="contact-info">
               <h3 style={{ textTransform: 'capitalize' }}>{activeLocation.city}, Maharashtra</h3>
               <p><MapPin size={20} className="icon-mr"/> {activeLocation.address}</p>
               <p><Phone size={20} className="icon-mr"/> {activeLocation.phone}</p>
               <p><Clock size={20} className="icon-mr"/> {activeLocation.hours}</p>
               <button className="btn btn-primary" style={{marginTop: '1.5rem'}} onClick={() => alert(`Opening maps for ${activeLocation.city} branch...`)}>Get Directions</button>
             </div>
             <div className="contact-form">
               <h3>Send us a message</h3>
               <form onSubmit={(e) => { e.preventDefault(); alert("Message sent!"); }}>
                 <input type="text" placeholder="Your Name" required />
                 <input type="email" placeholder="Your Email" required />
                 <textarea placeholder="Message" rows="4" required></textarea>
                 <button className="btn btn-primary" type="submit" style={{width: 'auto', alignSelf: 'flex-start'}}>Send Message</button>
               </form>
             </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-col">
              <h3 style={{fontFamily: 'var(--font-serif)', fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                <UtensilsCrossed size={28} color="var(--color-primary)" /> Assal Chaav.
              </h3>
              <p>Celebrating the true taste of Maharashtra with authentic, vibrant, and boldly spiced culinary traditions.</p>
            </div>
            <div className="footer-col">
              <h3>Visit Us</h3>
              <p><MapPin size={16} style={{marginRight: '8px', verticalAlign: 'middle'}}/> Nariman Point, Mumbai, MH</p>
              <p><Clock size={16} style={{marginRight: '8px', verticalAlign: 'middle'}}/> Mon-Sun: 11:30 AM - 11:00 PM</p>
              <p><Phone size={16} style={{marginRight: '8px', verticalAlign: 'middle'}}/> +91 98765 43210</p>
            </div>
            <div className="footer-col">
              <h3>Quick Links</h3>
              <div className="footer-links">
                <button type="button" onClick={() => scrollTo('locations')} style={{ background: 'none', color: 'inherit', textAlign: 'left', cursor: 'pointer', outline: 'none', border: 'none', transition: 'color 0.3s' }}>Reservations</button>
                <button type="button" onClick={() => scrollTo('contact')} style={{ background: 'none', color: 'inherit', textAlign: 'left', cursor: 'pointer', outline: 'none', border: 'none', transition: 'color 0.3s' }}>Private Events</button>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            &copy; {new Date().getFullYear()} Assal Chaav Maharashtra. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
