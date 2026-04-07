import { useState, useEffect, createContext, useContext, useCallback } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { 
  TrendingUp, Zap, Users, Brain, ShieldCheck, Award, Wallet, Globe, 
  Shield, UserPlus, Briefcase, Star, Check, X, Menu, ChevronRight,
  Mail, Phone, MapPin, Loader2
} from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Configure axios
axios.defaults.withCredentials = true;

// Auth Context
const AuthContext = createContext(null);

function formatApiErrorDetail(detail) {
  if (detail == null) return "Something went wrong. Please try again.";
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail))
    return detail.map((e) => (e && typeof e.msg === "string" ? e.msg : JSON.stringify(e))).filter(Boolean).join(" ");
  if (detail && typeof detail.msg === "string") return detail.msg;
  return String(detail);
}

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = useCallback(async () => {
    try {
      const { data } = await axios.get(`${API}/auth/me`);
      setUser(data);
    } catch {
      setUser(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const login = async (email, password) => {
    const { data } = await axios.post(`${API}/auth/login`, { email, password });
    setUser(data);
    return data;
  };

  const register = async (email, password, name) => {
    const { data } = await axios.post(`${API}/auth/register`, { email, password, name });
    setUser(data);
    return data;
  };

  const logout = async () => {
    await axios.post(`${API}/auth/logout`);
    setUser(false);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => useContext(AuthContext);

// Modal Component
const Modal = ({ isOpen, onClose, children, title }) => {
  if (!isOpen) return null;
  
  return (
    <div className="modal-overlay" onClick={onClose} data-testid="modal-overlay">
      <div className="modal-content" onClick={(e) => e.stopPropagation()} data-testid="modal-content">
        <button className="modal-close" onClick={onClose} data-testid="modal-close-btn">
          <X size={24} />
        </button>
        {title && <h2 className="modal-title">{title}</h2>}
        {children}
      </div>
    </div>
  );
};

// Login Modal
const LoginModal = ({ isOpen, onClose, onSwitchToRegister }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      await login(email, password);
      onClose();
    } catch (err) {
      setError(formatApiErrorDetail(err.response?.data?.detail) || err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Welcome Back">
      <form onSubmit={handleSubmit} className="auth-form" data-testid="login-form">
        {error && <div className="error-message" data-testid="login-error">{error}</div>}
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            data-testid="login-email-input"
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            data-testid="login-password-input"
          />
        </div>
        <button type="submit" className="btn btn-primary w-full" disabled={isLoading} data-testid="login-submit-btn">
          {isLoading ? <Loader2 className="animate-spin" size={20} /> : "Sign In"}
        </button>
        <p className="auth-switch">
          Don't have an account?{" "}
          <button type="button" onClick={onSwitchToRegister} data-testid="switch-to-register">
            Sign Up
          </button>
        </p>
      </form>
    </Modal>
  );
};

// Register Modal
const RegisterModal = ({ isOpen, onClose, onSwitchToLogin }) => {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      await register(email, password, name);
      onClose();
    } catch (err) {
      setError(formatApiErrorDetail(err.response?.data?.detail) || err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Join HOC Capital">
      <form onSubmit={handleSubmit} className="auth-form" data-testid="register-form">
        {error && <div className="error-message" data-testid="register-error">{error}</div>}
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            required
            data-testid="register-name-input"
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            data-testid="register-email-input"
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a password"
            required
            minLength={6}
            data-testid="register-password-input"
          />
        </div>
        <button type="submit" className="btn btn-primary w-full" disabled={isLoading} data-testid="register-submit-btn">
          {isLoading ? <Loader2 className="animate-spin" size={20} /> : "Create Account"}
        </button>
        <p className="auth-switch">
          Already have an account?{" "}
          <button type="button" onClick={onSwitchToLogin} data-testid="switch-to-login">
            Sign In
          </button>
        </p>
      </form>
    </Modal>
  );
};

// Payment Modal
const PaymentModal = ({ isOpen, onClose, tier }) => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const tiers = {
    founder: { name: "Founder", price: "$5K", features: ["Access to all deal flow", "Monthly insights reports", "Quarterly events", "Portfolio reviews", "Community forum access"] },
    elite: { name: "Elite", price: "$10K", features: ["Everything in Founder", "Priority deal access", "Bi-weekly masterclasses", "Monthly 1-on-1 reviews", "VIP networking events", "Co-investment opportunities"] },
    platinum: { name: "Platinum", price: "$25K", features: ["Everything in Elite", "Direct access to founders", "Custom portfolio strategy", "Weekly 1-on-1 calls", "Board-level visibility", "Pre-IPO deal priority"] }
  };

  const tierData = tiers[tier];

  const handlePayment = async () => {
    setIsLoading(true);
    setError("");
    try {
      const { data } = await axios.post(`${API}/payments/checkout`, {
        tier,
        origin_url: window.location.origin
      });
      window.location.href = data.url;
    } catch (err) {
      setError(formatApiErrorDetail(err.response?.data?.detail) || err.message);
      setIsLoading(false);
    }
  };

  if (!tierData) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`${tierData.name} Membership`}>
      <div className="payment-modal" data-testid="payment-modal">
        {error && <div className="error-message" data-testid="payment-error">{error}</div>}
        <div className="payment-price">{tierData.price}<span>/year</span></div>
        <ul className="payment-features">
          {tierData.features.map((feature, i) => (
            <li key={i}><Check size={16} className="feature-check" /> {feature}</li>
          ))}
        </ul>
        <p className="payment-user">Paying as: <strong>{user?.email}</strong></p>
        <button 
          className="btn btn-primary w-full" 
          onClick={handlePayment} 
          disabled={isLoading}
          data-testid="proceed-to-payment-btn"
        >
          {isLoading ? <Loader2 className="animate-spin" size={20} /> : "Proceed to Payment"}
        </button>
        <p className="payment-note">Secure payment powered by Stripe</p>
      </div>
    </Modal>
  );
};

// Contact Modal
const ContactModal = ({ isOpen, onClose }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      await axios.post(`${API}/contact`, { name, email, phone, message });
      setSuccess(true);
      setTimeout(() => {
        onClose();
        setSuccess(false);
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      }, 2000);
    } catch (err) {
      setError(formatApiErrorDetail(err.response?.data?.detail) || err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Schedule a Call">
      {success ? (
        <div className="success-message" data-testid="contact-success">
          <Check size={48} className="success-icon" />
          <p>Thank you! We'll be in touch soon.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="auth-form" data-testid="contact-form">
          {error && <div className="error-message" data-testid="contact-error">{error}</div>}
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
              data-testid="contact-name-input"
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              required
              data-testid="contact-email-input"
            />
          </div>
          <div className="form-group">
            <label>Phone (Optional)</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Your phone number"
              data-testid="contact-phone-input"
            />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your investment goals..."
              required
              rows={4}
              data-testid="contact-message-input"
            />
          </div>
          <button type="submit" className="btn btn-primary w-full" disabled={isLoading} data-testid="contact-submit-btn">
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : "Send Message"}
          </button>
        </form>
      )}
    </Modal>
  );
};

// Navigation
const Navigation = ({ onLoginClick, onRegisterClick }) => {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <nav className="navbar" data-testid="navbar">
      <div className="nav-container">
        <a href="/" className="nav-logo" data-testid="nav-logo">
          <span className="logo-icon">HOC</span>
          <span className="logo-text">Capital Club</span>
        </a>
        
        <div className={`nav-links ${mobileMenuOpen ? "open" : ""}`}>
          <button onClick={() => scrollTo("about")} data-testid="nav-about">About</button>
          <button onClick={() => scrollTo("benefits")} data-testid="nav-benefits">Benefits</button>
          <button onClick={() => scrollTo("criteria")} data-testid="nav-criteria">Criteria</button>
          <button onClick={() => scrollTo("testimonials")} data-testid="nav-testimonials">Testimonials</button>
          <button onClick={() => scrollTo("pricing")} data-testid="nav-pricing">Pricing</button>
        </div>

        <div className="nav-auth">
          {user ? (
            <>
              <span className="user-greeting" data-testid="user-greeting">Welcome, {user.name}</span>
              {user.membership_tier && (
                <span className="membership-badge" data-testid="membership-badge">{user.membership_tier}</span>
              )}
              <button className="btn btn-secondary btn-sm" onClick={logout} data-testid="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <button className="btn btn-ghost" onClick={onLoginClick} data-testid="nav-login-btn">
                Sign In
              </button>
              <button className="btn btn-primary btn-sm" onClick={onRegisterClick} data-testid="nav-register-btn">
                Join Now
              </button>
            </>
          )}
        </div>

        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} data-testid="mobile-menu-btn">
          <Menu size={24} />
        </button>
      </div>
    </nav>
  );
};

// Hero Section
const HeroSection = ({ onStartClick, onDemoClick }) => (
  <section className="hero" data-testid="hero-section">
    <div className="hero-decoration"></div>
    <div className="hero-content">
      <div className="hero-badge animate-fade-in">
        <TrendingUp size={16} /> Trusted by 500+ High-Net-Worth Individuals
      </div>
      <h1 className="animate-slide-up">Grow Your Wealth With Elite Investors</h1>
      <p className="animate-slide-up delay-1">
        Access exclusive deals, expert insights, and a network of sophisticated investors. 
        Join the community that's grown $50M+ in assets.
      </p>
      <div className="hero-buttons animate-slide-up delay-2">
        <button className="btn btn-primary" onClick={onStartClick} data-testid="hero-start-btn">
          Start Your Journey <ChevronRight size={20} />
        </button>
        <button className="btn btn-secondary" onClick={onDemoClick} data-testid="hero-demo-btn">
          Schedule Call
        </button>
      </div>
      <div className="hero-stats animate-fade-in delay-3">
        <div className="hero-stat">
          <strong>500+</strong>
          <span>Active Members</span>
        </div>
        <div className="hero-stat">
          <strong>18%</strong>
          <span>Avg. Annual Returns</span>
        </div>
        <div className="hero-stat">
          <strong>$50M+</strong>
          <span>Assets Managed</span>
        </div>
      </div>
    </div>
  </section>
);

// Features Section
const FeaturesSection = () => {
  const features = [
    { icon: Zap, title: "Expert-Vetted Deals", desc: "Pre-screened investment opportunities with transparent due diligence from industry veterans." },
    { icon: Users, title: "Elite Network", desc: "Monthly exclusive events and direct access to founders, CEOs, and investment professionals." },
    { icon: Brain, title: "Investment Education", desc: "Weekly market analysis, masterclasses, and personalized guidance from portfolio managers." },
    { icon: ShieldCheck, title: "Risk Management", desc: "Institutional-grade due diligence and portfolio diversification strategies." },
    { icon: TrendingUp, title: "Performance Tracking", desc: "Real-time portfolio dashboards and quarterly performance reports." },
    { icon: Award, title: "Proven Track Record", desc: "15+ years managing investments with 98% member retention and 12x average capital growth." }
  ];

  return (
    <section id="about" className="section" data-testid="about-section">
      <div className="container">
        <h2 className="section-title">Why Join HOC Capital?</h2>
        <p className="section-subtitle">
          We're not just an investment club. We're a curated community of high-performing 
          individuals committed to building generational wealth.
        </p>
        <div className="features-grid">
          {features.map((feature, i) => (
            <div key={i} className="feature-card animate-on-scroll" style={{ animationDelay: `${i * 0.1}s` }} data-testid={`feature-card-${i}`}>
              <div className="feature-icon">
                <feature.icon size={24} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Stats Section
const StatsSection = () => {
  const stats = [
    { number: "500+", label: "Active Members" },
    { number: "$50M", label: "Assets Under Management" },
    { number: "18%", label: "Avg. Annual Returns" },
    { number: "500+", label: "Successful Deals" }
  ];

  return (
    <section id="benefits" className="section stats-section" data-testid="stats-section">
      <div className="container">
        <h2 className="section-title">By The Numbers</h2>
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <div key={i} className="stat-item animate-on-scroll" data-testid={`stat-item-${i}`}>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Criteria Section
const CriteriaSection = () => {
  const criteria = [
    { icon: Wallet, title: "Minimum Net Worth", subtitle: "$2 Million USD", desc: "Verified liquid and investment assets" },
    { icon: Globe, title: "Second Citizenship", subtitle: "Dual Passport Holder", desc: "Valid citizenship in multiple countries" },
    { icon: Shield, title: "Background Verification", subtitle: "Due Diligence Check", desc: "Clean legal and financial background" },
    { icon: UserPlus, title: "Referral System", subtitle: "Member Endorsement", desc: "Recommended by existing member" },
    { icon: Briefcase, title: "Professional Standing", subtitle: "Business Leadership", desc: "Proven track record in business or investments" },
    { icon: TrendingUp, title: "Active Investing", subtitle: "Portfolio Activity", desc: "Demonstrated active investment strategy" }
  ];

  return (
    <section id="criteria" className="section" data-testid="criteria-section">
      <div className="container">
        <h2 className="section-title">Membership Criteria</h2>
        <p className="section-subtitle">
          We maintain rigorous standards to ensure our community remains exceptional. 
          Here's what we look for in members.
        </p>
        <div className="criteria-grid">
          {criteria.map((item, i) => (
            <div key={i} className="criteria-card animate-on-scroll" data-testid={`criteria-card-${i}`}>
              <div className="criteria-icon">
                <item.icon size={28} />
              </div>
              <h3>{item.title}</h3>
              <p className="criteria-subtitle">{item.subtitle}</p>
              <p className="criteria-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonials Section
const TestimonialsSection = () => {
  const testimonials = [
    { quote: "HOC gave me access to deals I could never find alone. The network alone is worth 10x the membership.", author: "Michael Chen", title: "Tech Entrepreneur • 3 years member" },
    { quote: "The due diligence process here is rigorous. I trust the investments because of the expertise behind each deal.", author: "Sarah Johnson", title: "Real Estate Investor • 5 years member" },
    { quote: "I've grown my portfolio by 3x in 4 years. The combination of expert guidance and peer learning is unmatched.", author: "David Kumar", title: "Finance Professional • 4 years member" }
  ];

  return (
    <section id="testimonials" className="section" data-testid="testimonials-section">
      <div className="container">
        <h2 className="section-title">What Members Say</h2>
        <p className="section-subtitle">
          Hear from sophisticated investors who've transformed their portfolios with HOC.
        </p>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card animate-on-scroll" data-testid={`testimonial-card-${i}`}>
              <div className="stars">
                {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="var(--accent)" />)}
              </div>
              <p className="quote">"{t.quote}"</p>
              <div className="author">
                <p className="author-name">{t.author}</p>
                <p className="author-title">{t.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Pricing Section
const PricingSection = ({ onSelectTier, onLoginRequired }) => {
  const { user } = useAuth();
  
  const tiers = [
    { 
      id: "founder", 
      name: "Founder", 
      price: "$5K", 
      popular: false,
      features: ["Access to all deal flow", "Monthly insights reports", "Quarterly events", "Portfolio reviews", "Community forum access"] 
    },
    { 
      id: "elite", 
      name: "Elite", 
      price: "$10K", 
      popular: true,
      features: ["Everything in Founder", "Priority deal access", "Bi-weekly masterclasses", "Monthly 1-on-1 reviews", "VIP networking events", "Co-investment opportunities"] 
    },
    { 
      id: "platinum", 
      name: "Platinum", 
      price: "$25K", 
      popular: false,
      features: ["Everything in Elite", "Direct access to founders", "Custom portfolio strategy", "Weekly 1-on-1 calls", "Board-level visibility", "Pre-IPO deal priority"] 
    }
  ];

  const handleSelect = (tierId) => {
    if (!user) {
      onLoginRequired();
    } else {
      onSelectTier(tierId);
    }
  };

  return (
    <section id="pricing" className="section" data-testid="pricing-section">
      <div className="container">
        <h2 className="section-title">Membership Tiers</h2>
        <p className="section-subtitle">
          Choose the membership that aligns with your investment goals.
        </p>
        <div className="pricing-grid">
          {tiers.map((tier, i) => (
            <div key={i} className={`pricing-card ${tier.popular ? "featured" : ""} animate-on-scroll`} data-testid={`pricing-card-${tier.id}`}>
              {tier.popular && <div className="pricing-badge">Most Popular</div>}
              <h3 className="pricing-name">{tier.name}</h3>
              <div className="pricing-price">{tier.price}</div>
              <div className="pricing-period">/year</div>
              <ul className="pricing-features">
                {tier.features.map((f, j) => <li key={j}><Check size={16} /> {f}</li>)}
              </ul>
              <button 
                className={`btn ${tier.popular ? "btn-primary" : "btn-secondary"} w-full`}
                onClick={() => handleSelect(tier.id)}
                data-testid={`select-tier-${tier.id}-btn`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CTASection = ({ onJoinClick, onScheduleClick }) => (
  <section className="section" data-testid="cta-section">
    <div className="container">
      <div className="cta-box">
        <h2>Ready to Transform Your Wealth?</h2>
        <p>
          Join 500+ high-net-worth individuals building generational wealth 
          through expert-vetted investments.
        </p>
        <div className="cta-buttons">
          <button className="btn btn-primary" onClick={onJoinClick} data-testid="cta-join-btn">
            Become a Member
          </button>
          <button className="btn btn-secondary" onClick={onScheduleClick} data-testid="cta-schedule-btn">
            Schedule Call
          </button>
        </div>
        <p className="cta-note">
          Limited founding member spots available • Accredited investors only
        </p>
      </div>
    </div>
  </section>
);

// Footer
const Footer = () => (
  <footer className="footer" data-testid="footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="nav-logo">
            <span className="logo-icon">HOC</span>
            <span className="logo-text">Capital Club</span>
          </div>
          <p>Building generational wealth through elite investment opportunities.</p>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="#about">About</a>
          <a href="#criteria">Criteria</a>
          <a href="#pricing">Pricing</a>
        </div>
        <div className="footer-links">
          <h4>Legal</h4>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#disclaimer">Disclaimer</a>
        </div>
        <div className="footer-contact">
          <h4>Contact</h4>
          <p><Mail size={16} /> info@hoccapital.com</p>
          <p><Phone size={16} /> +2347042092539</p>
          <p><MapPin size={16} /> Lagos, NG</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 HOC Capital Club. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

// Payment Success Page
const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const { checkAuth } = useAuth();
  const navigate = useNavigate();
  const [status, setStatus] = useState("checking");
  const [attempts, setAttempts] = useState(0);
  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    if (!sessionId) {
      setStatus("error");
      return;
    }

    const pollStatus = async () => {
      try {
        const { data } = await axios.get(`${API}/payments/status/${sessionId}`);
        if (data.payment_status === "paid") {
          setStatus("success");
          await checkAuth();
        } else if (data.status === "expired") {
          setStatus("expired");
        } else if (attempts < 5) {
          setAttempts((prev) => prev + 1);
          setTimeout(pollStatus, 2000);
        } else {
          setStatus("pending");
        }
      } catch {
        setStatus("error");
      }
    };

    pollStatus();
  }, [sessionId, attempts, checkAuth]);

  return (
    <div className="payment-result" data-testid="payment-success-page">
      <div className="payment-result-card">
        {status === "checking" && (
          <>
            <Loader2 className="animate-spin result-icon" size={64} />
            <h2>Processing Payment...</h2>
            <p>Please wait while we confirm your payment.</p>
          </>
        )}
        {status === "success" && (
          <>
            <Check className="result-icon success" size={64} />
            <h2>Welcome to HOC Capital!</h2>
            <p>Your membership has been activated. Thank you for joining!</p>
            <button className="btn btn-primary" onClick={() => navigate("/")} data-testid="go-home-btn">
              Go to Homepage
            </button>
          </>
        )}
        {status === "expired" && (
          <>
            <X className="result-icon error" size={64} />
            <h2>Session Expired</h2>
            <p>Your payment session has expired. Please try again.</p>
            <button className="btn btn-primary" onClick={() => navigate("/#pricing")} data-testid="try-again-btn">
              Try Again
            </button>
          </>
        )}
        {status === "pending" && (
          <>
            <Loader2 className="result-icon pending" size={64} />
            <h2>Payment Pending</h2>
            <p>Your payment is being processed. Please check your email for confirmation.</p>
            <button className="btn btn-primary" onClick={() => navigate("/")} data-testid="go-home-btn">
              Go to Homepage
            </button>
          </>
        )}
        {status === "error" && (
          <>
            <X className="result-icon error" size={64} />
            <h2>Something Went Wrong</h2>
            <p>We couldn't verify your payment. Please contact support.</p>
            <button className="btn btn-primary" onClick={() => navigate("/")} data-testid="go-home-btn">
              Go to Homepage
            </button>
          </>
        )}
      </div>
    </div>
  );
};

// Main Home Page
const Home = () => {
  const { user } = useAuth();
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [selectedTier, setSelectedTier] = useState(null);

  const handleSelectTier = (tier) => {
    setSelectedTier(tier);
    setShowPayment(true);
  };

  const handleStartJourney = () => {
    if (user) {
      document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
    } else {
      setShowRegister(true);
    }
  };

  // Animation on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".animate-on-scroll").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-wrapper" data-testid="home-page">
      <div className="animated-bg"></div>
      <div className="bg-glow"></div>
      
      <Navigation 
        onLoginClick={() => setShowLogin(true)} 
        onRegisterClick={() => setShowRegister(true)} 
      />
      
      <HeroSection 
        onStartClick={handleStartJourney}
        onDemoClick={() => setShowContact(true)}
      />
      
      <FeaturesSection />
      <StatsSection />
      <CriteriaSection />
      <TestimonialsSection />
      
      <PricingSection 
        onSelectTier={handleSelectTier}
        onLoginRequired={() => setShowRegister(true)}
      />
      
      <CTASection 
        onJoinClick={handleStartJourney}
        onScheduleClick={() => setShowContact(true)}
      />
      
      <Footer />

      <LoginModal 
        isOpen={showLogin} 
        onClose={() => setShowLogin(false)}
        onSwitchToRegister={() => { setShowLogin(false); setShowRegister(true); }}
      />
      
      <RegisterModal 
        isOpen={showRegister} 
        onClose={() => setShowRegister(false)}
        onSwitchToLogin={() => { setShowRegister(false); setShowLogin(true); }}
      />
      
      <ContactModal 
        isOpen={showContact} 
        onClose={() => setShowContact(false)} 
      />
      
      <PaymentModal 
        isOpen={showPayment} 
        onClose={() => setShowPayment(false)}
        tier={selectedTier}
      />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
