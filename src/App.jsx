import {
  BadgeCheck,
  BatteryCharging,
  Bike,
  Clock3,
  Home,
  IndianRupee,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  PlugZap,
  Send,
  Shield,
  ShieldCheck,
  Siren,
  Smile,
  Snowflake,
  Star,
  Store,
  Tv,
  UserCheck,
  UserRoundCog,
  Wallet,
  Wrench
} from "lucide-react";

const phoneDisplay = "9949132098";
const phoneNumber = "919949132098";
const mapsUrl = "https://share.google/QMNVhpqQ53ID8cHrW";
const whatsappText = encodeURIComponent(
  "Hello Prasanna Electronics & Home Services, I need repair service."
);

const services = [
  {
    title: "Electronics Repair",
    icon: Tv,
    items: [
      "LED TV Repair",
      "Smart TV Repair",
      "Refrigerator Repair",
      "Washing Machine Repair",
      "Mixer & Grinder Repair",
      "Fan, Motor & Water Pump Repair"
    ]
  },
  {
    title: "Air Conditioning Services",
    icon: Snowflake,
    items: ["AC Installation", "AC Repair", "AC Maintenance", "Gas Refilling"]
  },
  {
    title: "Electrical Services",
    icon: PlugZap,
    items: [
      "House Wiring",
      "Room Wiring",
      "Switch Board Installation",
      "Electrical Maintenance",
      "Lighting Installation",
      "Motor Installation"
    ]
  },
  {
    title: "Inverter Services",
    icon: BatteryCharging,
    items: ["Inverter Repair", "Battery Replacement", "New Installation", "Maintenance Services"]
  },
  {
    title: "Plumbing Services",
    icon: Wrench,
    items: ["Pipe Repairs", "Water Leakage Solutions", "Tap Installation", "Bathroom Plumbing Work"]
  },
  {
    title: "Home Maintenance",
    icon: Home,
    items: ["General Electrical Repairs", "Appliance Maintenance", "Emergency Service Support"]
  }
];

const features = [
  ["Experienced Technicians", UserCheck],
  ["Affordable Pricing", Wallet],
  ["Fast Doorstep Service", Bike],
  ["Quality Workmanship", BadgeCheck],
  ["Trusted Local Business", Store],
  ["Customer Satisfaction", Smile],
  ["Emergency Support", Siren],
  ["Service Guarantee", Shield]
];

const areas = [
  "Rajagopalam",
  "RB Kothuru",
  "Samalkot",
  "Peddapuram",
  "Kakinada",
  "East Godavari District",
  "Nearby Villages"
];

const reviews = [
  {
    name: "Ramesh K.",
    text: "Quick response for our TV repair. The technician explained the issue clearly and finished the work neatly."
  },
  {
    name: "Lavanya P.",
    text: "Very good AC servicing at a reasonable price. Doorstep support was on time and professional."
  },
  {
    name: "Srinivas T.",
    text: "Called for wiring and switch board installation. Clean work, fair pricing, and helpful advice."
  }
];

const gallery = [
  {
    title: "TV Repairs",
    image: "https://images.unsplash.com/photo-1604762524889-3e2fcc145683?auto=format&fit=crop&w=700&q=78"
  },
  {
    title: "AC Servicing",
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=700&q=78"
  },
  {
    title: "Refrigerator Repairs",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=700&q=78"
  },
  {
    title: "Wiring Projects",
    image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=700&q=78"
  },
  {
    title: "Plumbing Works",
    image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=700&q=78"
  },
  {
    title: "Inverter Installations",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=700&q=78"
  }
];

function CallButton({ className = "btn btn-primary", label = "Call Now" }) {
  return (
    <a className={className} href={`tel:+${phoneNumber}`}>
      <PhoneCall aria-hidden="true" />
      {label}
    </a>
  );
}

function WhatsAppButton({ className = "btn btn-whatsapp", label = "WhatsApp Us", text = whatsappText }) {
  return (
    <a className={className} href={`https://wa.me/${phoneNumber}?text=${text}`} target="_blank" rel="noreferrer">
      <MessageCircle aria-hidden="true" />
      {label}
    </a>
  );
}

function Header() {
  return (
    <header className="site-header" id="top">
      <a className="brand" href="#top" aria-label="Prasanna Electronics & Home Services home">
        <span className="brand-mark">PE</span>
        <span>
          <strong>Prasanna Electronics</strong>
          <small>& Home Services</small>
        </span>
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        <a href="#services">Services</a>
        <a href="#areas">Areas</a>
        <a href="#reviews">Reviews</a>
        <a href="#contact">Contact</a>
      </nav>
      <a className="header-call" href={`tel:+${phoneNumber}`}>
        <PhoneCall aria-hidden="true" />
        <span>{phoneDisplay}</span>
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <picture>
        <source
          media="(max-width: 720px)"
          srcSet="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80"
        />
        <img
          src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1800&q=82"
          alt="Professional technician working on home electrical equipment"
        />
      </picture>
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="eyebrow">Trusted local service in East Godavari</p>
        <h1 id="hero-title">Expert Electronics Repair & Home Services at Your Doorstep</h1>
        <p className="hero-copy">
          We repair TVs, Refrigerators, ACs, Washing Machines, Mixers, Grinders, Fans, Motors, Inverters,
          and provide Electrical Wiring & Plumbing Services with trusted professional support.
        </p>
        <div className="hero-actions">
          <CallButton />
          <WhatsAppButton />
          <a className="btn btn-light" href={mapsUrl} target="_blank" rel="noreferrer">
            <MapPin aria-hidden="true" />
            Get Directions
          </a>
        </div>
        <div className="trust-strip" aria-label="Business highlights">
          <span><ShieldCheck /> Service Guarantee</span>
          <span><Clock3 /> Fast Doorstep Visit</span>
          <span><IndianRupee /> Affordable Pricing</span>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="intro section-grid" id="about">
      <div>
        <p className="section-kicker">About Us</p>
        <h2>Trusted Local Service Since Years</h2>
      </div>
      <p>
        Prasanna Electronics & Home Services is a trusted service provider serving Rajagopalam, RB Kothuru,
        Samalkot, Kakinada, and nearby areas. We specialize in repairing electronic appliances, electrical
        installations, inverter services, plumbing works, and complete home maintenance solutions. Our goal is
        to provide quality workmanship, affordable pricing, and customer satisfaction.
      </p>
    </section>
  );
}

function Services() {
  return (
    <section className="services band" id="services">
      <div className="section-heading">
        <p className="section-kicker">Services</p>
        <h2>Complete Repair & Maintenance Support</h2>
        <p>One Call Solution for All Electronics, Electrical & Home Maintenance Services.</p>
      </div>
      <div className="service-grid">
        {services.map(({ title, icon: Icon, items }) => (
          <article className="service-card" key={title}>
            <Icon aria-hidden="true" />
            <h3>{title}</h3>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="why">
      <div className="section-heading">
        <p className="section-kicker">Why Choose Us</p>
        <h2>Professional Service Built on Local Trust</h2>
      </div>
      <div className="feature-grid">
        {features.map(([label, Icon]) => (
          <div key={label}>
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServiceAreas() {
  return (
    <section className="areas band" id="areas">
      <div className="section-heading">
        <p className="section-kicker">Service Areas</p>
        <h2>Serving Samalkot, Kakinada & Nearby Villages</h2>
      </div>
      <div className="area-layout">
        <div className="map-wrap">
          <iframe
            title="Prasanna Electronics & Home Services location map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Rajagopalam%20Near%20RB%20Kothuru%20Samalkot%20Mandal%20East%20Godavari%20Andhra%20Pradesh%20India&output=embed"
          />
        </div>
        <div className="area-cards" aria-label="Service area list">
          {areas.map((area) => (
            <span key={area}>{area}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="reviews" id="reviews">
      <div className="section-heading">
        <p className="section-kicker">Customer Reviews</p>
        <h2>Reliable Work, Friendly Support</h2>
      </div>
      <div className="review-grid">
        {reviews.map((review) => (
          <article className="review-card" key={review.name}>
            <div className="stars" aria-label="5 star rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} aria-hidden="true" />
              ))}
            </div>
            <p>{review.text}</p>
            <strong>{review.name}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="gallery band" id="gallery">
      <div className="section-heading">
        <p className="section-kicker">Gallery</p>
        <h2>Recent Service Work</h2>
      </div>
      <div className="gallery-grid">
        {gallery.map((item) => (
          <figure key={item.title}>
            <img src={item.image} alt={`${item.title} completed work`} loading="lazy" />
            <figcaption>{item.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const lines = [
      "Hello Prasanna Electronics & Home Services, I need service support.",
      "",
      `Name: ${formData.get("name")}`,
      `Phone: ${formData.get("phone")}`,
      `Service Required: ${formData.get("service")}`,
      `Address: ${formData.get("address")}`,
      `Message: ${formData.get("message") || "Not provided"}`
    ];

    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-info">
        <p className="section-kicker">Contact</p>
        <h2>Book a Service Request</h2>
        <h3>Prasanna Electronics & Home Services</h3>
        <p><UserRoundCog /> Owner: Tagarampudi Satyanarayana</p>
        <p><Phone /> Phone: <a href={`tel:+${phoneNumber}`}>{phoneDisplay}</a></p>
        <p>
          <MapPin />
          <span>
            Rajagopalam, Near RB Kothuru,
            <br />
            Samalkot Mandal, East Godavari District,
            <br />
            Andhra Pradesh, India
          </span>
        </p>
        <div className="contact-actions">
          <CallButton />
          <WhatsAppButton label="WhatsApp" text={encodeURIComponent("Hello Prasanna Electronics & Home Services.")} />
        </div>
      </div>
      <form className="request-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Phone Number
          <input name="phone" inputMode="tel" autoComplete="tel" required />
        </label>
        <label>
          Service Required
          <select name="service" required defaultValue="">
            <option value="">Select a service</option>
            <option>TV Repair</option>
            <option>AC Repair / Installation</option>
            <option>Refrigerator Repair</option>
            <option>Washing Machine Repair</option>
            <option>Electrical Wiring</option>
            <option>Inverter Service</option>
            <option>Plumbing Service</option>
            <option>Home Maintenance</option>
          </select>
        </label>
        <label>
          Address
          <input name="address" autoComplete="street-address" required />
        </label>
        <label className="full">
          Message
          <textarea name="message" rows="4" placeholder="Tell us the issue, preferred time, or appliance model" />
        </label>
        <button className="btn btn-primary full" type="submit">
          <Send aria-hidden="true" />
          Submit Request
        </button>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h2>Prasanna Electronics & Home Services</h2>
          <p>"Repairing Today, Powering Tomorrow."</p>
        </div>
        <div>
          <h3>Quick Links</h3>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#areas">Service Areas</a>
          <a href="#contact">Contact</a>
        </div>
        <div>
          <h3>Services</h3>
          <a href="#services">Electronics Repair</a>
          <a href="#services">AC Services</a>
          <a href="#services">Electrical Wiring</a>
          <a href="#services">Plumbing</a>
        </div>
        <div>
          <h3>Contact Information</h3>
          <a href={`tel:+${phoneNumber}`}>{phoneDisplay}</a>
          <a href={mapsUrl} target="_blank" rel="noreferrer">Google Maps</a>
          <a href={`https://wa.me/${phoneNumber}`} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href={`https://wa.me/${phoneNumber}?text=${whatsappText}`} target="_blank" rel="noreferrer">Share on WhatsApp</a>
        </div>
      </div>
      <p className="copyright">&copy; 2026 Prasanna Electronics & Home Services. All rights reserved.</p>
    </footer>
  );
}

function FloatingActions() {
  return (
    <div className="floating-actions" aria-label="Fast contact actions">
      <a className="float-call" href={`tel:+${phoneNumber}`} aria-label="Call Prasanna Electronics">
        <PhoneCall aria-hidden="true" />
      </a>
      <a
        className="float-whatsapp"
        href={`https://wa.me/${phoneNumber}?text=${whatsappText}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Prasanna Electronics"
      >
        <MessageCircle aria-hidden="true" />
      </a>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <ServiceAreas />
        <Reviews />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
