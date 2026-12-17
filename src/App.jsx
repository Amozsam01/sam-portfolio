import React, { useEffect, useState } from "react";
import { Routes, Route, Link, NavLink, useLocation, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight, ArrowRight, Menu, X, Sparkles, Globe2, MousePointer2,
  Layers3, Clapperboard, Megaphone, Palette, Code2, Instagram, Linkedin,
  Mail, MoveUpRight, Check, Plus, Minus, Play, ExternalLink
} from "lucide-react";
import { projects, services, testimonials } from "./data";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
};

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location]);
  const links = [
    ["Home", "/"],
    ["Services", "/services"],
    ["Projects", "/projects"],
    ["About", "/#about"]
  ];
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link to="/" className="brand" aria-label="Sam home">
          <span className="brand-mark">S<span>.</span></span>
          <span className="brand-name">sam<span>creative</span></span>
        </Link>
        <nav className={`nav-links ${open ? "is-open" : ""}`}>
          {links.map(([label, to]) => (
            <NavLink key={label} to={to} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
          <Link to="/contact" className="nav-mobile-cta">Let's talk <ArrowUpRight size={15}/></Link>
        </nav>
        <div className="nav-actions">
          <Link to="/contact" className="button button-small button-outline">Let's work together <ArrowUpRight size={15}/></Link>
          <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X/> : <Menu/>}
          </button>
        </div>
      </div>
    </header>
  );
}

function BottomBlur() {
  return <div className="bottom-blur" aria-hidden="true" />;
}

function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <div className="eyebrow"><span className="eyebrow-dot"/>{eyebrow}</div>}
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {action}
    </div>
  );
}

function ProjectCard({ project, index = 0 }) {
  return (
    <Reveal delay={index * 0.07}>
      <Link to={`/projects/${project.id}`} className="project-card">
        <div className="project-image-wrap">
          <img src={project.image} alt={project.title} loading="lazy"/>
          <div className="project-image-overlay"><span>View project <ArrowUpRight size={17}/></span></div>
          <span className="project-index">0{index + 1}</span>
        </div>
        <div className="project-meta">
          <div><span className="project-category">{project.category}</span><h3>{project.title}</h3></div>
          <span className="round-arrow"><ArrowUpRight size={18}/></span>
        </div>
      </Link>
    </Reveal>
  );
}

function Home() {
  const [activeFaq, setActiveFaq] = useState(0);
  const faqs = [
    ["What kind of projects do you take on?", "I work on websites, digital campaigns, brand visuals and AI-assisted video projects. The best starting point is a clear brief and the outcome you want to achieve."],
    ["How does a project usually begin?", "We start with a conversation about your goals, audience, scope and timeline. From there, I outline the recommended direction and next steps."],
    ["Can you handle both design and execution?", "Yes. Depending on the project, I can support the strategy, creative direction, design, implementation and delivery."],
    ["How do I get a quote?", "Send a short description of your project through the contact page. I'll review the scope and follow up with the information needed to define the work."]
  ];

  return (
    <>
      <main>
        <section className="hero section-wrap">
          <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
          <Reveal className="hero-copy">
            <div className="availability"><span className="availability-pulse"/> AVAILABLE FOR SELECT PROJECTS</div>
            <p className="hero-kicker">INDEPENDENT CREATIVE & DIGITAL PARTNER</p>
            <h1>I turn ideas into <span className="gradient-text">digital experiences</span> that move people.</h1>
            <p className="hero-description">I'm Sam, a multidisciplinary creative working across web design, digital marketing, graphic design and AI-powered video production.</p>
            <div className="hero-actions">
              <Link to="/projects" className="button button-primary">Explore my work <ArrowUpRight size={17}/></Link>
              <Link to="/contact" className="button button-ghost">Let's talk <ArrowRight size={17}/></Link>
            </div>
            <div className="hero-footnote"><span className="mini-line"/> Strategy meets creativity. Design meets execution.</div>
          </Reveal>
          <Reveal className="hero-visual" delay={0.15}>
            <div className="hero-orbit orbit-a"/><div className="hero-orbit orbit-b"/>
            <div className="hero-visual-top"><span>SELECTED DISCIPLINES</span><span>01 — 04</span></div>
            <div className="hero-art-grid">
              <div className="hero-art hero-art-main">
                <img src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1100&q=85" alt="Creative design composition"/>
                <div className="art-caption"><span>CREATIVE DIRECTION</span><ArrowUpRight size={17}/></div>
              </div>
              <div className="hero-art hero-art-small">
                <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=85" alt="Website analytics interface"/>
              </div>
              <div className="floating-chip chip-web"><Code2 size={15}/> WEB DESIGN</div>
              <div className="floating-chip chip-ai"><Sparkles size={15}/> AI PRODUCTION</div>
            </div>
            <div className="hero-visual-bottom"><span>DESIGN / BUILD / GROW</span><span className="blue-signal">●</span></div>
          </Reveal>
          <div className="hero-scroll"><span>SCROLL TO EXPLORE</span><div className="scroll-track"><span/></div></div>
        </section>

        <section className="logo-strip">
          <div className="section-wrap strip-inner">
            <span className="strip-label">A CROSS-DISCIPLINARY TOOLKIT</span>
            <div className="tool-list"><span>WORDPRESS</span><span>ELEMENTOR</span><span>META ADS</span><span>CANVA</span><span>AI VIDEO</span><span>CREATIVE STRATEGY</span></div>
          </div>
        </section>

        <section className="section-wrap section-space" id="about">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Creative thinking.<br/><span className="muted-heading">Practical execution.</span></>} />
          <div className="about-grid">
            <Reveal className="about-image">
              <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85" alt="Portrait placeholder"/>
              <div className="image-note"><span className="note-dot"/> INDEPENDENT CREATIVE</div>
            </Reveal>
            <Reveal className="about-content" delay={0.1}>
              <p className="large-copy">I bring design, technology and marketing together to help businesses communicate better and grow with intention.</p>
              <p className="body-copy">My work sits at the intersection of visual creativity and business objectives. From building a website to developing an advertising concept or producing an AI-assisted video, I focus on making every creative decision serve a purpose.</p>
              <div className="skill-pills">{["Web design","Digital strategy","Graphic design","AI video","Creative direction","Content"].map(s=><span key={s}>{s}</span>)}</div>
              <Link to="/contact" className="text-link">A little more about working together <ArrowUpRight size={17}/></Link>
            </Reveal>
          </div>
        </section>

        <section className="section-wrap section-space">
          <SectionHeading eyebrow="WHAT I DO" title={<>A connected set of<br/><span className="muted-heading">creative capabilities.</span></>} description="Different disciplines, one goal: creating work that looks considered and performs with purpose." action={<Link to="/services" className="text-link heading-link">Explore services <ArrowUpRight size={17}/></Link>}/>
          <div className="services-grid">
            {services.map((s,i)=>{
              const Icon=[Globe2,Megaphone,Palette,Clapperboard][i];
              return <Reveal key={s.number} delay={i*.06}><Link to="/services" className="service-card">
                <div className="service-card-top"><span>{s.number}</span><span className="service-icon"><Icon size={21}/></span></div>
                <h3>{s.title}</h3><p>{s.description}</p>
                <div className="service-card-bottom"><span>Explore capability</span><ArrowUpRight size={17}/></div>
              </Link></Reveal>
            })}
          </div>
        </section>

        <section className="section-wrap section-space">
          <SectionHeading eyebrow="SELECTED WORK" title={<>A few things I've<br/><span className="muted-heading">put into the world.</span></>} description="A selection of creative projects across digital experiences, campaigns and visual storytelling." action={<Link to="/projects" className="text-link heading-link">All projects <ArrowUpRight size={17}/></Link>}/>
          <div className="projects-grid">
            {projects.slice(0,4).map((p,i)=><ProjectCard key={p.id} project={p} index={i}/>)}
          </div>
        </section>

        <section className="process-section section-space">
          <div className="section-wrap">
            <SectionHeading eyebrow="HOW I WORK" title={<>A clear process.<br/><span className="muted-heading">Better outcomes.</span></>} description="Good work comes from asking the right questions, building with intention and staying aligned from start to finish."/>
            <div className="process-grid">
              {[
                ["01","Discover","Understand the business, audience, goals and real problem to solve."],
                ["02","Define","Shape the strategy, creative direction, scope and deliverables."],
                ["03","Create","Design, build and produce with feedback at the right moments."],
                ["04","Deliver","Refine, launch and hand over work that's ready to use."]
              ].map(([n,t,d],i)=><Reveal key={n} delay={i*.08}><div className="process-step"><span className="process-number">{n}</span><div className="process-line"/><h3>{t}</h3><p>{d}</p></div></Reveal>)}
            </div>
          </div>
        </section>

        <section className="section-wrap section-space">
          <SectionHeading eyebrow="WHY WORK TOGETHER" title={<>More than good-looking<br/><span className="muted-heading">creative work.</span></>}/>
          <div className="value-grid">
            <Reveal><div className="value-card value-featured"><Sparkles size={22}/><h3>Design with a reason.</h3><p>Every visual, interaction and message should support a clear goal. I balance aesthetics with usability and business context.</p><span className="value-watermark">01</span></div></Reveal>
            <Reveal delay={.08}><div className="value-card"><Layers3 size={22}/><h3>Connected thinking.</h3><p>Bringing creative, technical and marketing perspectives together helps the work feel cohesive from first idea to final delivery.</p><span className="value-watermark">02</span></div></Reveal>
            <Reveal delay={.16}><div className="value-card"><MousePointer2 size={22}/><h3>Built around the brief.</h3><p>Clear communication, thoughtful decisions and a structured process keep projects focused and moving forward.</p><span className="value-watermark">03</span></div></Reveal>
          </div>
        </section>

        <section className="section-wrap section-space">
          <SectionHeading eyebrow="KIND WORDS" title={<>Good work is a<br/><span className="muted-heading">collaborative effort.</span></>} description="A few words about the experience of working together."/>
          <div className="testimonial-grid">
            {testimonials.map((t,i)=><Reveal key={i} delay={i*.08}><div className="testimonial-card"><div className="quote-mark">“</div><p>{t.quote}</p><div className="testimonial-person"><div className="avatar">{t.name.charAt(0)}</div><div><strong>{t.name}</strong><span>{t.role}</span></div></div></div></Reveal>)}
          </div>
          <p className="placeholder-note">Replace these sample testimonials with approved client feedback before publishing.</p>
        </section>

        <section className="section-wrap section-space faq-section">
          <div className="faq-intro"><div className="eyebrow"><span className="eyebrow-dot"/> GOOD TO KNOW</div><h2>Questions,<br/><span className="muted-heading">answered.</span></h2><p>Have something else in mind? Get in touch and tell me about it.</p><Link to="/contact" className="text-link">Ask me directly <ArrowUpRight size={17}/></Link></div>
          <div className="faq-list">
            {faqs.map(([q,a],i)=><div className={`faq-item ${activeFaq===i?"active":""}`} key={q}>
              <button onClick={()=>setActiveFaq(activeFaq===i?-1:i)}><span>{q}</span>{activeFaq===i?<Minus size={18}/>:<Plus size={18}/>}</button>
              <AnimatePresence initial={false}>{activeFaq===i&&<motion.div className="faq-answer" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}><p>{a}</p></motion.div>}</AnimatePresence>
            </div>)}
          </div>
        </section>

        <CTA/>
      </main>
    </>
  );
}

function Projects() {
  const [filter,setFilter] = useState("All");
  const categories=["All","Websites","Marketing","Design","Video"];
  const visible=filter==="All"?projects:projects.filter(p=>p.type===filter);
  return <main className="page-main section-wrap">
    <div className="page-intro"><div className="eyebrow"><span className="eyebrow-dot"/> THE PORTFOLIO</div><h1>Selected work<span className="gradient-text">.</span></h1><p>A collection of projects, experiments and creative collaborations across design, marketing and digital production.</p></div>
    <div className="filter-row">{categories.map(c=><button key={c} className={filter===c?"filter active":"filter"} onClick={()=>setFilter(c)}>{c}</button>)}</div>
    <div className="projects-grid projects-page-grid">{visible.map((p,i)=><ProjectCard key={p.id} project={p} index={i}/>)}</div>
  </main>;
}

function ProjectDetail() {
  const {id}=useParams();
  const p=projects.find(x=>x.id===id);
  if(!p) return <main className="section-wrap page-main"><h1>Project not found.</h1><Link to="/projects" className="text-link">Back to projects <ArrowRight size={16}/></Link></main>;
  return <main className="section-wrap page-main detail-page">
    <Link to="/projects" className="back-link"><ArrowRight size={16}/> Back to all projects</Link>
    <div className="detail-heading"><div><div className="eyebrow"><span className="eyebrow-dot"/>{p.category}</div><h1>{p.title}<span className="gradient-text">.</span></h1></div><p>{p.description}</p></div>
    <div className="detail-hero"><img src={p.image} alt={p.title}/></div>
    <div className="detail-info-grid"><div><span className="detail-label">PROJECT TYPE</span><strong>{p.category}</strong></div><div><span className="detail-label">YEAR</span><strong>{p.year}</strong></div><div><span className="detail-label">CAPABILITIES</span><strong>{p.tags.join(" · ")}</strong></div></div>
    <div className="detail-story"><div><div className="eyebrow">OVERVIEW</div><h2>Thoughtful work,<br/><span className="muted-heading">built around a goal.</span></h2></div><div><p>{p.description}</p><p>This case study layout is ready for the full project story: the original brief, objectives, creative decisions, execution process and final outcomes. Replace this sample copy with verified project details and add your original screenshots, designs or video assets.</p></div></div>
    <CTA/>
  </main>;
}

function Services() {
  return <main className="section-wrap page-main">
    <div className="page-intro"><div className="eyebrow"><span className="eyebrow-dot"/> WHAT I CAN HELP WITH</div><h1>Services<span className="gradient-text">.</span></h1><p>Creative and digital support for businesses that want to communicate clearly, show up consistently and grow.</p></div>
    <div className="service-detail-list">{services.map((s,i)=><Reveal key={s.number}><article className="service-detail"><div className="service-detail-number">{s.number}</div><div><h2>{s.title}</h2><p>{s.description}</p><div className="service-tags">{s.items.map(item=><span key={item}>{item}</span>)}</div></div><Link to="/contact" className="round-arrow"><ArrowUpRight/></Link></article></Reveal>)}</div>
    <CTA/>
  </main>;
}

function Contact() {
  const [sent,setSent]=useState(false);
  const [form,setForm]=useState({name:"",email:"",service:"Web Design & Development",budget:"",message:""});
  const update=e=>setForm({...form,[e.target.name]:e.target.value});
  const submit=e=>{
    e.preventDefault();
    const subject=encodeURIComponent(`Project enquiry from ${form.name}`);
    const body=encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\nBudget: ${form.budget}\n\nProject details:\n${form.message}`);
    window.location.href=`mailto:hello@example.com?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return <main className="section-wrap page-main contact-page">
    <div className="contact-layout">
      <div className="contact-copy"><div className="eyebrow"><span className="eyebrow-dot"/> HAVE A PROJECT IN MIND?</div><h1>Let's make<br/>something <span className="gradient-text">matter.</span></h1><p>Tell me what you're working on, what you're trying to achieve and where you need creative or digital support.</p><div className="contact-direct"><span>Prefer email?</span><a href="mailto:hello@example.com">hello@example.com <ArrowUpRight size={15}/></a></div><div className="contact-social"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram size={18}/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={18}/></a></div></div>
      <form className="contact-form" onSubmit={submit}>
        <div className="form-heading"><span>PROJECT ENQUIRY</span><span>01 / 01</span></div>
        <label>Your name<input name="name" value={form.name} onChange={update} placeholder="How should I address you?" required/></label>
        <label>Email address<input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" required/></label>
        <label>What do you need?
          <select name="service" value={form.service} onChange={update}>{services.map(s=><option key={s.number}>{s.title}</option>)}<option>Something else</option></select>
        </label>
        <label>Estimated budget<input name="budget" value={form.budget} onChange={update} placeholder="Optional"/></label>
        <label>Tell me about the project<textarea name="message" value={form.message} onChange={update} placeholder="A little context about the project, goals and timeline..." rows="5" required/></label>
        <button className="button button-primary form-submit" type="submit">Send project enquiry <ArrowUpRight size={17}/></button>
        {sent&&<p className="form-note"><Check size={15}/> Your email app should open with the enquiry details. Update the placeholder email before publishing.</p>}
      </form>
    </div>
  </main>;
}

function CTA() {
  return <section className="cta-panel">
    <div className="cta-glow"/>
    <div className="eyebrow"><span className="eyebrow-dot"/> HAVE A GOOD ONE IN MIND?</div>
    <h2>Let's build something<br/><span className="gradient-text">worth remembering.</span></h2>
    <p>Have a project, an idea or a challenge? Let's talk about what we can make happen.</p>
    <Link to="/contact" className="button button-primary">Start a conversation <ArrowUpRight size={17}/></Link>
    <div className="cta-decoration">S<span>.</span></div>
  </section>;
}

function Footer() {
  return <footer className="footer section-wrap">
    <div className="footer-top"><Link to="/" className="brand"><span className="brand-mark">S<span>.</span></span><span className="brand-name">sam<span>creative</span></span></Link><p>Independent creative partner for<br/>digital experiences and visual stories.</p><Link to="/contact" className="footer-email">Have a project? <span>Let's talk <ArrowUpRight size={16}/></span></Link></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Sam. All rights reserved.</span><div><Link to="/">Home</Link><Link to="/projects">Projects</Link><Link to="/services">Services</Link><Link to="/contact">Contact</Link></div><span>DESIGNED WITH INTENTION.</span></div>
  </footer>;
}

export default function App() {
  const location=useLocation();
  useEffect(()=>{window.scrollTo({top:0,behavior:"instant"});},[location.pathname]);
  return <div className="app-shell"><Header/><AnimatePresence mode="wait"><Routes location={location} key={location.pathname}>
    <Route path="/" element={<Home/>}/>
    <Route path="/projects" element={<Projects/>}/>
    <Route path="/projects/:id" element={<ProjectDetail/>}/>
    <Route path="/services" element={<Services/>}/>
    <Route path="/contact" element={<Contact/>}/>
  </Routes></AnimatePresence><Footer/><BottomBlur/></div>;
}
