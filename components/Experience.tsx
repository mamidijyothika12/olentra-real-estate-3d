"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";

const BuildingScene = dynamic(() => import("./BuildingScene"), { ssr: false });
const Panorama = dynamic(() => import("./Panorama"), { ssr: false });

type Apartment = { id: string; type: string; area: string; beds: number; baths: number; balconies: number; status: string };
const apartments: Apartment[] = [
  { id: "A-1001", type: "Three Bed Corner", area: "1,840 sq.ft.", beds: 3, baths: 3, balconies: 2, status: "Available" },
  { id: "A-1002", type: "Two Bed Residence", area: "1,320 sq.ft.", beds: 2, baths: 2, balconies: 1, status: "Available" },
  { id: "A-1003", type: "Three Bed Sky Home", area: "1,960 sq.ft.", beds: 3, baths: 3, balconies: 2, status: "Reserved" },
];

export default function Experience() {
  const [floor, setFloor] = useState(10);
  const [selected, setSelected] = useState(apartments[0]);
  const [room, setRoom] = useState<"living" | "bedroom">("living");
  const [modal, setModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const levels = useMemo(() => Array.from({ length: 18 }, (_, i) => 18 - i), []);

  async function book(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setLoading(true); setError(""); setSubmitted(false);
    const formElement = e.currentTarget;
    const form = new FormData(formElement);
    const payload = Object.fromEntries(form.entries());
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001"}/api/viewing`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to send your request.");
      setSubmitted(true); formElement.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally { setLoading(false); }
  }

  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#"><span className="brand-mark">A</span><span>AURELIA<small>RESIDENCES</small></span></a>
        <div className="nav-links"><a href="#discover">Discover</a><a href="#residences">Residences</a><a href="#tour">Virtual tour</a><a href="#contact">Contact</a></div>
        <button className="nav-cta" onClick={() => setModal(true)}>Book a viewing <span>↗</span></button>
      </nav>

      <section className="hero" id="discover">
        <div className="hero-copy">
          <p className="eyebrow"><span /> A NEW ADDRESS FOR EXTRAORDINARY LIVING</p>
          <h1>Life, elevated<br/><i>by design.</i></h1>
          <p className="hero-sub">A considered collection of residences, where architecture, nature and the art of living meet.</p>
          <div className="hero-actions"><a className="button-light" href="#residences">Explore residences <span>↓</span></a><span className="hero-note">HYDERABAD · INDIA</span></div>
        </div>
        <div className="scene-wrap"><BuildingScene floor={floor} onFloorSelect={setFloor}/><div className="scene-hint">↔ DRAG TO EXPLORE · SCROLL TO ZOOM</div></div>
        <div className="hero-index"><span>01</span><span className="index-line"/><span>03</span></div>
        <div className="hero-bottom"><span>CRAFTED FOR THE EXCEPTIONAL</span><span>17° 26' N &nbsp; 78° 22' E</span></div>
      </section>

      <section className="intro section-pad">
        <p className="eyebrow dark">THE AURELIA PROMISE</p>
        <h2>A quieter kind of<br/><i>extraordinary.</i></h2>
        <p className="intro-text">Thoughtful spaces. Timeless materials. A sense of calm in every detail. Aurelia is a private world designed around the way you want to live.</p>
        <div className="stats"><div><strong>2</strong><span>ICONIC TOWERS</span></div><div><strong>18</strong><span>CURATED LEVELS</span></div><div><strong>360°</strong><span>ROOM EXPERIENCES</span></div><div><strong>01</strong><span>EXCEPTIONAL ADDRESS</span></div></div>
      </section>

      <section className="residences section-pad" id="residences">
        <div className="section-heading"><div><p className="eyebrow">FIND YOUR PERSPECTIVE</p><h2>Explore the <i>residences.</i></h2></div><p>Select a level to illuminate its position within the building, then discover the homes within.</p></div>
        <div className="explorer">
          <aside className="floor-list"><span className="small-label">SELECT A LEVEL</span><div className="levels">{levels.map(n => <button key={n} className={floor === n ? "level active" : "level"} onClick={() => setFloor(n)}><span>{String(n).padStart(2,"0")}</span>{floor === n && <span className="level-name">LEVEL {n}</span>}</button>)}</div><p className="floor-caption">18 LEVELS<br/>A HIGHER STANDARD</p></aside>
          <div className="floor-stage"><div className="floor-stage-top"><span>RESIDENCE COLLECTION</span><span>LEVEL {String(floor).padStart(2,"0")} / 18</span></div><BuildingScene floor={floor} onFloorSelect={setFloor} compact/><div className="floor-stage-bottom"><div><p className="eyebrow dark">YOUR SPACE IN THE SKY</p><h3>Level {floor}</h3><p>Elevated outlooks. Considered layouts. A place to call your own.</p></div><a className="text-link" href="#apartments">View residences ↗</a></div></div>
        </div>
      </section>

      <section className="apartments section-pad" id="apartments">
        <div className="section-heading"><div><p className="eyebrow dark">THE COLLECTION · LEVEL {floor}</p><h2>Homes with <i>character.</i></h2></div><p>Explore a selection of thoughtfully planned residences. Select a home to view its details and indicative plan.</p></div>
        <div className="apartment-layout"><div className="apartment-list">{apartments.map(a => <button key={a.id} onClick={() => setSelected(a)} className={selected.id === a.id ? "apartment-row chosen" : "apartment-row"}><span className="apt-id">{a.id}</span><span className="apt-type">{a.type}<small>{a.area}</small></span><span className={a.status === "Available" ? "status" : "status reserved"}>{a.status}</span><span>↗</span></button>)}</div>
          <div className="apt-detail"><div className="plan-label">ILLUSTRATIVE RESIDENCE PLAN <span>{selected.id}</span></div><svg className="floorplan" viewBox="0 0 500 330" role="img" aria-label="Illustrative apartment floor plan"><rect x="50" y="35" width="400" height="260" fill="#f3f0e8" stroke="#343a33" strokeWidth="5"/><path d="M50 165H450 M245 35V165 M245 165V295 M350 165V295 M50 165V295" fill="none" stroke="#343a33" strokeWidth="4"/><path d="M245 35H450 M350 165V295" fill="none" stroke="#343a33" strokeWidth="2"/><g fill="#6c7669" fontSize="12" textAnchor="middle"><text x="145" y="95">LIVING</text><text x="345" y="95">BEDROOM 01</text><text x="145" y="230">KITCHEN</text><text x="295" y="230">BEDROOM 02</text><text x="400" y="230">BEDROOM 03</text></g><g stroke="#a8ad9f" strokeWidth="3"><path d="M80 165v-25h45v25 M270 165v-25h45v25 M350 195h-25v35h25"/></g></svg><div className="apt-numbers"><div><strong>{selected.area}</strong><span>AREA</span></div><div><strong>{selected.beds}</strong><span>BEDROOMS</span></div><div><strong>{selected.baths}</strong><span>BATHROOMS</span></div><div><strong>{selected.balconies}</strong><span>BALCONIES</span></div></div><button className="button-dark" onClick={() => setModal(true)}>Enquire about this residence ↗</button></div></div>
      </section>

      <section className="tour section-pad" id="tour">
        <div className="section-heading"><div><p className="eyebrow">STEP INSIDE</p><h2>Feel at <i>home.</i></h2></div><p>Take a moment to look around. Drag the view to explore the atmosphere of each space.</p></div>
        <div className="tour-tabs"><button className={room === "living" ? "tour-tab selected" : "tour-tab"} onClick={() => setRoom("living")}>01 &nbsp; Living + Kitchen</button><button className={room === "bedroom" ? "tour-tab selected" : "tour-tab"} onClick={() => setRoom("bedroom")}>02 &nbsp; Principal Bedroom</button></div>
        <Panorama room={room}/>
        <p className="panorama-note">360° EXPERIENCE · DRAG TO LOOK AROUND · PANORAMA ASSETS CAN BE REPLACED WITH LICENSED EQUIRECTANGULAR PHOTOGRAPHY</p>
      </section>

      <section className="contact section-pad" id="contact">
        <div><p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p><h2>Make room for<br/><i>something more.</i></h2><p className="contact-copy">Arrange a private viewing and discover the details that make Aurelia exceptional.</p><div className="contact-meta"><span>PRIVATE VIEWINGS</span><strong>By appointment</strong><span>LOCATION</span><strong>Hyderabad, India</strong></div></div>
        <form className="booking-form" onSubmit={book}><p className="eyebrow">BOOK A PRIVATE VIEWING</p><label>Your name<input name="name" required minLength={2} placeholder="Full name"/></label><div className="form-pair"><label>Email address<input name="email" type="email" required placeholder="you@example.com"/></label><label>Phone number<input name="phone" type="tel" required pattern="[+0-9 ()-]{8,20}" placeholder="+91 98765 43210"/></label></div><label>Preferred date<input name="date" type="date" required min={new Date().toISOString().split("T")[0]}/></label><label>Message<textarea name="message" rows={3} placeholder="Tell us what you're looking for..."/></label><button className="button-light submit" disabled={loading}>{loading ? "Sending request…" : "Request a viewing ↗"}</button>{submitted && <p className="form-success">Thank you. Your viewing request has been sent.</p>}{error && <p className="form-error">{error}</p>}</form>
      </section>
      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">A</span><span>AURELIA<small>RESIDENCES</small></span></a><span>AN ADDRESS ABOVE THE ORDINARY</span><span>© 2026 AURELIA RESIDENCES</span></footer>

      {modal && <div className="modal-backdrop" onClick={() => setModal(false)}><div className="modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setModal(false)}>×</button><p className="eyebrow dark">AURELIA RESIDENCES</p><h2>Arrange your <i>private viewing.</i></h2><p>Share your details in the enquiry form below and our team will be in touch.</p><button className="button-dark" onClick={() => {setModal(false); document.getElementById("contact")?.scrollIntoView({behavior:"smooth"});}}>Continue to enquiry ↘</button></div></div>}
    </main>
  );
}
