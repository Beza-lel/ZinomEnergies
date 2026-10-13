import {
  ArrowDownRight,
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Check,
  CircleGauge,
  Compass,
  Factory,
  Fuel,
  Leaf,
  Mail,
  MapPin,
  PackageOpen,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck,
  Waves,
} from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";

const values = [
  { title: "Safety First", description: "Zero compromise on people, product and the environment.", Icon: ShieldCheck },
  { title: "Integrity", description: "Honest measures, fair prices and transparent dealings.", Icon: Check },
  { title: "Reliability", description: "Product delivered on time, every time.", Icon: CircleGauge },
  { title: "Innovation", description: "Smarter systems for a changing energy market.", Icon: Sparkles },
  { title: "Sustainability", description: "Cleaner fuels and responsible growth.", Icon: Leaf },
];

const businesses = [
  {
    number: "01",
    title: "Haulage & Logistics",
    description:
      "A dedicated fleet of tankers and trucks moving petroleum products, gas and bulk cargo to stations, plants and end users nationwide.",
    services: [
      "PMS, AGO, DPK and LPG bulk haulage",
      "Depot-to-station and B2B deliveries",
      "Tracked trucks and HSE-led operations",
      "Minerals and general goods haulage",
    ],
    image: "/images/zinom-hero-logistics.png",
    alt: "Illustrative petroleum tanker trucks on an industrial transport corridor at dusk",
    Icon: Truck,
  },
  {
    number: "02",
    title: "Retail Fuel Outlets",
    description:
      "Modern Zinom-branded filling stations built on accurate measures, clean product and courteous service.",
    services: [
      "Petrol, diesel and kerosene",
      "Lubricants, greases, coolants and car care",
      "Calibrated pumps and quality-tested product",
      "Safe, well-lit forecourts",
    ],
    image: "/images/zinom-retail-gas.png",
    alt: "Illustrative modern fuel forecourt at blue hour",
    Icon: Fuel,
  },
  {
    number: "03",
    title: "LPG & CNG Gas Stations",
    description:
      "Cleaner, cheaper energy for homes and vehicles — supporting Nigeria’s shift to gas for cooking and transport.",
    services: [
      "LPG cylinder refilling",
      "Bulk LPG and LNG supply",
      "CNG refuelling for vehicles",
      "Safety education for customers",
    ],
    image: "/images/zinom-retail-gas.png",
    alt: "Illustrative gas storage and refuelling infrastructure beside a retail station",
    Icon: Waves,
  },
  {
    number: "04",
    title: "Energy Consulting",
    description:
      "Practical advisory for businesses, investors and public institutions navigating Nigeria’s energy landscape.",
    services: [
      "Energy sourcing and supply strategy",
      "Gas-transition and CNG advisory",
      "Station development and feasibility",
      "Regulatory and project-structuring support",
    ],
    image: "/images/zinom-advisory-future.png",
    alt: "Illustrative energy professionals reviewing plans above an industrial facility",
    Icon: BriefcaseBusiness,
  },
];

const capabilities = [
  { title: "Upstream, Refining & Trading", description: "Exploration and production interests, refining and processing, and wholesale petroleum trading.", Icon: Factory },
  { title: "Oilfield & EPC Services", description: "Engineering, procurement, construction, maintenance, inspection and calibration services.", Icon: CircleGauge },
  { title: "Coal & Solid Minerals Haulage", description: "Mine-to-market transport of limestone, granite, aggregates, ores and coal.", Icon: Truck },
  { title: "Lubricants & Car Care", description: "Engine oils, greases, coolants, accessories and supporting vehicle-care services.", Icon: PackageOpen },
  { title: "Power & Renewables", description: "Power supply and cleaner-energy solutions spanning solar, biogas and hybrid systems.", Icon: Leaf },
  { title: "Real Estate & Infrastructure", description: "Commercial and industrial property, warehouses and supporting infrastructure.", Icon: Building2 },
];

const reasons = [
  ["Integrated supply chain", "Haulage, retail and gas under one roof help reduce supply gaps."],
  ["Safety-led operations", "Trained crews and HSE practices guide every trip and forecourt."],
  ["Cleaner-energy focus", "LPG and CNG infrastructure support the shift toward gas."],
  ["Honest measures", "Calibrated pumps, quality-tested product and transparent pricing."],
  ["Advisory depth", "Operational, financial and commercial structuring experience."],
  ["Proudly Nigerian", "Local knowledge, local jobs and long-term community commitment."],
];

const leaders = [
  {
    name: "Samson Kuhyop",
    image: "/images/leadership/samson-kuhyop-zinom.jpeg",
    alt: "Portrait of Samson Kuhyop Zinom",
    role: "Founder & Managing Director",
    bio: "A Pharmacist, corporate financier, sales specialist, and energy entrepreneur, Samson leads Zinom’s strategy, partnerships, capital and growth. His background spans downstream petroleum, haulage, corporate finance, healthcare and technology-led ventures.",
    expertise: "Strategy · Capital · Downstream energy",
    profile: [
      "Samson founded Zinom Energies Ltd and leads its strategy, partnerships, capital and growth. A pharmacist by training, with a B.Pharm. from Ahmadu Bello University, Zaria, and a Master of Information Technology specialising in Artificial Intelligence, he has built a multidisciplinary career spanning pharmaceuticals, healthcare consulting, hospitality, corporate finance and energy — giving him a practical understanding of how regulated, operations-heavy businesses are built and scaled.",
      "In the downstream sector he serves as Deputy Managing Director of Malikanci Ventures Limited, a Gombe-based downstream petroleum, haulage and energy company, where his work spans petroleum product supply, haulage and the financing of fuel and coal-transport operations — direct experience that shapes Zinom’s integrated model.",
      "As Senior Partner at Zinowo Partners Limited, a capital advisory and corporate finance firm with offices in Abuja and Lagos, he leads capital-raise mandates, structured finance and deal facilitation for institutional and private clients in Nigeria and internationally. He is also co-founder of Monizia Finance Inc., an AI-driven student-lending venture, and founder of Zinom Healthcare.",
    ],
    highlightsLabel: "Roles at a glance",
    highlights: [
      "Founder & Managing Director, Zinom Energies Ltd",
      "Deputy Managing Director, Malikanci Ventures Ltd — downstream petroleum, haulage & energy",
      "Senior Partner, Zinowo Partners Ltd — capital advisory & corporate finance",
      "Co-founder, Monizia Finance Inc. · Founder, Zinom Healthcare",
    ],
    facts: [
      { label: "Education", items: ["Master of Information Technology (Artificial Intelligence) — Miva Open University", "Bachelor of Pharmacy (B.Pharm.) — Ahmadu Bello University, Zaria"] },
      { label: "In progress", items: ["CFI Financial Modeling & Valuation Analyst (FMVA)", "CFI Business Intelligence & Data Analyst (BIDA)"] },
      { label: "Expertise", items: ["Capital raising & structured finance", "Downstream petroleum & haulage", "Corporate structuring & governance", "Strategic & commercial partnerships", "Private equity & value creation", "AI & technology in business"] },
    ],
  },
  {
    name: "Joshua Yashim",
    image: "/images/leadership/joshua-yashim-zinom.jpeg",
    alt: "Portrait of Joshua Yashim Zinom",
    role: "Head, Business Development & Sales",
    bio: "Joshua is a commercial strategist and finance professional driving revenue growth, market development and customer partnerships across petroleum products, gas, haulage and energy services.",
    expertise: "Sales · Market strategy · Analytics",
    profile: [
      "Joshua leads business development and sales at Zinom Energies, growing revenue across petroleum products, LPG and CNG, haulage and energy services. He holds a Bachelor’s degree in Business Administration from Ahmadu Bello University, Zaria, and two MBAs — one specialising in Oil and Gas Management and Disaster Management, the other in International Human Resource Management and International Finance.",
      "He is Business Development and Sales Manager at Malikanci Ventures Limited, a downstream petroleum, haulage and energy company in Gombe, where he wins new customers, off-take agreements and strategic partnerships across Northern Nigeria and beyond, and uses data analytics to steer pricing and sales performance.",
      "Earlier in his career, he served at the Kaduna State Planning and Budget Commission, rising to Senior Budget Officer, where he monitored SDGs Conditional Grant Scheme projects that delivered primary healthcare centres and boreholes, and prepared departmental strategic plans. As Fraud Detection and Prevention Officer on the World Bank-supported KD-CARES programme, he applied analytics and machine-learning tools to detect fraud and uphold World Bank and anti-graft standards.",
    ],
    highlightsLabel: "Career highlights",
    highlights: [
      "Initiated the development of an SDGs Dashboard for Kaduna State to track implementation progress",
      "Part of the team that built Kaduna State’s CKAN open-data platform",
      "Ex-Fellow, Click-on-Kaduna Data Science Fellowship (2023–2024)",
      "Meritorious Service Award, Kaduna State Planning and Budget Commission (2019)",
    ],
    facts: [
      { label: "Education", items: ["MBA, Oil & Gas Management and Disaster Management — Xaviers Institute of Business Management Studies, India", "MBA, International HRM and International Finance — Indian School of Business Management and Administration, Hyderabad", "B.Sc. Business Administration — Ahmadu Bello University, Zaria", "Public Financial Management — International Monetary Fund (2020)", "Professional Diploma, Data Analytics — Baze University, Abuja"] },
      { label: "Expertise", items: ["Sales & customer relationships", "Market strategy & pricing", "Budgeting & financial management", "Fraud prevention & compliance", "Power BI, Python, R, SPSS"] },
      { label: "Languages", items: ["English · Hausa"] },
    ],
  },
  {
    name: "Emmanuel Alhamdu",
    image: "/images/leadership/emmanuel-alhamdu-zinom.jpeg",
    alt: "Portrait of Emmanuel Alhamdu Zinom",
    role: "Head, Health, Safety & Environment",
    bio: "A Chemical Engineer and HSE professional, Emmanuel sets the standards that protect people, customers, assets and communities across depots, stations and fleet operations.",
    expertise: "HSE systems · Risk · Compliance",
    profile: [
      "Emmanuel leads health, safety and environment at Zinom Energies, setting the standards that protect our people, customers, assets and communities. A Chemical Engineer, he holds a B.Eng. from Ahmadu Bello University, Zaria, and an M.Eng. in Chemical Engineering specialising in Oil and Gas from the Federal University of Technology, Minna.",
      "As General Safety Manager at Malikanci Ventures Limited, he develops and enforces HSE policies across depots, retail outlets and the haulage fleet; leads risk assessments and safety audits; runs training, drills and emergency response; and ensures compliance in petroleum handling, storage and transport. Earlier, as Safety Manager at Mota-Engil (January–October 2026), he managed site HSE systems on major engineering and construction projects with a zero-incident focus.",
      "His wider experience includes Facility Manager at Albarka Healthcare, Sales and Logistics Manager at Global Wellspring Commercial Limited, where he managed inventory, distribution and market strategy, and industrial training at the Kaduna Refining and Petrochemical Company, operating process equipment and sampling product quality.",
    ],
    highlightsLabel: "Career highlights",
    highlights: [
      "Leads HSE across depots, retail outlets and haulage fleet in the downstream sector",
      "Site safety leadership on major projects with Mota-Engil (2026)",
      "Published research: Production and Optimisation of Fuel from Used Tyre Pyrolysis",
      "Participant, International Conference on Research and Innovations in Engineering, University of Uyo",
    ],
    facts: [
      { label: "Education", items: ["M.Eng. Chemical Engineering (Oil & Gas) — Federal University of Technology, Minna", "B.Eng. Chemical Engineering — Ahmadu Bello University, Zaria"] },
      { label: "Certifications", items: ["Health, Safety & Environment (HSE) Levels 2 & 3", "Fire and Safety Induction — Kaduna Refining & Petrochemical Company"] },
      { label: "Expertise", items: ["Risk assessment & hazard identification", "Safety audits & incident investigation", "Petroleum storage & transport compliance", "Emergency response & drills", "Logistics, inventory & stock control", "Truck & fork-lift operation", "SPSS, Excel, Power BI"] },
    ],
  },
  {
    name: "Grace Togor",
    image: "/images/leadership/grace-togor-zinom.jpeg",
    alt: "Portrait of Grace Togor Zinom",
    role: "Head, Administration & Corporate Affairs",
    bio: "Grace anchors administration, governance and corporate affairs, overseeing records, reporting, regulatory documentation, stakeholder communication and community programmes.",
    expertise: "Governance · Administration · Community",
    profile: [
      "Grace leads administration and corporate affairs at Zinom Energies, overseeing records, reporting, regulatory documentation, stakeholder communication and the company’s community programmes. She brings over five years of experience in administrative operations and service delivery, and a firm commitment to ethics, confidentiality and accountability.",
      "As Administrative Manager at Zinom Healthcare Ltd (2020–2025), she monitored service delivery and facility operations, prepared operational reports for management and ensured compliance with regulatory, ethical and safeguarding standards. Earlier, as Administrative Officer at Zinom Pharma Ltd, Gombe (2015–2019), she coordinated daily administration, supervised inventory monitoring and improved service turnaround. During national service with NTA Jos Network Centre, she supported editorial research, verification and Hausa–English translation.",
      "Grace is also co-founder of Monizia Finance Inc., an AI-driven student-lending venture, and a committed community leader in health and environmental causes.",
    ],
    highlightsLabel: "Community & leadership",
    highlights: [
      "Lead Volunteer, Zinom Foundation — free Hepatitis B screening for over 10,000 people since 2016",
      "Co-led the planting of 200+ trees in Tumfure, Gombe (2024) with ACRESAL, a World Bank-funded project against desertification",
      "Volunteer lead with Practical Sampling International (PSI)",
      "Member, Rotary International",
    ],
    facts: [
      { label: "Education", items: ["MBA, General Administration & Management — Miva Open University (in view)", "Postgraduate Diploma in Management — Ahmadu Bello University, Zaria (2024)", "B.A. English — Gombe State University", "Certificate in General Computing — Federal College of Education, Gombe (2022)"] },
      { label: "Expertise", items: ["Administration & records management", "Reporting & documentation", "Regulatory compliance & safeguarding", "Inventory monitoring", "Stakeholder & community engagement"] },
      { label: "Languages", items: ["English · Hausa"] },
    ],
  },
];

function SectionIntro({ label, title, body }: { label: string; title: ReactNode; body?: string }) {
  return (
    <div className="section-intro">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      {body ? <p className="section-lead">{body}</p> : null}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section id="top" className="hero" aria-labelledby="hero-title">
          <Image className="hero__image" src="/images/zinom-hero-logistics.png" alt="Illustrative tanker trucks travelling through an industrial energy corridor at dusk" width={1792} height={1024} priority sizes="100vw" />
          <div className="hero__veil" />
          <div className="shell hero__content">
            <div className="hero__copy">
              <p className="eyebrow eyebrow--light hero__eyebrow">... Zinom Energies</p>
              <h1 id="hero-title">
                <span className="hero-title__primary">Powering Progress</span>
                <span className="hero-title__secondary">For Today and the Future</span>
              </h1>
              <p className="hero__lead">
                An integrated energy and logistics company — moving fuel and bulk cargo,
                retailing through modern outlets, building cleaner gas infrastructure, and guiding
                smarter energy choices.
              </p>
              <div className="hero__actions">
                <a className="button" href="#business">Explore our capabilities <ArrowDownRight aria-hidden="true" /></a>
                <a className="text-link text-link--light" href="#contact">Contact our team <ArrowRight aria-hidden="true" /></a>
              </div>
            </div>
            <div className="hero__rail" aria-label="Core business lines">
              {["Retail Fuel", "LPG & CNG", "Haulage", "Advisory"].map((item, index) => (
                <a key={item} href="#business"><span>0{index + 1}</span>{item}</a>
              ))}
            </div>
          </div>
          <p className="hero__disclosure">Illustrative industry imagery</p>
        </section>

        <section id="about" className="section about-section anchor-section">
          <div className="shell">
            <Reveal>
              <div className="about-grid">
                <SectionIntro label="WHO WE ARE" title="Energy that moves Africa forward." body="Zinom connects logistics, retail distribution, gas infrastructure and advisory to support households, transport operators, businesses and communities." />
                <div className="about-statement"><p>We believe reliable, affordable and cleaner energy is the foundation of economic and social progress — today, and for the generations ahead.</p><Compass aria-hidden="true" /></div>
              </div>
            </Reveal>

            <Reveal className="purpose-grid">
              <article className="purpose-card purpose-card--deep">
                <p className="card-kicker">Our vision</p>
                <h3>To be Africa’s most trusted integrated energy company.</h3>
                <p>Powering homes, businesses and communities with reliable, cleaner energy, today and for generations to come.</p>
              </article>
              <article className="purpose-card purpose-card--light">
                <p className="card-kicker">Our mission</p>
                <h3>Safe, accessible and affordable energy.</h3>
                <p>Moving products efficiently, operating modern retail and gas stations, and guiding clients to smarter decisions — with integrity, innovation and commitment to Africa’s cleaner-energy transition.</p>
              </article>
            </Reveal>

            <Reveal className="values-wrap">
              <div className="values-heading"><span>Our core values</span><span>Principles in practice</span></div>
              <div className="values-grid">
                {values.map(({ title, description, Icon }) => (
                  <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="business" className="section business-section anchor-section">
          <div className="shell">
            <Reveal><SectionIntro label="OUR BUSINESS" title="One integrated chain, from depot to dispenser." body="Four connected businesses let us control quality, cost and delivery at every step — and serve customers wherever they sit on the energy chain." /></Reveal>
            <div className="business-grid">
              {businesses.map(({ number, title, description, services, image, alt, Icon }, index) => (
                <Reveal key={title} className={`business-card business-card--${index + 1}`}>
                  <figure className="business-card__media"><Image src={image} alt={alt} width={1792} height={1024} sizes="(max-width: 820px) 100vw, 50vw" /><span>Illustrative image</span></figure>
                  <div className="business-card__body">
                    <div className="business-card__topline"><span>{number}</span><Icon aria-hidden="true" /></div>
                    <h3>{title}</h3><p>{description}</p>
                    <ul>{services.map((service) => <li key={service}><Check aria-hidden="true" />{service}</li>)}</ul>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="integration-banner">
              <p className="eyebrow eyebrow--light">THE ZINOM ADVANTAGE</p>
              <blockquote>“Because we haul what we sell, our outlets stay supplied, our prices stay competitive and our customers stay moving.”</blockquote>
              <div className="integration-chain" aria-hidden="true"><span>Depot</span><i /><span>Fleet</span><i /><span>Outlet</span><i /><span>Customer</span></div>
            </Reveal>
          </div>
        </section>

        <section id="capabilities" className="section capabilities-section anchor-section">
          <div className="shell">
            <Reveal><div className="capabilities-head"><SectionIntro label="BEYOND OUR CORE" title="Licensed to grow across the energy value chain." body="Our incorporation covers a wider span of energy and allied services — providing room to grow with clients into the industrial and infrastructure space." /><p className="scope-note"><Sparkles aria-hidden="true" /> Registered capabilities and growth areas; not all represent operations at full scale today.</p></div></Reveal>
            <div className="capability-list">
              {capabilities.map(({ title, description, Icon }, index) => (
                <Reveal key={title} className="capability-row"><span className="capability-row__number">0{index + 1}</span><Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p><ArrowDownRight aria-hidden="true" className="capability-row__arrow" /></Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section why-section">
          <div className="shell why-layout">
            <Reveal className="why-heading"><SectionIntro label="WHY PARTNER WITH US" title="Built for reliability. Driven by progress." /><ShieldCheck aria-hidden="true" /></Reveal>
            <div className="reason-grid">
              {reasons.map(([title, description], index) => (
                <Reveal key={title} className="reason-item"><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="leadership" className="section leadership-section anchor-section">
          <div className="shell">
            <Reveal><SectionIntro label="OUR LEADERSHIP" title={<><span className="leadership-title__line">Experience grounded</span>{" "}<span className="leadership-title__line leadership-title__second">in execution.</span></>} body="A multidisciplinary team bringing together downstream energy, finance, commercial strategy, engineering, HSE and corporate administration." /></Reveal>
            <div className="leadership-list">
              {leaders.map((leader, index) => (
                <Reveal key={leader.name} className="leader-row">
                  <span className="leader-row__number">0{index + 1}</span>
                  <Image className="leader-row__portrait" src={leader.image} alt={leader.alt} width={248} height={288} sizes="(max-width: 560px) 88px, (max-width: 820px) 96px, 124px" quality={95} />
                  <div className="leader-row__identity"><h3>{leader.name}</h3><p>{leader.role}</p></div>
                  <p className="leader-row__bio">{leader.bio}</p>
                  <p className="leader-row__expertise">{leader.expertise}</p>
                  <details className="leader-profile">
                    <summary><span className="leader-profile__read">Read full profile</span><span className="leader-profile__close">Close full profile</span><ArrowDownRight aria-hidden="true" /></summary>
                    <div className="leader-profile__content">
                      <div className="leader-profile__story">
                        <p className="leader-profile__label">Profile</p>
                        {leader.profile.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                        <div className="leader-profile__highlights">
                          <p className="leader-profile__label">{leader.highlightsLabel}</p>
                          <ul>{leader.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
                        </div>
                      </div>
                      <aside className="leader-profile__facts" aria-label={`${leader.name} qualifications and expertise`}>
                        {leader.facts.map((group) => (
                          <section key={group.label}><h4>{group.label}</h4><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></section>
                        ))}
                      </aside>
                    </div>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="progress-section">
          <Image src="/images/zinom-advisory-future.png" alt="Illustrative energy professionals overlooking industrial and cleaner-energy infrastructure" width={1792} height={1024} sizes="100vw" />
          <div className="progress-section__veil" />
          <div className="shell progress-section__content">
            <Reveal><SectionIntro label="OUR PATH OF PROGRESS" title="Powering the next phase of Africa’s energy future." /></Reveal>
            <Reveal className="timeline">
              {[["Today", "Reliable haulage, retail fuel supply and energy advisory."], ["Next", "Expanding the outlet and LPG/CNG station network across Africa."], ["The future", "A leading integrated, cleaner-energy company for a growing continent."]].map(([stage, copy], index) => (
                <article key={stage}><span>0{index + 1}</span><p className="card-kicker">{stage}</p><h3>{copy}</h3></article>
              ))}
            </Reveal>
            <p className="progress-section__disclosure">Illustrative industry imagery · Expansion reflects the company’s stated direction.</p>
          </div>
        </section>

        <section id="contact" className="contact-section anchor-section">
          <div className="shell">
            <Reveal className="contact-main">
              <div><p className="eyebrow eyebrow--light">START A CONVERSATION</p><h2>Let’s power progress together.</h2><p>Whether you need reliable petroleum supply, logistics, gas infrastructure or strategic advisory, our team is ready to listen.</p></div>
              <a className="contact-arrow" href="mailto:hello@zinomenergies.com" aria-label="Email Zinom Energies"><ArrowRight aria-hidden="true" /></a>
            </Reveal>
            <div className="contact-grid">
              <a href="tel:+2349037137499"><Phone aria-hidden="true" /><span>Call us</span><strong>+234 903 713 7499</strong></a>
              <a href="mailto:hello@zinomenergies.com"><Mail aria-hidden="true" /><span>Write to us</span><strong>hello@zinomenergies.com</strong></a>
              <div><MapPin aria-hidden="true" /><span>Visit us</span><strong>Flat 1 Water Intake Area, Ungwan Maigero, Kaduna, Nigeria.</strong></div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="shell footer-main">
          <div className="footer-brand"><Image src="/zinom-logo.svg" alt="Zinom Energies" width={228} height={88} /><p>Powering Progress For Today and the Future</p></div>
          <div className="footer-nav"><p>Explore</p><a href="#business">Business</a><a href="#capabilities">Capabilities</a><a href="#about">About</a><a href="#leadership">Leadership</a></div>
          <div className="footer-nav"><p>Connect</p><a href="mailto:hello@zinomenergies.com">hello@zinomenergies.com</a><a href="mailto:zinomenergies@gmail.com">zinomenergies@gmail.com</a><a href="https://www.zinomenergies.com">www.zinomenergies.com</a></div>
        </div>
        <div className="shell footer-legal"><span>© {new Date().getFullYear()} Zinom Energies Ltd</span><nav className="footer-legal__links" aria-label="Legal"><a href="/privacy">Privacy</a><a href="/terms">Terms</a></nav><a href="#top">Back to top ↑</a></div>
      </footer>
    </>
  );
}
