"use client";

import { useState, useRef, FormEvent } from "react";

const SERVICES = [
  { icon: "🌿", name: "Lawn Mowing", desc: "Weekly and bi-weekly mowing to keep your yard looking sharp" },
  { icon: "🪵", name: "Mulching", desc: "Fresh mulch installation for beds, trees, and walkways" },
  { icon: "✂️", name: "Trimming & Edging", desc: "Clean edges and shaped hedges for a polished look" },
  { icon: "🧱", name: "Hardscaping", desc: "Patios, retaining walls, walkways, and outdoor living spaces" },
  { icon: "🎨", name: "Landscape Design", desc: "Custom landscape plans tailored to your property" },
  { icon: "🍂", name: "Leaf Removal", desc: "Seasonal leaf cleanup and yard debris removal" },
  { icon: "🏡", name: "Yard Maintenance", desc: "Full-service yard care to keep everything in top shape" },
  { icon: "🌲", name: "Tree Removal", desc: "Safe tree removal and stump grinding services" },
];

const DEMO_LEADS = [
  { service: "Lawn Mowing", address: "142 Moss Creek Dr, Concord, NC 28027", name: "Brian Hartley", email: "brian.hartley@email.com", phone: "509-308-3381" },
  { service: "Mulching", address: "3809 Poplar Tent Rd, Concord, NC 28027", name: "Sarah Jenkins", email: "s.jenkins22@email.com", phone: "509-308-3381" },
  { service: "Trimming & Edging", address: "601 Union Cemetery Rd, Concord, NC 28025", name: "Marcus Reeves", email: "marcus.reeves@email.com", phone: "509-308-3381" },
  { service: "Hardscaping", address: "2255 Odell School Rd, Concord, NC 28027", name: "Jennifer Walsh", email: "jen.walsh@email.com", phone: "509-308-3381" },
  { service: "Landscape Design", address: "490 Pitts School Rd NW, Concord, NC 28027", name: "David Chen", email: "d.chen@email.com", phone: "509-308-3381" },
  { service: "Leaf Removal", address: "1028 Cabarrus Ave W, Concord, NC 28025", name: "Amanda Foster", email: "a.foster@email.com", phone: "509-308-3381" },
  { service: "Yard Maintenance", address: "775 Warren C Coleman Blvd, Concord, NC 28025", name: "Robert Nguyen", email: "rob.nguyen@email.com", phone: "509-308-3381" },
  { service: "Tree Removal", address: "3345 Harris Rd, Concord, NC 28025", name: "Lisa Montgomery", email: "lisa.m@email.com", phone: "509-308-3381" },
  { service: "Lawn Mowing", address: "55 Spring St SW, Concord, NC 28025", name: "Kevin Brooks", email: "kevin.b@email.com", phone: "509-308-3381" },
  { service: "Mulching", address: "1800 Roberta Church Rd, Concord, NC 28025", name: "Tanya Ruiz", email: "tanya.ruiz@email.com", phone: "509-308-3381" },
  { service: "Hardscaping", address: "920 Winecoff School Rd, Concord, NC 28027", name: "Chris Patterson", email: "c.patterson@email.com", phone: "509-308-3381" },
  { service: "Landscape Design", address: "4102 Davidson Hwy, Concord, NC 28027", name: "Megan Torres", email: "megan.t@email.com", phone: "509-308-3381" },
];

export default function Home() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const lastDemoIdx = useRef(-1);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  function fillDemo() {
    if (!formRef.current) return;
    let idx = Math.floor(Math.random() * DEMO_LEADS.length);
    while (idx === lastDemoIdx.current && DEMO_LEADS.length > 1) {
      idx = Math.floor(Math.random() * DEMO_LEADS.length);
    }
    lastDemoIdx.current = idx;
    const lead = DEMO_LEADS[idx];
    const form = formRef.current;
    (form.elements.namedItem("service") as HTMLSelectElement).value = lead.service;
    (form.elements.namedItem("address") as HTMLInputElement).value = lead.address;
    (form.elements.namedItem("name") as HTMLInputElement).value = lead.name;
    (form.elements.namedItem("email") as HTMLInputElement).value = lead.email;
    (form.elements.namedItem("phone") as HTMLInputElement).value = lead.phone;
    setStatus("idle");
  }

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            The Groundsmen
            <span>Landscaping &bull; Concord, NC</span>
          </div>
          <ul className="nav-links">
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#hero">Get a Quote</a></li>
          </ul>
        </div>
      </header>

      {/* Hero with Form */}
      <section className="hero" id="hero">
        <div className="hero-form-card">
          <button type="button" className="demo-btn" onClick={fillDemo} title="Fill with demo data">
            🎲 Demo
          </button>

          {status === "success" ? (
            <div className="form-success">
              Thank you! We&apos;ve received your request and will be in touch soon.
            </div>
          ) : (
            <>
              <h1 className="form-heading">
                Get a FREE<br />
                <strong>Landscaping/Lawn Care Estimate Today!</strong>
              </h1>

              <form className="contact-form" onSubmit={handleSubmit} ref={formRef}>
                <select id="service" name="service" required>
                  <option value="">Choose Service*</option>
                  {SERVICES.map((s) => (
                    <option key={s.name} value={s.name}>{s.name}</option>
                  ))}
                </select>

                <input type="text" id="address" name="address" placeholder="Enter Full Address*" required />
                <input type="text" id="name" name="name" placeholder="Name*" required />
                <input type="email" id="email" name="email" placeholder="Email*" required />
                <input type="tel" id="phone" name="phone" placeholder="Phone Number*" required />

                {status === "error" && (
                  <div className="form-error">
                    Something went wrong. Please try again or call us directly.
                  </div>
                )}

                <button type="submit" className="submit-btn" disabled={status === "sending"}>
                  {status === "sending" ? "Sending..." : "Schedule FREE Estimate"}
                </button>
              </form>

              <div className="trust-badges">
                <div className="trust-badge">
                  <span className="trust-logo">TG</span>
                  <span className="trust-label">The Groundsmen</span>
                </div>
                <div className="trust-badge">
                  <span className="trust-bbb">BBB</span>
                  <span className="trust-label">ACCREDITED BUSINESS<br /><strong>BBB RATING: A-</strong></span>
                </div>
                <div className="trust-badge">
                  <span className="trust-google">G</span>
                  <span className="trust-label">★★★★★<br /><strong>5.0 RATING</strong></span>
                </div>
              </div>

              <p className="sms-notice">
                By contacting us, you agree to receive SMS messages.
              </p>
            </>
          )}
        </div>
      </section>

      {/* Services */}
      <section className="services" id="services">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">
          Everything your property needs to look its best
        </p>
        <div className="services-grid">
          {SERVICES.map((s) => (
            <div key={s.name} className="service-card">
              <div className="service-icon">{s.icon}</div>
              <h3>{s.name}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="about" id="about">
        <div className="about-inner">
          <h2 className="section-title">About The Groundsmen</h2>
          <p>
            We&apos;re a local landscaping crew based in Concord, North Carolina,
            dedicated to making your outdoor space something you&apos;re proud of.
            Whether it&apos;s a simple mow or a full hardscape build, we bring the
            same level of care and attention to every job. Our team knows the
            Cabarrus County climate and soil — we&apos;ll keep your yard thriving
            year-round.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          &copy; {new Date().getFullYear()} The Groundsmen Landscaping &bull;
          Concord, NC
        </p>
      </footer>
    </>
  );
}
