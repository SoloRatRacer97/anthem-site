"use client";

import { FormEvent, useState } from "react";

const SERVICES = [
  {
    title: "Air Conditioning Repair",
    description:
      "Fast diagnostics and repair for weak airflow, warm air, frozen coils, and system breakdowns across Coachella Valley.",
  },
  {
    title: "AC Installation & Replacement",
    description:
      "High-efficiency cooling system upgrades sized for desert heat, with clear recommendations and financing options available.",
  },
  {
    title: "Heating Repair & Installation",
    description:
      "Dependable furnace and heat pump service to keep your home or commercial property comfortable on cold desert nights.",
  },
  {
    title: "Plumbing Repairs",
    description:
      "Leak repairs, fixture replacements, shutoff valve issues, and day-to-day plumbing problems resolved cleanly and quickly.",
  },
  {
    title: "Water Heater Service",
    description:
      "Tank and tankless water heater repair, maintenance, and replacement when hot water turns unreliable.",
  },
  {
    title: "Drain Cleaning",
    description:
      "Targeted drain clearing for slow sinks, backed-up lines, and recurring clogs without unnecessary upsells.",
  },
  {
    title: "Ductwork & Airflow",
    description:
      "Duct inspections, sealing, and airflow improvements that help your HVAC system run more efficiently.",
  },
  {
    title: "Emergency Service",
    description:
      "24/7 HVAC and plumbing response for urgent breakdowns, water issues, and comfort emergencies.",
  },
];

const HIGHLIGHTS = [
  "Reliable Heating, AC & Plumbing Contractor in Coachella Valley",
  "20+ years combined HVAC experience",
  "24/7 emergency HVAC and plumbing service",
  "Maintenance plans starting at $149/mo",
];

export default function Home() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      phoneCountry: formData.get("phoneCountry"),
      phone: formData.get("phone"),
      location: formData.get("location"),
      serviceType: formData.get("serviceType"),
      helpNeeded: formData.get("helpNeeded"),
      smsConsent: formData.get("smsConsent") === "on",
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#hero">
            <span className="brand-mark">Anthem</span>
            <span className="brand-copy">
              Anthem Air Conditioning &amp; Plumbing
            </span>
          </a>
          <nav className="site-nav" aria-label="Primary">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact">Estimate</a>
          </nav>
          <a className="header-phone" href="tel:7608952621">
            (760) 895-2621
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="hero">
          <div className="hero-shell container">
            <div className="hero-copy">
              <p className="eyebrow">Coachella Valley HVAC &amp; Plumbing</p>
              <h1>Cooling relief, reliable heat, and plumbing help when you need it.</h1>
              <p className="hero-text">
                Anthem Air Conditioning &amp; Plumbing serves Palm Desert,
                Coachella, and nearby neighborhoods with fast repairs,
                replacements, maintenance, and emergency response for homes and
                businesses.
              </p>

              <div className="hero-points">
                {HIGHLIGHTS.map((item) => (
                  <div key={item} className="hero-point">
                    <span className="hero-point-icon">+</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="hero-actions">
                <a className="primary-link" href="tel:7608952621">
                  Call for Service
                </a>
                <a className="secondary-link" href="#services">
                  View Services
                </a>
              </div>
            </div>

            <div className="contact-card" id="contact">
              {status === "success" ? (
                <div className="form-success">
                  Your estimate request has been sent. Anthem will follow up soon.
                </div>
              ) : (
                <>
                  <p className="card-kicker">Get a Free Estimate</p>
                  <h2>Tell us what's going on and we'll reach out quickly.</h2>
                  <p className="card-text">
                    Residential and commercial HVAC and plumbing service across
                    Coachella Valley.
                  </p>

                  <form className="contact-form" onSubmit={handleSubmit}>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Your Name"
                      required
                    />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Your Email Address"
                      required
                    />

                    <div className="phone-row">
                      <label className="phone-code" htmlFor="phoneCountry">
                        <span aria-hidden="true">🇺🇸</span>
                        <select id="phoneCountry" name="phoneCountry" defaultValue="+1">
                          <option value="+1">+1</option>
                        </select>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="Your Phone Number"
                        required
                      />
                    </div>

                    <input
                      type="text"
                      id="location"
                      name="location"
                      placeholder="Your Location"
                      required
                    />

                    <select id="serviceType" name="serviceType" defaultValue="" required>
                      <option value="" disabled>
                        Service Type
                      </option>
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                    </select>

                    <textarea
                      id="helpNeeded"
                      name="helpNeeded"
                      placeholder="Describe The Help You Need"
                      rows={5}
                      required
                    />

                    <label className="consent-row" htmlFor="smsConsent">
                      <input type="checkbox" id="smsConsent" name="smsConsent" required />
                      <span>
                        I agree to receive messages from Anthem, including
                        appointment reminders, informational updates, and
                        marketing communications. Message frequency may vary.
                        Message and data rates may apply. For help, text HELP or
                        contact us at (760) 895-2621. To opt out, text STOP to
                        unsubscribe from further messages.
                      </span>
                    </label>

                    {status === "error" ? (
                      <div className="form-error">
                        Submission failed. Please try again or call (760) 895-2621.
                      </div>
                    ) : null}

                    <button type="submit" className="submit-button" disabled={status === "sending"}>
                      {status === "sending" ? "Sending..." : "GET A FREE ESTIMATE"}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="container">
            <p className="section-kicker">Core Services</p>
            <h2 className="section-title">
              Built for desert heat, older plumbing systems, and urgent service calls.
            </h2>
            <p className="section-text">
              Anthem handles cooling, heating, and plumbing work with one local
              team, whether you need a same-day repair, a full system
              replacement, or recurring maintenance support.
            </p>

            <div className="services-grid">
              {SERVICES.map((service) => (
                <article className="service-card" key={service.title}>
                  <p className="service-number">{service.title.split(" ")[0]}</p>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="container about-grid">
            <div>
              <p className="section-kicker">About Anthem</p>
              <h2 className="section-title left">
                Local service for Palm Desert, Coachella, and the surrounding valley.
              </h2>
              <p className="section-text left">
                Anthem Air Conditioning &amp; Plumbing brings 20+ years of
                combined HVAC experience to residential and commercial projects
                throughout Coachella Valley. The focus is straightforward:
                respond quickly, explain the issue clearly, and deliver work that
                restores comfort without wasting time.
              </p>
              <p className="section-text left">
                From emergency cooling failures and water heater problems to
                maintenance plans at $149 per month, Anthem is structured to keep
                properties running year-round.
              </p>
            </div>

            <div className="about-panel">
              <div className="stat-block">
                <strong>24/7</strong>
                <span>Emergency HVAC &amp; plumbing response</span>
              </div>
              <div className="stat-block">
                <strong>20+</strong>
                <span>Years of combined HVAC experience</span>
              </div>
              <div className="stat-block">
                <strong>$149/mo</strong>
                <span>Maintenance plan pricing</span>
              </div>
              <div className="stat-block">
                <strong>Financing</strong>
                <span>Options available for larger repairs and installs</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <p className="footer-title">Anthem Air Conditioning &amp; Plumbing</p>
            <p>Reliable Heating, AC &amp; Plumbing Contractor in Coachella Valley</p>
          </div>
          <div className="footer-links">
            <a href="tel:7608952621">(760) 895-2621</a>
            <a href="https://anthemcv.com/" target="_blank" rel="noreferrer">
              anthemcv.com
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
