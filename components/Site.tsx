"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import {
  classPasses,
  classStyles,
  faqs,
  navigation,
  reviews,
  teachers,
  timetable,
  type SectionId,
} from "@/lib/content";
import { SceneFrame } from "./SceneFrame";

function Brand({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className={`brand ${inverted ? "brand-inverted" : ""}`}>
      <svg viewBox="0 0 44 28" aria-hidden="true">
        <path d="M6 23h32M10 18h24M22 3v6M9 8l5 5M35 8l-5 5M3 15l7 2M41 15l-7 2" />
        <path d="M13 18a9 9 0 0 1 18 0" />
      </svg>
      <span>Gili Yoga</span>
    </span>
  );
}

export function Site() {
  const headerRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const touchStart = useRef<number | null>(null);
  const [active, setActive] = useState<SectionId>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [classView, setClassView] = useState<"visit" | "timetable" | "passes">("visit");
  const [selectedPass, setSelectedPass] = useState(0);
  const [selectedStyle, setSelectedStyle] = useState(0);
  const [selectedTeacher, setSelectedTeacher] = useState(0);
  const [fullBio, setFullBio] = useState(false);
  const [selectedStay, setSelectedStay] = useState(0);
  const [selectedReview, setSelectedReview] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = document.documentElement;
    const header = headerRef.current;
    const footer = footerRef.current;
    if (!header || !footer) return;
    const measure = () => {
      root.style.setProperty("--header-h", `${header.getBoundingClientRect().height}px`);
      root.style.setProperty("--footer-h", `${footer.getBoundingClientRect().height}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    observer.observe(footer);
    document.fonts.ready.then(measure);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const scrollToSection = useCallback((id: SectionId, immediate = false) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: immediate || reducedMotion ? "auto" : "smooth", block: "start" });
    setActive(id);
    if (window.location.hash !== `#${id}`) window.history.pushState(null, "", `#${id}`);
  }, [reducedMotion]);

  const handleAnchor = useCallback((event: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    event.preventDefault();
    setMenuOpen(false);
    document.body.style.overflow = "";
    requestAnimationFrame(() => scrollToSection(id));
  }, [scrollToSection]);

  useEffect(() => {
    const initial = window.location.hash.slice(1) as SectionId;
    if (navigation.some((item) => item.id === initial)) {
      document.fonts.ready.then(() => requestAnimationFrame(() => scrollToSection(initial, true)));
    }
    const onPopState = () => {
      const id = window.location.hash.slice(1) as SectionId;
      if (navigation.some((item) => item.id === id)) scrollToSection(id, true);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [scrollToSection]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const offset = headerRef.current?.getBoundingClientRect().height ?? 72;
        const current = navigation.find((item) => {
          const section = document.getElementById(item.id);
          if (!section) return false;
          const rect = section.getBoundingClientRect();
          return rect.top <= offset + 8 && rect.bottom > offset + 8;
        });
        if (current) setActive((previous) => previous === current.id ? previous : current.id);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const selectTeacher = (index: number) => {
    setSelectedTeacher(index);
    setFullBio(false);
  };
  const selectReview = (index: number) => setSelectedReview((index + reviews.length) % reviews.length);

  const stayDetails = [
    { title: "Nine boutique bungalows", text: "Plan your escape to our perfect little island in one of nine boutique grass-roof bungalows. Your room sits inside the tropical Yoga Garden, with the pool and yoga shalas just steps away.", image: "/media/bungalow.webp" },
    { title: "A 25-metre pool", text: "Cool off in the 25-metre pool on site, then step out to tropical coral reefs, amazing cafes and restaurants. Everything you need for an easy island day is close by.", image: "/media/pool.webp" },
    { title: "Two dedicated yoga shalas", text: "Move, breathe and rest in two dedicated yoga shalas tucked into Gili Trawangan’s original yoga oasis. Daily classes welcome complete beginners and experienced yogis alike.", image: "/media/shala.webp" },
  ];
  const teacherFocus = [
    ["Mindful movement", "Breathwork", "Nervous system regulation", "Deep relaxation"],
    ["Traditional asanas", "Longer-held poses", "Accessible practice", "Grounding breath"],
  ];

  return (
    <>
      <a className="skip-link" href="#home">Skip to content</a>
      <header ref={headerRef} className="site-header">
        <a href="#home" className="header-brand" aria-label="Gili Yoga home" onClick={(event) => handleAnchor(event, "home")}><Brand /></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={active === item.id ? "active" : ""} aria-current={active === item.id ? "location" : undefined} onClick={(event) => handleAnchor(event, item.id)}>{item.label}</a>
          ))}
        </nav>
        <button type="button" className="menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reducedMotion ? { opacity: 1 } : { opacity: 0 }} transition={{ duration: 0.2 }}>
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`} className={active === item.id ? "active" : ""} onClick={(event) => handleAnchor(event, item.id)}><span>{item.label}</span><ArrowRight aria-hidden="true" /></a>
            ))}
          </motion.nav>
        ) : null}
      </AnimatePresence>

      <main>
        <section id="home" className="section-frame home-section" aria-labelledby="home-title">
          <div className="section-shell home-layout">
            <div className="hero-copy">
              <h1 id="home-title">Awaken in<br /><em>paradise</em></h1>
              <p>Relax &amp; restore with daily yoga classes and boutique accommodation in Gili Trawangan’s original yoga oasis.</p>
              <div className="button-row">
                <a href="#classes" className="button button-light" onClick={(event) => handleAnchor(event, "classes")}>Explore classes <ArrowRight aria-hidden="true" /></a>
                <a href="#stay" className="text-link" onClick={(event) => handleAnchor(event, "stay")}>Stay with us <ArrowRight aria-hidden="true" /></a>
              </div>
              <div className="hero-essentials">
                <span>Daily yoga classes</span><span>All levels welcome</span><span>Gili Trawangan</span>
              </div>
            </div>
            <SceneFrame variant="home" image="/media/garden.webp" imageAlt="Gili Yoga’s tropical garden shala" className="hero-scene" />
            <aside className="hero-booking">
              <strong>200k</strong>
              <span>IDR per person</span>
              <p>No advance booking needed for daily classes. Sign in at the front office 10 minutes before class.</p>
              <a href="#classes" onClick={(event) => handleAnchor(event, "classes")}>Plan your visit <ArrowRight aria-hidden="true" /></a>
            </aside>
          </div>
        </section>

        <section id="classes" className="section-frame classes-section" aria-labelledby="classes-title">
          <div className="section-shell classes-layout">
            <SceneFrame variant="classes" image="/media/garden.webp" imageAlt="Entrance to the tropical yoga garden" selected={selectedPass} onSelect={(index) => { setSelectedPass(index); setClassView("passes"); }} />
            <div className="section-panel classes-panel">
              <div className="section-heading-row">
                <h2 id="classes-title">Daily classes</h2>
                <p>Move, breathe and rest in our garden shalas. Every level is welcome.</p>
              </div>
              <div className="segmented-control" role="tablist" aria-label="Class information">
                {(["visit", "timetable", "passes"] as const).map((view) => (
                  <button key={view} type="button" role="tab" aria-selected={classView === view} className={classView === view ? "selected" : ""} onClick={() => setClassView(view)}>
                    {view === "visit" ? "Plan your visit" : view === "timetable" ? "Timetable" : "Class passes"}
                  </button>
                ))}
              </div>
              <div className="class-view" role="tabpanel">
                {classView === "visit" ? (
                  <div className="visit-grid">
                    <div className="drop-price"><strong>200k</strong><span>IDR per person</span></div>
                    <ul className="check-list">
                      <li><Check aria-hidden="true" />All levels are welcome</li>
                      <li><Check aria-hidden="true" />No advance booking required</li>
                      <li><Check aria-hidden="true" />Sign in 10 minutes before class</li>
                      <li><Check aria-hidden="true" />Mats, blocks, bolsters &amp; straps provided</li>
                      <li><Check aria-hidden="true" />Cash &amp; card accepted</li>
                    </ul>
                    <p className="location-note"><MapPin aria-hidden="true" />Behind Freedive Gili, next to Banyan Tree Cafe.</p>
                    <div className="visit-schedule">
                      <div><strong>8:30 am</strong><span>Sunrise Flow, Monday to Saturday</span></div>
                      <div><strong>5 pm</strong><span>Vinyasa, Yin and Hatha through the week</span></div>
                    </div>
                  </div>
                ) : null}
                {classView === "timetable" ? (
                  <div className="timetable-wrap">
                    <div className="schedule-times"><span>8:30 am · 60 mins</span><span>5 pm · 60 mins</span></div>
                    <table>
                      <caption className="sr-only">Weekly class timetable</caption>
                      <thead><tr><th>Day</th><th>Morning</th><th>Evening</th></tr></thead>
                      <tbody>{timetable.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                ) : null}
                {classView === "passes" ? (
                  <div className="passes-view">
                    <div className="pass-grid">
                      {classPasses.map((item, index) => (
                        <button type="button" key={item.id} className={selectedPass === index ? "selected" : ""} aria-pressed={selectedPass === index} onClick={() => setSelectedPass(index)}>{item.name}</button>
                      ))}
                    </div>
                    <div className="selected-pass" aria-live="polite">
                      <span>{classPasses[selectedPass].name}</span><strong>{classPasses[selectedPass].price}</strong><p>{classPasses[selectedPass].note}</p>
                    </div>
                  </div>
                ) : null}
              </div>
              <div className="class-photo-note">
                <span className="class-photo"><Image src="/media/shala.webp" alt="The warmly lit Yoga Garden shala" fill sizes="180px" /></span>
                <div><strong>Your garden studio</strong><p>Arrive, settle onto your mat and begin quietly. Classes end with a few minutes of rest in savasana.</p></div>
              </div>
              <div className="class-essentials">
                <div><strong>Private practice</strong><p>One-to-four guests, tailored to your experience. Arrange at least one day ahead.</p></div>
                <div><strong>What to bring</strong><p>A small towel and reusable bottle. Filtered water is available.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="class-styles" className="section-frame styles-section" aria-labelledby="styles-title">
          <div className="section-shell styles-layout">
            <div className="section-heading-row styles-heading">
              <h2 id="styles-title">Our class styles</h2>
              <p>Choose the pace and intensity that feels right for you.</p>
            </div>
            <SceneFrame variant="styles" image="/media/hero-shala.webp" imageAlt="Yoga practice in the shala" selected={selectedStyle} />
            <div className="style-matrix" role="tablist" aria-label="Class styles">
              {classStyles.map((style, index) => (
                <button key={style.name} type="button" role="tab" aria-selected={selectedStyle === index} className={selectedStyle === index ? "selected" : ""} onClick={() => setSelectedStyle(index)}>
                  <span className="style-card-title">{style.name}<ArrowRight aria-hidden="true" /></span>
                  <span className="style-card-image"><Image src={["/media/hero-shala.webp", "/media/stay.webp", "/media/jenny.webp", "/media/garden.webp"][index]} alt="" fill sizes="110px" /></span>
                  <span className="style-card-copy">{style.summary}</span>
                  <span className="style-card-copy style-card-detail">{style.detail}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="teachers" className="section-frame teachers-section" aria-labelledby="teachers-title">
          <div className="section-shell teachers-layout">
            <div className="teachers-visual">
              <h2 id="teachers-title">Meet your teachers</h2>
              <SceneFrame variant="teachers" image={teachers[selectedTeacher].image} imageAlt={teachers[selectedTeacher].alt} selected={selectedTeacher} />
            </div>
            <div className="teacher-workspace">
              <div className="teacher-tabs" role="tablist" aria-label="Teachers">
                {teachers.map((teacher, index) => (
                  <button key={teacher.name} type="button" role="tab" aria-selected={selectedTeacher === index} className={selectedTeacher === index ? "selected" : ""} onClick={() => selectTeacher(index)}>
                    <span className="portrait-dot"><Image src={teacher.image} alt="" fill sizes="64px" /></span><span>{teacher.name}</span><ArrowRight aria-hidden="true" />
                  </button>
                ))}
              </div>
              <div className="teacher-copy" role="tabpanel">
                <h3>{teachers[selectedTeacher].name}</h3>
                <p className="teacher-intro">{teachers[selectedTeacher].short}</p>
                <div className={`teacher-bio ${fullBio ? "expanded" : ""}`}>
                  {fullBio ? teachers[selectedTeacher].bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>) : teachers[selectedTeacher].bio.slice(0, 2).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
                <button type="button" className="text-link" onClick={() => setFullBio((open) => !open)} aria-expanded={fullBio}>{fullBio ? "Show less" : "Read full biography"}<ChevronDown aria-hidden="true" /></button>
              </div>
              <blockquote className="teacher-quote">
                {selectedTeacher === 0 ? "“Yoga isn’t about how flexible you are, but how you feel when you leave the room.”" : "“Yoga should be simple, inclusive, and a way for anyone to connect with themselves.”"}
              </blockquote>
              <div className="teacher-focus" aria-label={`${teachers[selectedTeacher].name}’s teaching focus`}>
                {teacherFocus[selectedTeacher].map((item) => <span key={item}><Check aria-hidden="true" />{item}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section id="stay" className="section-frame stay-section" aria-labelledby="stay-title">
          <div className="section-shell stay-layout">
            <SceneFrame variant="stay" image="/media/garden.webp" imageAlt="The tropical Yoga Garden and its grass-roof shala" selected={selectedStay} onSelect={setSelectedStay} />
            <div className="section-panel stay-panel">
              <div className="section-heading-row">
                <h2 id="stay-title">Stay in the<br /><em>Yoga Garden</em></h2>
                <p>A small island stay with everything close by.</p>
              </div>
              <div className="stay-selector" role="tablist" aria-label="Explore the Yoga Garden">
                {stayDetails.map((item, index) => (
                  <button key={item.title} type="button" role="tab" aria-selected={selectedStay === index} className={selectedStay === index ? "selected" : ""} onClick={() => setSelectedStay(index)}>
                    <span className="stay-thumb"><Image src={item.image} alt="" fill sizes="72px" /></span>
                    <span>{["Bungalows", "Pool", "Yoga shalas"][index]}</span>
                  </button>
                ))}
              </div>
              <div className="stay-detail" role="tabpanel"><h3>{stayDetails[selectedStay].title}</h3><p>{stayDetails[selectedStay].text}</p></div>
              <ul className="stay-facts">
                <li>Nine grass-roof bungalows</li><li>25-metre pool on site</li><li>Two dedicated yoga shalas</li><li>Coral reefs and cafes nearby</li>
              </ul>
              <div className="stay-gallery">
                <figure><span><Image src="/media/bungalow.webp" alt="Grass-roof bungalow terrace" fill sizes="360px" /></span><figcaption>Garden bungalows</figcaption></figure>
                <figure><span><Image src="/media/pool.webp" alt="The pool and coastline from above" fill sizes="360px" /></span><figcaption>Pool and island surroundings</figcaption></figure>
              </div>
              <a className="button button-primary" href="mailto:info@giliyoga.com">Booking enquiries <Mail aria-hidden="true" /></a>
              <span className="email-note">info@giliyoga.com</span>
            </div>
          </div>
        </section>

        <section id="reviews" className="section-frame reviews-section" aria-labelledby="reviews-title">
          <div className="section-shell reviews-layout">
            <div className="reviews-scene-wrap">
              <h2 id="reviews-title">Kind words</h2>
              <SceneFrame variant="reviews" image="/media/stay.webp" imageAlt="Yoga beside the ocean on Gili Trawangan" selected={selectedReview} />
            </div>
            <div className="review-content">
              <div className="quote-mark" aria-hidden="true">“</div>
              <div onTouchStart={(event) => { touchStart.current = event.changedTouches[0].clientX; }} onTouchEnd={(event) => {
                if (touchStart.current === null) return;
                const distance = event.changedTouches[0].clientX - touchStart.current;
                if (Math.abs(distance) > 45) selectReview(selectedReview + (distance < 0 ? 1 : -1));
                touchStart.current = null;
              }}>
                <blockquote className={reviews[selectedReview].quote.length > 220 ? "long" : ""} aria-live="polite">
                  <p>“{reviews[selectedReview].quote}”</p><footer>— {reviews[selectedReview].name}</footer>
                </blockquote>
              </div>
              <div className="review-controls">
                <button type="button" aria-label="Previous review" onClick={() => selectReview(selectedReview - 1)}><ChevronLeft aria-hidden="true" /></button>
                <div className="reviewer-list" aria-label="Choose a review">
                  {reviews.map((review, index) => <button key={review.name} type="button" className={selectedReview === index ? "selected" : ""} aria-pressed={selectedReview === index} onClick={() => selectReview(index)}>{review.name}</button>)}
                </div>
                <button type="button" aria-label="Next review" onClick={() => selectReview(selectedReview + 1)}><ChevronRight aria-hidden="true" /></button>
              </div>
              <button type="button" className="review-next" onClick={() => selectReview(selectedReview + 1)}>
                <span>Read {reviews[(selectedReview + 1) % reviews.length].name} next <ArrowRight aria-hidden="true" /></span>
                <span className="review-next-copy">“{reviews[(selectedReview + 1) % reviews.length].quote.slice(0, 125)}…”</span>
              </button>
            </div>
          </div>
        </section>

        <section id="faq" className="section-frame faq-section" aria-labelledby="faq-title">
          <div className="section-shell faq-layout">
            <div className="faq-scene-wrap">
              <h2 id="faq-title">Ask us…</h2>
              <SceneFrame variant="faq" image="/media/class-space.webp" imageAlt="Tropical leaves in the yoga garden" selected={Math.max(openFaq, 0)} onSelect={setOpenFaq} />
              <div className="faq-support"><strong>Private classes &amp; groups</strong><p>Customised sessions for up to four guests, or ask us for a group quote.</p><a href="mailto:info@giliyoga.com">info@giliyoga.com <ArrowRight aria-hidden="true" /></a></div>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => {
                const open = openFaq === index;
                return (
                  <div className={`faq-item ${open ? "open" : ""}`} key={faq.question}>
                    <h3><button type="button" aria-expanded={open} aria-controls={`faq-answer-${index}`} onClick={() => setOpenFaq(open ? -1 : index)}><span>{faq.question}</span><ChevronDown aria-hidden="true" /></button></h3>
                    <div id={`faq-answer-${index}`} className="faq-answer" hidden={!open}><p>{faq.answer}</p></div>
                  </div>
                );
              })}
              <div className="faq-practice">
                <strong>Your first class</strong>
                <ul>
                  <li>Tell the teacher about any injuries before you begin.</li>
                  <li>Rest whenever you need and focus on your own breath.</li>
                  <li>Finish with a few quiet minutes of savasana.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section-frame contact-section" aria-labelledby="contact-title">
          <div className="section-shell contact-layout">
            <div className="contact-copy">
              <h2 id="contact-title">Find your way<br /><em>to the garden</em></h2>
              <p><MapPin aria-hidden="true" />Behind Freedive Gili, next to The Banyan Tree Cafe</p>
              <address>Jalan Pantai, Gili Trawangan,<br />Lombok, Indonesia</address>
              <a href="mailto:info@giliyoga.com" className="contact-email">info@giliyoga.com <ArrowRight aria-hidden="true" /></a>
              <div className="social-links">
                <a href="https://instagram.com/giliyoga" target="_blank" rel="noreferrer"><Instagram aria-hidden="true" />Instagram</a>
                <a href="https://facebook.com/giliyoga" target="_blank" rel="noreferrer"><Facebook aria-hidden="true" />Facebook</a>
              </div>
            </div>
            <SceneFrame variant="contact" image="/media/stay.webp" imageAlt="Yoga beside the ocean on Gili Trawangan" />
            <div className="arrival-guide">
              <div><strong>Regular classes</strong><span>Sign in 10 minutes early</span></div>
              <div><strong>Private classes</strong><span>Arrange at least one day ahead</span></div>
              <div><strong>Equipment</strong><span>Mats, blocks, bolsters and straps provided</span></div>
            </div>
          </div>
        </section>
      </main>

      <footer ref={footerRef} className="site-footer">
        <div className="footer-main">
          <a href="#home" aria-label="Back to Gili Yoga home" onClick={(event) => handleAnchor(event, "home")}><Brand inverted /></a>
          <nav aria-label="Footer navigation">
            <a href="#classes" onClick={(event) => handleAnchor(event, "classes")}>Classes</a>
            <a href="#stay" onClick={(event) => handleAnchor(event, "stay")}>Stay</a>
            <a href="#faq" onClick={(event) => handleAnchor(event, "faq")}>FAQ</a>
            <a href="#contact" onClick={(event) => handleAnchor(event, "contact")}>Contact</a>
          </nav>
          <a className="footer-email" href="mailto:info@giliyoga.com">info@giliyoga.com</a>
        </div>
        <div className="footer-base"><span>Daily yoga in tropical paradise</span><span>© {new Date().getFullYear()} Gili Yoga</span></div>
      </footer>
    </>
  );
}
