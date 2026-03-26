import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  Award,
  ChevronDown,
  Clock,
  Facebook,
  Gem,
  Instagram,
  Layers,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Quote,
  Star,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useSubmitContactForm } from "./hooks/useQueries";

// Image paths
const LOGO =
  "/assets/generated/whole-square-infra-logo-transparent.dim_600x200.png";
const FOUNDER_IMG = "/assets/generated/rahul-kashyap-founder.dim_400x500.jpg";
const HERO_BG =
  "/assets/uploads/img-20260325-wa0033-019d25c5-5a90-74f9-af2f-b969a0eba51e-20.jpg";
const ABOUT_IMG =
  "/assets/uploads/img-20260325-wa0031-019d25c5-5783-7555-845b-199cee1a9eb9-17.jpg";

const PORTFOLIO_IMAGES = [
  {
    src: "/assets/uploads/img-20260325-wa0017-019d25c5-4b64-71ba-a4ff-1e483a3c901c-1.jpg",
    category: "Living Room",
    title: "Modern Living Space",
  },
  {
    src: "/assets/uploads/img-20260325-wa0011-019d25c5-4e95-70cc-b482-f1d1f3405865-2.jpg",
    category: "Dining",
    title: "Luxury Dining Room",
  },
  {
    src: "/assets/uploads/img-20260325-wa0022-019d25c5-4ec0-74ea-9019-f0a1ab23a191-3.jpg",
    category: "Living Room",
    title: "Marble TV Wall Design",
  },
  {
    src: "/assets/uploads/img-20260325-wa0018-019d25c5-4ff3-7324-b7db-527aa009cc99-4.jpg",
    category: "Kitchen",
    title: "Premium Kitchen Design",
  },
  {
    src: "/assets/uploads/img-20260325-wa0013-019d25c5-50fa-7632-92e4-fefb6970fd37-5.jpg",
    category: "Living Room",
    title: "Elegant Room Divider",
  },
  {
    src: "/assets/uploads/img-20260325-wa0028-019d25c5-50e8-701a-a683-12063726b777-6.jpg",
    category: "Living Room",
    title: "Contemporary Living",
  },
  {
    src: "/assets/uploads/img-20260325-wa0026-019d25c5-5106-7658-a3d0-2584b66bc444-7.jpg",
    category: "Living Room",
    title: "Cream Tones Living Room",
  },
  {
    src: "/assets/uploads/img-20260325-wa0012-019d25c5-5181-719e-8130-bf4323c1bf61-8.jpg",
    category: "Bedroom",
    title: "Marble Headboard Bedroom",
  },
  {
    src: "/assets/uploads/img-20260325-wa0025-019d25c5-51e7-71c4-acfe-3969fc0abb83-9.jpg",
    category: "Bedroom",
    title: "Grey Wardrobe Suite",
  },
  {
    src: "/assets/uploads/img-20260325-wa0014-019d25c5-52dd-75dd-941b-4200b3d0e2a4-10.jpg",
    category: "Bedroom",
    title: "Floral Wallpaper Bedroom",
  },
  {
    src: "/assets/uploads/img-20260325-wa0029-019d25c5-52fd-751f-8349-cc1e20c33ba4-11.jpg",
    category: "Bedroom",
    title: "Arch Wardrobe Tropical",
  },
  {
    src: "/assets/uploads/img-20260325-wa0027-019d25c5-5430-755c-9aff-937a7fbbc73b-13.jpg",
    category: "Bedroom",
    title: "Beige Arch Alcove",
  },
  {
    src: "/assets/uploads/img-20260325-wa0016-019d25c5-5463-749a-91e2-4fbbef7b454e-14.jpg",
    category: "Bedroom",
    title: "Geometric Wardrobe Design",
  },
  {
    src: "/assets/uploads/img-20260325-wa0019-019d25c5-55c2-7343-9160-e6c702933157-16.jpg",
    category: "Bedroom",
    title: "Purple Accent Bedroom",
  },
  {
    src: "/assets/uploads/img-20260325-wa0031-019d25c5-5783-7555-845b-199cee1a9eb9-17.jpg",
    category: "Living Room",
    title: "Elegant Cream Living Room",
  },
  {
    src: "/assets/uploads/img-20260325-wa0021-019d25c5-57ac-756b-b208-8defb50ce080-18.jpg",
    category: "Bedroom",
    title: "Tropical Arch Niche",
  },
  {
    src: "/assets/uploads/img-20260325-wa0033-019d25c5-5a90-74f9-af2f-b969a0eba51e-20.jpg",
    category: "Living Room",
    title: "Green Sofa Living Room",
  },
];

const SERVICES = [
  {
    id: "living-room",
    title: "Living Room Design",
    desc: "Transform your living space into an elegant retreat with curated furniture, lighting, and decor.",
    img: "/assets/uploads/img-20260325-wa0017-019d25c5-4b64-71ba-a4ff-1e483a3c901c-1.jpg",
    icon: Layers,
  },
  {
    id: "bedroom",
    title: "Bedroom Design",
    desc: "Create your perfect personal sanctuary with bespoke wardrobes, headboards, and ambient lighting.",
    img: "/assets/uploads/img-20260325-wa0012-019d25c5-5181-719e-8130-bf4323c1bf61-8.jpg",
    icon: Gem,
  },
  {
    id: "kitchen",
    title: "Kitchen Design",
    desc: "Modern, functional kitchens with premium finishes and smart storage solutions.",
    img: "/assets/uploads/img-20260325-wa0018-019d25c5-4ff3-7324-b7db-527aa009cc99-4.jpg",
    icon: Award,
  },
  {
    id: "dining",
    title: "Dining Room",
    desc: "Elegant dining spaces designed for memorable gatherings and fine dining experiences.",
    img: "/assets/uploads/img-20260325-wa0011-019d25c5-4e95-70cc-b482-f1d1f3405865-2.jpg",
    icon: Star,
  },
  {
    id: "complete",
    title: "2BHK / 3BHK Complete Interior",
    desc: "Full home transformations from concept to completion, on time and within budget.",
    img: "/assets/generated/2bhk-3bhk-interior.dim_800x600.jpg",
    icon: Clock,
  },
  {
    id: "commercial",
    title: "Commercial Spaces",
    desc: "Professional environments that inspire productivity, crafted for offices and retail spaces.",
    img: "/assets/uploads/img-20260325-wa0022-019d25c5-4ec0-74ea-9019-f0a1ab23a191-3.jpg",
    icon: Layers,
  },
];

const TESTIMONIALS = [
  {
    id: "t1",
    quote:
      "Whole Square Infra completely transformed our 3BHK apartment. Rahul and his team brought our vision to life with stunning marble finishes and warm lighting. Every corner of our home is now a masterpiece.",
    name: "Priya & Vikram Shah",
    project: "3BHK Home Interior – Prahlad Nagar",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "We were amazed by the professionalism and attention to detail. The kitchen design exceeded our expectations – the black countertops with gold accents look absolutely premium. Delivered on time too!",
    name: "Deepak Mehta",
    project: "Kitchen & Living Room – Satellite",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "From the first consultation to the final reveal, the experience was seamless. Our bedroom with the arched wardrobe and tropical mural is exactly what we dreamed of. Highly recommend!",
    name: "Kavya & Arjun Patel",
    project: "Master Bedroom Design – Bopal",
    rating: 5,
  },
];

const WHY_US = [
  {
    id: "experience",
    icon: Award,
    title: "10+ Years Experience",
    desc: "A decade of transforming homes and offices across Ahmedabad with consistent excellence.",
  },
  {
    id: "custom",
    icon: Gem,
    title: "Custom Designs",
    desc: "Every space is uniquely tailored to your taste, lifestyle, and budget requirements.",
  },
  {
    id: "quality",
    icon: Star,
    title: "Quality Materials",
    desc: "We source only premium materials and finishes to ensure lasting beauty and durability.",
  },
  {
    id: "delivery",
    icon: Clock,
    title: "On-Time Delivery",
    desc: "We respect your time. Every project is planned meticulously and delivered as promised.",
  },
];

const STATS = [
  { id: "projects", value: "150+", label: "Projects Completed" },
  { id: "years", value: "10+", label: "Years Experience" },
  { id: "clients", value: "500+", label: "Happy Clients" },
  { id: "experts", value: "50+", label: "Design Experts" },
];

const FOUNDER_STATS = [
  { id: "delivered", value: "150+", label: "Projects Delivered" },
  { id: "years", value: "10+", label: "Years Experience" },
];

function RevealDiv({
  className,
  children,
  variant = "up",
  style,
}: {
  className?: string;
  children: React.ReactNode;
  variant?: "up" | "left" | "right";
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const cls =
    variant === "left"
      ? "reveal-left"
      : variant === "right"
        ? "reveal-right"
        : "reveal";
  return (
    <div ref={ref} className={`${cls} ${className ?? ""}`} style={style}>
      {children}
    </div>
  );
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const submitMutation = useSubmitContactForm();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = useCallback((id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      await submitMutation.mutateAsync(form);
      toast.success("Thank you! We'll get back to you shortly.");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const filteredImages =
    activeFilter === "All"
      ? PORTFOLIO_IMAGES
      : PORTFOLIO_IMAGES.filter((img) => img.category === activeFilter);

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Services", id: "services" },
    { label: "Portfolio", id: "portfolio" },
    { label: "Why Us", id: "why-us" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <div className="min-h-screen bg-cream font-body">
      <Toaster />

      {/* ── NAVIGATION ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-sm shadow-luxury"
            : "bg-transparent"
        }`}
        data-ocid="nav.panel"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <button
              type="button"
              onClick={() => scrollTo("home")}
              className="flex-shrink-0"
              data-ocid="nav.link"
            >
              <img
                src={LOGO}
                alt="Whole Square Infra Logo"
                className="h-14 w-auto object-contain"
              />
            </button>

            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="font-body text-sm tracking-wider uppercase transition-colors duration-200 hover:text-taupe"
                  style={{ color: scrolled ? "#2A2724" : "white" }}
                  data-ocid={`nav.${link.id}.link`}
                >
                  {link.label}
                </button>
              ))}
              <Button
                onClick={() => scrollTo("contact")}
                className="bg-taupe hover:bg-taupe-dark text-white font-body text-sm tracking-wider uppercase px-6 py-2 rounded-none transition-all duration-200"
                data-ocid="nav.book_consultation.button"
              >
                Book Consultation
              </Button>
            </nav>

            <button
              type="button"
              className="lg:hidden p-2 rounded"
              style={{ color: scrolled ? "#2A2724" : "white" }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              data-ocid="nav.menu.toggle"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 shadow-luxury">
            <div className="px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="text-charcoal font-body text-sm tracking-wider uppercase text-left py-2 border-b border-gray-100 hover:text-taupe transition-colors"
                  data-ocid={`nav.mobile.${link.id}.link`}
                >
                  {link.label}
                </button>
              ))}
              <Button
                onClick={() => scrollTo("contact")}
                className="bg-taupe hover:bg-taupe-dark text-white font-body text-sm tracking-wider uppercase rounded-none w-full"
                data-ocid="nav.mobile.book_consultation.button"
              >
                Book Consultation
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section
        id="home"
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('${HERO_BG}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          <p className="font-body text-taupe text-sm tracking-[0.3em] uppercase mb-4 animate-fade-up">
            Welcome to Whole Square Infra
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
            Crafting Spaces
            <br />
            <em className="italic text-taupe">That Inspire</em>
          </h1>
          <p className="font-body text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 font-light">
            Premium Interior Design for Homes &amp; Offices in Ahmedabad
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => scrollTo("portfolio")}
              className="bg-taupe hover:bg-taupe-dark text-white font-body tracking-wider uppercase px-8 py-3 rounded-none text-sm h-auto"
              data-ocid="hero.explore_work.button"
            >
              Explore Our Work
            </Button>
            <Button
              onClick={() => scrollTo("contact")}
              variant="outline"
              className="border-white text-white bg-transparent hover:bg-white hover:text-charcoal font-body tracking-wider uppercase px-8 py-3 rounded-none text-sm h-auto"
              data-ocid="hero.consultation.button"
            >
              Get Free Consultation
            </Button>
          </div>
        </div>
        <button
          type="button"
          onClick={() => scrollTo("stats")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 hover:text-white transition-colors animate-float"
          aria-label="Scroll down"
        >
          <ChevronDown size={32} />
        </button>
      </section>

      {/* ── STATS BAR ── */}
      <section id="stats" className="bg-beige py-12">
        <div className="max-w-6xl mx-auto px-4">
          <RevealDiv className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {STATS.map((stat) => (
              <div key={stat.id} className="flex flex-col items-center">
                <span className="font-display text-4xl md:text-5xl font-bold text-taupe">
                  {stat.value}
                </span>
                <span className="font-body text-warm-gray text-sm tracking-wider uppercase mt-2">
                  {stat.label}
                </span>
              </div>
            ))}
          </RevealDiv>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <RevealDiv variant="left" className="space-y-6">
              <div>
                <p className="font-body text-taupe text-xs tracking-[0.3em] uppercase mb-3">
                  Our Story
                </p>
                <div className="w-12 h-0.5 bg-taupe mb-6" />
                <h2 className="font-display text-4xl md:text-5xl font-semibold text-charcoal leading-tight">
                  About Whole
                  <br />
                  <em>Square Infra</em>
                </h2>
              </div>
              <p className="font-body text-warm-gray leading-relaxed text-base">
                We are a premium interior design company headquartered in
                Ahmedabad. With over a decade of experience, we transform spaces
                into stunning, functional environments that reflect your unique
                personality and lifestyle.
              </p>
              <p className="font-body text-warm-gray leading-relaxed text-base">
                From luxurious residences to dynamic commercial spaces, our team
                of 50+ design experts brings creativity, craftsmanship, and
                passion to every project.
              </p>
              <div className="border-l-4 border-taupe pl-6 py-2">
                <p className="font-display text-lg italic text-charcoal">
                  &ldquo;Our philosophy: where functionality meets aesthetic
                  brilliance&rdquo;
                </p>
              </div>
              <Button
                onClick={() => scrollTo("contact")}
                className="bg-charcoal hover:bg-taupe text-white font-body tracking-wider uppercase px-8 py-3 rounded-none text-sm h-auto transition-all duration-300"
                data-ocid="about.contact.button"
              >
                Work With Us
              </Button>
            </RevealDiv>
            <RevealDiv variant="right" className="relative">
              <img
                src={ABOUT_IMG}
                alt="Elegant Living Room by Whole Square Infra"
                className="w-full h-[560px] object-cover shadow-luxury"
              />
              <div className="absolute -bottom-6 -left-6 bg-taupe text-white p-6 shadow-luxury hidden md:block">
                <p className="font-display text-3xl font-bold">10+</p>
                <p className="font-body text-xs tracking-wider uppercase">
                  Years of Excellence
                </p>
              </div>
            </RevealDiv>
          </div>
        </div>
      </section>

      {/* ── FOUNDER ── */}
      <section className="py-24 bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealDiv className="text-center mb-16">
            <p className="font-body text-taupe text-xs tracking-[0.3em] uppercase mb-3">
              Leadership
            </p>
            <div className="w-12 h-0.5 bg-taupe mx-auto mb-6" />
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-charcoal">
              Meet the <em>Visionary</em>
            </h2>
          </RevealDiv>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <RevealDiv variant="left">
              <img
                src={FOUNDER_IMG}
                alt="Rahul Kashyap – Founder & Creative Director"
                className="w-full max-w-lg mx-auto h-auto object-contain shadow-luxury"
              />
            </RevealDiv>
            <RevealDiv variant="right" className="space-y-6">
              <div className="w-12 h-0.5 bg-taupe" />
              <h3 className="font-display text-3xl md:text-4xl font-semibold text-charcoal">
                Rahul Kashyap
              </h3>
              <p className="font-body text-taupe text-sm tracking-wider uppercase">
                Founder &amp; Creative Director
              </p>
              <p className="font-body text-warm-gray leading-relaxed">
                With over 10 years of experience in interior design, Rahul
                Kashyap founded Whole Square Infra with a singular vision: to
                redefine luxury living spaces in Ahmedabad. His design
                philosophy blends contemporary aesthetics with timeless
                craftsmanship.
              </p>
              <p className="font-body text-warm-gray leading-relaxed">
                Having successfully delivered 150+ residential and commercial
                projects, Rahul leads a talented team of designers who share his
                passion for creating spaces that tell a story. Every project is
                a personal journey from concept to completion.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                {FOUNDER_STATS.map((s) => (
                  <div key={s.id} className="border-l-2 border-taupe pl-4">
                    <p className="font-display text-2xl font-bold text-charcoal">
                      {s.value}
                    </p>
                    <p className="font-body text-warm-gray text-xs tracking-wide uppercase">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </RevealDiv>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-24 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealDiv className="text-center mb-16">
            <p className="font-body text-taupe text-xs tracking-[0.3em] uppercase mb-3">
              What We Do
            </p>
            <div className="w-12 h-0.5 bg-taupe mx-auto mb-6" />
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-white">
              Our <em className="italic text-taupe">Services</em>
            </h2>
            <p className="font-body text-white/60 max-w-xl mx-auto mt-4 text-sm">
              Comprehensive interior design solutions tailored to your vision
              and lifestyle
            </p>
          </RevealDiv>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc, idx) => (
              <RevealDiv
                key={svc.id}
                className="group relative overflow-hidden cursor-pointer"
                style={{ transitionDelay: `${idx * 0.1}s` }}
              >
                <div
                  className="relative h-72 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${svc.img}')` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <div className="mb-3">
                      <svc.icon size={24} className="text-taupe" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white mb-2">
                      {svc.title}
                    </h3>
                    <p className="font-body text-white/70 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {svc.desc}
                    </p>
                    <div className="w-8 h-0.5 bg-taupe mt-3 group-hover:w-16 transition-all duration-300" />
                  </div>
                </div>
              </RevealDiv>
            ))}
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO ── */}
      <section id="portfolio" className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealDiv className="text-center mb-12">
            <p className="font-body text-taupe text-xs tracking-[0.3em] uppercase mb-3">
              Our Work
            </p>
            <div className="w-12 h-0.5 bg-taupe mx-auto mb-6" />
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-charcoal">
              Featured <em className="italic">Projects</em>
            </h2>
          </RevealDiv>

          <RevealDiv className="flex flex-wrap justify-center gap-3 mb-12">
            {["All", "Living Room", "Bedroom", "Kitchen", "Dining"].map((f) => (
              <button
                type="button"
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`font-body text-xs tracking-wider uppercase px-6 py-2 border transition-all duration-200 ${
                  activeFilter === f
                    ? "bg-charcoal text-white border-charcoal"
                    : "bg-transparent text-charcoal border-charcoal/30 hover:border-taupe hover:text-taupe"
                }`}
                data-ocid={`portfolio.${f.toLowerCase().replace(" ", "_")}.tab`}
              >
                {f}
              </button>
            ))}
          </RevealDiv>

          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {filteredImages.map((img, idx) => (
              <div
                key={img.title}
                className="break-inside-avoid group relative overflow-hidden cursor-pointer mb-4"
                data-ocid={`portfolio.item.${idx + 1}`}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                    <p className="font-display text-white text-sm font-semibold mb-1">
                      {img.title}
                    </p>
                    <p className="font-body text-taupe text-xs tracking-wider uppercase">
                      {img.category}
                    </p>
                    <div className="w-8 h-0.5 bg-taupe mx-auto mt-2" />
                    <p className="font-body text-white/80 text-xs mt-2 tracking-wider">
                      View Project
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section id="why-us" className="relative py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${ABOUT_IMG}')` }}
        />
        <div className="absolute inset-0 bg-cream/90" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealDiv className="text-center mb-16">
            <p className="font-body text-taupe text-xs tracking-[0.3em] uppercase mb-3">
              Our Advantage
            </p>
            <div className="w-12 h-0.5 bg-taupe mx-auto mb-6" />
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-charcoal">
              Why Choose <em className="italic">Us</em>?
            </h2>
          </RevealDiv>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_US.map((item) => (
              <RevealDiv
                key={item.id}
                className="text-center p-8 bg-white shadow-luxury hover:shadow-xl transition-shadow duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-beige mb-6">
                  <item.icon size={28} className="text-taupe" />
                </div>
                <h3 className="font-display text-xl font-semibold text-charcoal mb-3">
                  {item.title}
                </h3>
                <p className="font-body text-warm-gray text-sm leading-relaxed">
                  {item.desc}
                </p>
              </RevealDiv>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealDiv className="text-center mb-16">
            <p className="font-body text-taupe text-xs tracking-[0.3em] uppercase mb-3">
              Client Stories
            </p>
            <div className="w-12 h-0.5 bg-taupe mx-auto mb-6" />
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-charcoal">
              What Our <em className="italic">Clients Say</em>
            </h2>
          </RevealDiv>
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <RevealDiv
                key={t.id}
                className="bg-white p-8 shadow-luxury relative"
                data-ocid={`testimonial.item.${idx + 1}`}
              >
                <Quote size={32} className="text-taupe/30 mb-4" />
                <p className="font-body text-warm-gray leading-relaxed text-sm mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="border-t border-gray-100 pt-4">
                  <div className="flex mb-2">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star
                        // biome-ignore lint/suspicious/noArrayIndexKey: fixed-length star rating
                        key={j}
                        size={14}
                        className="text-taupe fill-taupe"
                      />
                    ))}
                  </div>
                  <p className="font-display text-charcoal font-semibold text-sm">
                    {t.name}
                  </p>
                  <p className="font-body text-taupe text-xs tracking-wide mt-1">
                    {t.project}
                  </p>
                </div>
              </RevealDiv>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealDiv className="text-center mb-16">
            <p className="font-body text-taupe text-xs tracking-[0.3em] uppercase mb-3">
              Get In Touch
            </p>
            <div className="w-12 h-0.5 bg-taupe mx-auto mb-6" />
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-charcoal">
              Let&apos;s Create
              <br />
              <em className="italic">Something Beautiful</em>
            </h2>
          </RevealDiv>

          <div className="grid lg:grid-cols-2 gap-16">
            <RevealDiv variant="left" className="space-y-8">
              <p className="font-body text-warm-gray leading-relaxed text-base">
                Ready to transform your space? Reach out to us for a free
                consultation. We&apos;d love to hear your vision and bring it to
                life.
              </p>
              <div className="space-y-6">
                <a
                  href="tel:+919876543210"
                  className="flex items-start gap-4 group"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-beige flex items-center justify-center group-hover:bg-taupe transition-colors duration-200">
                    <Phone
                      size={18}
                      className="text-taupe group-hover:text-white transition-colors"
                    />
                  </div>
                  <div>
                    <p className="font-body text-warm-gray text-xs tracking-wider uppercase mb-1">
                      Call Us
                    </p>
                    <p className="font-body text-charcoal font-medium">
                      +91 98765 43210
                    </p>
                  </div>
                </a>
                <a
                  href="mailto:hello@wholesquareinfra.com"
                  className="flex items-start gap-4 group"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-beige flex items-center justify-center group-hover:bg-taupe transition-colors duration-200">
                    <Mail
                      size={18}
                      className="text-taupe group-hover:text-white transition-colors"
                    />
                  </div>
                  <div>
                    <p className="font-body text-warm-gray text-xs tracking-wider uppercase mb-1">
                      Email Us
                    </p>
                    <p className="font-body text-charcoal font-medium">
                      hello@wholesquareinfra.com
                    </p>
                  </div>
                </a>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-beige flex items-center justify-center">
                    <MapPin size={18} className="text-taupe" />
                  </div>
                  <div>
                    <p className="font-body text-warm-gray text-xs tracking-wider uppercase mb-1">
                      Visit Us
                    </p>
                    <p className="font-body text-charcoal font-medium">
                      Ahmedabad, Gujarat, India
                    </p>
                  </div>
                </div>
              </div>
              <img
                src={ABOUT_IMG}
                alt="Whole Square Infra Interior"
                className="w-full h-48 object-cover shadow-luxury mt-6"
              />
            </RevealDiv>

            <RevealDiv variant="right">
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
                data-ocid="contact.form.panel"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-body text-xs tracking-wider uppercase text-warm-gray mb-2 block"
                  >
                    Your Name *
                  </label>
                  <Input
                    id="contact-name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="John & Jane Doe"
                    className="rounded-none border-gray-200 focus:border-taupe font-body bg-white"
                    data-ocid="contact.name.input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-body text-xs tracking-wider uppercase text-warm-gray mb-2 block"
                  >
                    Email Address *
                  </label>
                  <Input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    placeholder="your@email.com"
                    className="rounded-none border-gray-200 focus:border-taupe font-body bg-white"
                    data-ocid="contact.email.input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="font-body text-xs tracking-wider uppercase text-warm-gray mb-2 block"
                  >
                    Phone Number
                  </label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, phone: e.target.value }))
                    }
                    placeholder="+91 98765 43210"
                    className="rounded-none border-gray-200 focus:border-taupe font-body bg-white"
                    data-ocid="contact.phone.input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-body text-xs tracking-wider uppercase text-warm-gray mb-2 block"
                  >
                    Your Message *
                  </label>
                  <Textarea
                    id="contact-message"
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    placeholder="Tell us about your project, space, and design aspirations..."
                    rows={5}
                    className="rounded-none border-gray-200 focus:border-taupe font-body bg-white resize-none"
                    data-ocid="contact.message.textarea"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={submitMutation.isPending}
                  className="w-full bg-charcoal hover:bg-taupe text-white font-body tracking-wider uppercase rounded-none py-3 h-auto text-sm transition-all duration-300"
                  data-ocid="contact.submit.button"
                >
                  {submitMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
                {submitMutation.isSuccess && (
                  <p
                    className="font-body text-green-600 text-sm text-center"
                    data-ocid="contact.success_state"
                  >
                    ✓ Message sent! We&apos;ll be in touch soon.
                  </p>
                )}
                {submitMutation.isError && (
                  <p
                    className="font-body text-red-500 text-sm text-center"
                    data-ocid="contact.error_state"
                  >
                    Something went wrong. Please try again.
                  </p>
                )}
              </form>
            </RevealDiv>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-footer-bg text-footer-text py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-10 pb-10 border-b border-white/10">
            <div className="md:col-span-1 space-y-4">
              <img
                src={LOGO}
                alt="Whole Square Infra"
                className="h-16 w-auto object-contain brightness-200"
              />
              <p className="font-body text-white/60 text-sm leading-relaxed">
                Premium interior design crafting timeless spaces in Ahmedabad.
              </p>
              <div className="flex gap-4 mt-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 border border-white/20 flex items-center justify-center hover:border-taupe hover:text-taupe transition-colors"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 border border-white/20 flex items-center justify-center hover:border-taupe hover:text-taupe transition-colors"
                >
                  <Facebook size={16} />
                </a>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 border border-white/20 flex items-center justify-center hover:border-taupe hover:text-taupe transition-colors"
                >
                  <MessageCircle size={16} />
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-display text-white text-lg font-medium">
                Quick Links
              </h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => scrollTo(link.id)}
                      className="font-body text-white/60 text-sm hover:text-taupe transition-colors tracking-wide"
                      data-ocid={`footer.${link.id}.link`}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-display text-white text-lg font-medium">
                Services
              </h4>
              <ul className="space-y-2">
                {[
                  "Living Room",
                  "Bedroom",
                  "Kitchen",
                  "Dining Room",
                  "Complete Interior",
                  "Commercial",
                ].map((s) => (
                  <li key={s}>
                    <span className="font-body text-white/60 text-sm tracking-wide">
                      {s}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-display text-white text-lg font-medium">
                Contact
              </h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Phone
                    size={14}
                    className="text-taupe mt-0.5 flex-shrink-0"
                  />
                  <span className="font-body text-white/60 text-sm">
                    +91 98765 43210
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Mail size={14} className="text-taupe mt-0.5 flex-shrink-0" />
                  <span className="font-body text-white/60 text-sm">
                    hello@wholesquareinfra.com
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin
                    size={14}
                    className="text-taupe mt-0.5 flex-shrink-0"
                  />
                  <span className="font-body text-white/60 text-sm">
                    Ahmedabad, Gujarat, India
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-body text-white/40 text-sm">
              &copy; {new Date().getFullYear()} Whole Square Infra. All Rights
              Reserved.
            </p>
            <p className="font-body text-white/40 text-xs">
              Built with &hearts; using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-taupe hover:text-taupe-dark transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
