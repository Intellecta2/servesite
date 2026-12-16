import { useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarCheck,
  Camera,
  Car,
  CaretDown,
  CaretUp,
  Check,
  CheckCircle,
  Drop,
  EnvelopeSimple,
  Images,
  Lightning,
  List,
  MapPin,
  Phone,
  Plus,
  Sparkle,
  X,
} from "@phosphor-icons/react";

const services = {
  interior: {
    eyebrow: "Interior refresh",
    title: "A clean cabin, right where you park.",
    description:
      "Tell us what needs attention and we’ll recommend the right first service after a quick photo review.",
    next: "Share a few cabin photos so Andrew can see the condition and scope.",
  },
  detail: {
    eyebrow: "Full detail",
    title: "Reset the whole vehicle.",
    description:
      "For an interior-and-exterior refresh with the time and care your vehicle needs.",
    next: "Choose your car size, then add photos so we can prepare a clear quote.",
  },
  maintain: {
    eyebrow: "Keep it clean",
    title: "Make clean the easy setting.",
    description:
      "Biweekly maintenance keeps a completed first detail looking its best.",
    next: "Returning client? Select maintenance and we’ll confirm your recurring slot.",
  },
};

const work = [
  {
    key: "exterior",
    label: "Exterior finish",
    title: "Gloss that earns a second look.",
    image: "/assets/kia-driveway.jpg",
    alt: "A freshly detailed silver SUV parked in a Los Angeles driveway.",
  },
  {
    key: "interior",
    label: "Interior detail",
    title: "Every surface, considered.",
    image: "/assets/lexus-detail.jpg",
    alt: "A clean red leather Lexus interior after detailing.",
  },
  {
    key: "mobile",
    label: "Mobile service",
    title: "The detail bay comes to you.",
    image: "/assets/white-suv-driveway.jpg",
    alt: "A white SUV on a residential driveway after mobile detailing.",
  },
];

const initialForm = {
  name: "",
  phone: "",
  vehicle: "",
  city: "",
  condition: "",
  service: "Full Detail",
  availability: "Flexible",
  workspace: false,
};

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [match, setMatch] = useState("detail");
  const [carSize, setCarSize] = useState("");
  const [area, setArea] = useState("");
  const [matchMessage, setMatchMessage] = useState("");
  const [activeWork, setActiveWork] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [files, setFiles] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const activeService = services[match];
  const emailBody = useMemo(
    () =>
      [
        `Name: ${form.name}`,
        `Phone: ${form.phone}`,
        `Vehicle: ${form.vehicle}`,
        `City / neighborhood: ${form.city}`,
        `Service preference: ${form.service}`,
        `Vehicle condition: ${form.condition}`,
        `Availability: ${form.availability}`,
        `Off-street workspace confirmed: ${form.workspace ? "Yes" : "No"}`,
        "\nI will attach photos of my vehicle to this email.",
      ].join("\n"),
    [form],
  );

  const updateForm = (field, value) => {
    setSubmitted(false);
    setError("");
    setForm((current) => ({ ...current, [field]: value }));
  };

  const chooseService = (serviceName) => {
    updateForm("service", serviceName);
    scrollToId("quote");
  };

  const handleFiles = (event) => {
    const selected = Array.from(event.target.files || []).slice(0, 4);
    const prepared = selected.map((file) => ({
      file,
      name: file.name,
      preview: URL.createObjectURL(file),
    }));
    setFiles((current) => [...current, ...prepared].slice(0, 4));
  };

  const removeFile = (name) => {
    setFiles((current) => current.filter((file) => file.name !== name));
  };

  const submitQuote = (event) => {
    event.preventDefault();
    if (!form.name || !form.phone || !form.vehicle || !form.city || !form.condition || !form.workspace) {
      setError("Please complete the required details and confirm the off-street workspace.");
      setSubmitted(false);
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="AZ Auto Spa home">
          <img src="/assets/az-auto-spa-mark.jpg" alt="AZ Auto Spa" />
          <span className="brand-name"><b>AZ</b><small>AUTO SPA</small></span>
        </a>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          {menuOpen ? <X size={24} weight="bold" /> : <List size={26} weight="bold" />}
        </button>
        <nav className={menuOpen ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#work" onClick={() => setMenuOpen(false)}>Our work</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <button className="header-cta" type="button" onClick={() => { setMenuOpen(false); scrollToId("quote"); }}>
            <CalendarCheck size={20} weight="bold" /> Start a quote <ArrowRight size={18} weight="bold" />
          </button>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="kicker">MOBILE DETAILING · LOS ANGELES + SFV</p>
          <h1>Detailed at <em>your</em> place.</h1>
          <p className="hero-lede">Interior and exterior care that comes to your driveway, garage, or permitted off-street space.</p>
          <div className="hero-actions">
            <button className="button button-gold" type="button" onClick={() => scrollToId("quote")}>Start your quote <ArrowRight size={20} weight="bold" /></button>
            <a className="text-action" href="tel:+13238334111"><Phone size={18} weight="bold" /> Call or text Andrew</a>
          </div>
        </div>
        <figure className="hero-media">
          <img src="/assets/white-suv-driveway.jpg" alt="A freshly cleaned white SUV in a Los Angeles driveway." />
          <figcaption><MapPin size={18} weight="fill" /> Mobile around Los Angeles, SFV &amp; surrounding areas</figcaption>
        </figure>
      </section>

      <section className="process-strip" aria-label="How a quote works">
        <div><span>01</span><Car size={28} weight="light" /><p>Tell us about the car</p></div>
        <div><span>02</span><Camera size={28} weight="light" /><p>Add a few photos</p></div>
        <div><span>03</span><CheckCircle size={28} weight="light" /><p>Receive a clear quote</p></div>
      </section>

      <section className="section matcher" aria-labelledby="matcher-heading">
        <div className="section-intro">
          <p className="kicker">A SMARTER FIRST STEP</p>
          <h2 id="matcher-heading">Find your right next service.</h2>
          <p>Start with what your car needs. A few details help us recommend the right first visit—not a generic price list.</p>
        </div>
        <div className="match-panel">
          <div className="intent-tabs" role="group" aria-label="Choose a service goal">
            {Object.entries(services).map(([key, service]) => (
              <button key={key} type="button" className={match === key ? "intent active" : "intent"} onClick={() => { setMatch(key); setMatchMessage(""); }} aria-pressed={match === key}>
                {key === "interior" ? <Car size={22} weight="light" /> : key === "detail" ? <Sparkle size={22} weight="light" /> : <Drop size={22} weight="light" />}
                {service.eyebrow}
              </button>
            ))}
          </div>
          <div className="match-content">
            <div>
              <p className="kicker">{activeService.eyebrow}</p>
              <h3>{activeService.title}</h3>
              <p>{activeService.description}</p>
            </div>
            <div className="match-controls">
              <label>Car size
                <select value={carSize} onChange={(event) => setCarSize(event.target.value)}>
                  <option value="">Select car size</option><option>Coupe / sedan</option><option>Midsize / crossover</option><option>Large SUV / 3-row</option><option>Truck / van</option>
                </select>
              </label>
              <label>Neighborhood
                <select value={area} onChange={(event) => setArea(event.target.value)}>
                  <option value="">LA or SFV area</option><option>Los Angeles</option><option>San Fernando Valley</option><option>Other surrounding area</option>
                </select>
              </label>
              <button className="button button-dark" type="button" onClick={() => setMatchMessage(carSize && area ? activeService.next : "Select your vehicle size and service area so we can show the right next step.")}>See the next step <ArrowRight size={18} weight="bold" /></button>
            </div>
          </div>
          {matchMessage && <p className="match-result"><CheckCircle size={20} weight="fill" /> {matchMessage}</p>}
        </div>
      </section>

      <section className="section services" id="services" aria-labelledby="services-heading">
        <div className="section-heading-row">
          <div><p className="kicker">CHOOSE YOUR SERVICE</p><h2 id="services-heading">Care that fits the condition.</h2></div>
          <p>Every vehicle is different. Share a few photos and receive a quote built around your car, condition, and location.</p>
        </div>
        <div className="service-grid">
          <article className="service-card image-card">
            <img src="/assets/black-sedan-street.jpg" alt="Glossy dark vehicle freshly detailed outdoors." />
            <div><p className="card-number">01 / RESET</p><h3>Standard Wash</h3><p>A thorough, value-focused clean to keep your vehicle looking its best.</p><button className="underlined-action" type="button" onClick={() => chooseService("Standard Wash")}>Ask about a Standard Wash <ArrowRight size={17} weight="bold" /></button></div>
          </article>
          <article className="service-card image-card">
            <img src="/assets/lexus-detail.jpg" alt="Clean red leather vehicle interior." />
            <div><p className="card-number">02 / REFRESH</p><h3>Full Detail</h3><p>A comprehensive interior and exterior detail for a deeper, complete refresh.</p><button className="underlined-action" type="button" onClick={() => chooseService("Full Detail")}>Start with a Full Detail <ArrowRight size={17} weight="bold" /></button></div>
          </article>
          <article className="service-card maintenance-card">
            <p className="card-number">03 / KEEP IT CLEAN</p><h3>Biweekly Maintenance</h3>
            <p className="maintenance-note">For returning customers after a completed Standard Wash or Full Detail.</p>
            <dl><div><dt>Sedan</dt><dd>$60</dd></div><div><dt>Midsize</dt><dd>$80</dd></div><div><dt>Large / 3-row</dt><dd>$100+</dd></div></dl>
            <button className="button button-outline" type="button" onClick={() => chooseService("Biweekly Maintenance")}>I’m a returning client <ArrowRight size={18} weight="bold" /></button>
          </article>
        </div>
      </section>

      <section className="section work-section" id="work" aria-labelledby="work-heading">
        <div className="work-header"><div><p className="kicker">REAL WORK, ON LOCATION</p><h2 id="work-heading">The finish is in the details.</h2></div><a href="https://www.instagram.com/azautospa_la/" target="_blank" rel="noreferrer" className="text-action"><Images size={20} weight="bold" /> See more on Instagram</a></div>
        <div className="work-tabs" role="tablist" aria-label="AZ Auto Spa gallery">
          {work.map((item, index) => <button key={item.key} role="tab" type="button" aria-selected={activeWork === index} className={activeWork === index ? "active" : ""} onClick={() => setActiveWork(index)}>{item.label}</button>)}
        </div>
        <figure className="feature-work">
          <img src={work[activeWork].image} alt={work[activeWork].alt} />
          <figcaption><span>AZ AUTO SPA / {work[activeWork].label.toUpperCase()}</span><h3>{work[activeWork].title}</h3></figcaption>
        </figure>
      </section>

      <section className="section quote-and-faq" id="quote">
        <form className="quote-card" onSubmit={submitQuote} noValidate>
          <div className="quote-copy"><p className="kicker">GET A CLEAR QUOTE</p><h2>Tell us about your vehicle.</h2><p>Andrew personally follows up after reviewing your details, photos, service preference, and location.</p><div className="quote-assurance"><Drop size={20} weight="light" /><span>AZ Auto Spa brings its own water and power.</span></div></div>
          <div className="quote-form">
            <div className="form-grid">
              <label>Name <b>*</b><input value={form.name} onChange={(event) => updateForm("name", event.target.value)} placeholder="Your name" autoComplete="name" /></label>
              <label>Phone <b>*</b><input value={form.phone} onChange={(event) => updateForm("phone", event.target.value)} placeholder="(323) 000-0000" autoComplete="tel" inputMode="tel" /></label>
              <label className="wide">Car year / make / model <b>*</b><input value={form.vehicle} onChange={(event) => updateForm("vehicle", event.target.value)} placeholder="e.g., 2022 Toyota 4Runner" /></label>
              <label>Neighborhood / city <b>*</b><input value={form.city} onChange={(event) => updateForm("city", event.target.value)} placeholder="e.g., Sherman Oaks" /></label>
              <label>Vehicle condition <b>*</b><select value={form.condition} onChange={(event) => updateForm("condition", event.target.value)}><option value="">Select condition</option><option>Light maintenance</option><option>Needs a deeper refresh</option><option>Heavy interior cleanup</option><option>Not sure — please advise</option></select></label>
              <label className="wide">Service preference <select value={form.service} onChange={(event) => updateForm("service", event.target.value)}><option>Standard Wash</option><option>Full Detail</option><option>Biweekly Maintenance</option><option>Not sure — please recommend</option></select></label>
            </div>
            <fieldset className="availability"><legend>Preferred time <b>*</b></legend>{["Flexible", "Morning", "Afternoon", "Evening"].map((time) => <button key={time} type="button" className={form.availability === time ? "selected" : ""} onClick={() => updateForm("availability", time)}>{time}</button>)}</fieldset>
            <div className="upload-field">
              <div><Camera size={22} weight="light" /><span><strong>Add vehicle photos</strong><small>Exterior and interior help us give a more accurate quote. Up to 4 images.</small></span></div>
              <label className="upload-trigger">Choose photos<input type="file" accept="image/*" multiple onChange={handleFiles} /></label>
            </div>
            {files.length > 0 && <div className="previews" aria-label="Selected image previews">{files.map((file) => <figure key={file.name}><img src={file.preview} alt={file.name} /><button type="button" onClick={() => removeFile(file.name)} aria-label={`Remove ${file.name}`}><X size={16} weight="bold" /></button></figure>)}</div>}
            <label className="workspace-check"><input type="checkbox" checked={form.workspace} onChange={(event) => updateForm("workspace", event.target.checked)} /><span>I confirm there’s a permitted, off-street workspace (driveway, garage, or private lot) where the service can be performed. <b>*</b></span></label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button-gold submit-button" type="submit">Prepare quote request <ArrowRight size={19} weight="bold" /></button>
            {submitted && <aside className="success-card" aria-live="polite"><CheckCircle size={30} weight="fill" /><div><strong>Your quote request is ready to send.</strong><p>Choose text or email. If you selected photos, attach those files to the message.</p></div><div className="success-actions"><a href={`sms:+13238334111?body=${encodeURIComponent(`Hi Andrew — I’d like a quote for my ${form.vehicle} in ${form.city}. Service: ${form.service}.`)}`}><Phone size={18} weight="bold" /> Text Andrew</a><a href={`mailto:azautospa.contact@gmail.com?subject=${encodeURIComponent(`AZ Auto Spa quote request — ${form.vehicle}`)}&body=${encodeURIComponent(emailBody)}`}><EnvelopeSimple size={18} weight="bold" /> Email details</a></div></aside>}
          </div>
        </form>
        <aside className="faq-panel" id="how-it-works">
          <p className="kicker">WHAT HAPPENS NEXT</p><h2>Simple, personal, and clear.</h2>
          {["We review your details.", "We confirm the service details.", "You’re all set."].map((title, index) => <div className="accordion" key={title}><button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}><span>{index + 1}</span>{title}{openFaq === index ? <CaretUp size={19} weight="bold" /> : <CaretDown size={19} weight="bold" />}</button>{openFaq === index && <p>{index === 0 ? "We look at your vehicle, photos, service preference, and location to understand what the job needs." : index === 1 ? "Andrew follows up with the recommended service and a clear quote before anything is booked." : "Once the quote is confirmed, you’ll coordinate a service time and keep your vehicle parked for the visit."}</p>}</div>)}
          <div className="faq-footer"><Lightning size={22} weight="light" /><span>Bring the space. AZ Auto Spa brings the water and power.</span></div>
        </aside>
      </section>

      <footer className="site-footer"><a className="footer-brand" href="#top"><img src="/assets/az-auto-spa-mark.jpg" alt="AZ Auto Spa" /><span className="brand-name"><b>AZ</b><small>AUTO SPA</small></span></a><p>Owner-operated mobile detailing for Los Angeles, the San Fernando Valley &amp; surrounding areas.</p><div><a href="tel:+13238334111">(323) 833-4111</a><a href="mailto:azautospa.contact@gmail.com">azautospa.contact@gmail.com</a><a href="https://www.instagram.com/azautospa_la/" target="_blank" rel="noreferrer">Instagram</a></div></footer>

      <div className="mobile-bar"><a href="tel:+13238334111"><Phone size={19} weight="fill" /> Call / text</a><button type="button" onClick={() => scrollToId("quote")}>Request a quote <ArrowRight size={18} weight="bold" /></button></div>
    </main>
  );
}
