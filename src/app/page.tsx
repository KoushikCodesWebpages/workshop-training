import Image from 'next/image';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import {
  InterestModalProvider,
  RegisterInterestButton,
} from '@/components/InterestModal';
import { Navbar } from '@/components/Navbar';
import {
  BROCHURE_PDF_PATH,
  COORDINATOR_CONTACT,
  DEPARTMENT_MISSIONS,
  DEPARTMENT_TECHNOLOGIES,
  HERO_TRACKS,
  LEARNING_OUTCOMES,
  ObjectiveItem,
  ORGANISING_COMMITTEE,
  QUICK_STATS,
  RESOURCE_PERSONS,
  SCHEDULE_DAYS,
  STTP_OBJECTIVES,
} from '@/data/brochure';

function ObjectiveIcon({ icon }: { icon: ObjectiveItem['icon'] }) {
  switch (icon) {
    case 'ai':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2a4 4 0 0 1 4 4v1a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3v1a4 4 0 0 1-8 0v-1a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3V6a4 4 0 0 1 4-4z" />
          <path d="M9 12h6M12 9v6" />
        </svg>
      );
    case 'twin':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="3" width="8" height="8" rx="1.5" />
          <rect x="14" y="13" width="8" height="8" rx="1.5" />
          <path d="M10 7h4a3 3 0 0 1 3 3v3M14 17h-4a3 3 0 0 1-3-3v-3" />
        </svg>
      );
    case 'bolt':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      );
    case 'code':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case 'globe':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
    case 'wrench':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
    case 'book':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      );
  }
}

export default function HomePage() {
  return (
    <InterestModalProvider>
      <a href="#main-title" className="skip-link visually-hidden">
        Skip to main content
      </a>

      {/* Top Institutional & Industry Partner Ribbon */}
      <div
        className="partner-ribbon"
        aria-label="Organizing department and institutional partners"
      >
        <div className="container partner-ribbon-inner">
          <div className="dept-identity">
            <span className="dept-kicker">Department of M.Tech.</span>
            <span className="dept-title">Computer Science &amp; Engineering</span>
            <span className="dept-sub">(5 Years Integrated)</span>
          </div>

          <div className="partner-logos">
            <Image
              src="/assets/virtusa-logo.png"
              alt="Powered by Virtusa"
              className="logo-virtusa"
              width={226}
              height={130}
              priority
            />
            <span className="partner-divider" aria-hidden="true" />
            <Image
              src="/assets/sairam-institutions.png"
              alt="Sairam Institutions"
              className="logo-sairam-inst"
              width={380}
              height={124}
              priority
            />
          </div>
        </div>
      </div>

      {/* Sticky Primary Navigation */}
      <Navbar />

      <main id="top">
        {/* Hero Section */}
        <section className="hero">
          <div className="container">
            <div className="hero-grid">
              <div>
                <div className="hero-kicker">
                  <span>Six Days Training Programme (STTP)</span>
                </div>

                <h1 id="main-title" tabIndex={-1}>
                  <span className="hero-title-brand">GEN-TWIN</span>
                  <span className="hero-title-sub">
                    Generative AI and Digital Twin Innovations for Intelligent Digital
                    Transformation
                  </span>
                </h1>

                <ul className="hero-tracks" role="list" aria-label="Key training domains">
                  {HERO_TRACKS.map((track) => (
                    <li key={track}>{track}</li>
                  ))}
                </ul>

                <p className="hero-lead">
                  Organized by the Department of M.Tech. Computer Science &amp; Engineering (5
                  Years Integrated), Powered by Virtusa, at Sri Sairam Engineering College
                  (Autonomous), Chennai. Combining theoretical foundations with hands-on
                  demonstrations for interdisciplinary research and intelligent digital
                  transformation.
                </p>

                <div className="hero-actions">
                  <RegisterInterestButton label="Register Interest" showBellIcon />

                  <a className="btn btn-secondary" href={BROCHURE_PDF_PATH} download>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    <span>Download Brochure (PDF)</span>
                  </a>
                </div>
              </div>

              <div className="hero-visual-card">
                <Image
                  src="/assets/hero-brain.webp"
                  alt="Illuminated neural network brain emerging from an open book surrounded by education, robotics, computing, innovation, and analytics icons"
                  className="hero-visual-img"
                  width={1785}
                  height={948}
                  sizes="(max-width: 960px) 100vw, 45vw"
                  priority
                />
                <div className="hero-college-bar">
                  <Image
                    src="/assets/sairam-crest.png"
                    alt=""
                    className="hero-college-crest"
                    width={301}
                    height={301}
                  />
                  <div className="hero-college-meta">
                    <div className="hero-college-name">Sri Sairam Engineering College</div>
                    <div className="hero-college-sub">
                      An Autonomous Institution &bull; NAAC &ldquo;A+&rdquo; &amp; NBA Accredited
                    </div>
                    <div className="hero-college-loc">
                      West Tambaram, Chennai - 600 044 &bull; Affiliated to Anna University
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Facts Strip */}
            <div className="stats-strip" aria-label="Programme at a glance">
              {QUICK_STATS.map((stat) => (
                <div key={stat.label} className="stat-card">
                  <span className="stat-label">{stat.label}</span>
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-note">{stat.note}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About the STTP & 7 Objectives */}
        <section id="about-sttp" className="section section-light">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">About the Programme</span>
              <h2>Bridging Generative AI &amp; Digital Twin Engineering</h2>
              <p>
                Equipping educators, scholars, and engineers with practical frameworks for
                virtual modelling, intelligent simulation, and data-driven decision support.
              </p>
            </div>

            <div className="overview-banner">
              <div>
                <h3>About GEN-TWIN STTP</h3>
                <p>
                  <strong>GEN-TWIN</strong> combines theoretical foundations with hands-on
                  demonstrations of Generative AI and Digital Twin integration, encouraging
                  interdisciplinary research and intelligent digital transformation.
                </p>
              </div>
              <div className="eligibility-callout">
                <h4>Eligibility</h4>
                <p>
                  Faculty members, research scholars, postgraduate students, industry
                  professionals, engineers and researchers interested in AI, Digital Twins, IoT
                  and simulation.
                </p>
              </div>
            </div>

            <div className="objectives-container">
              <ul className="objectives-grid" role="list">
                {STTP_OBJECTIVES.map((obj) => (
                  <li key={obj.id} className="objective-card">
                    <span className="objective-icon">
                      <ObjectiveIcon icon={obj.icon} />
                    </span>
                    <h3>{obj.title}</h3>
                    <p>{obj.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 6-Day Topics Schedule & Learning Outcomes */}
        <section id="schedule" className="section section-subtle">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Curriculum &amp; Outcomes</span>
              <h2>Six-Day STTP Schedule &amp; Learning Takeaways</h2>
              <p>
                A structured 6-day progression from Generative AI fundamentals and synthetic data
                generation to IoT-connected Digital Twins and Industry 4.0/5.0 capstone
                assessment.
              </p>
            </div>

            <div className="curriculum-layout">
              <div>
                <div className="session-timings-bar" aria-label="Daily session timings">
                  <span>Morning Session: 9:30 AM &ndash; 12:30 PM</span>
                  <span aria-hidden="true">&bull;</span>
                  <span>Afternoon Session: 1:30 PM &ndash; 3:30 PM</span>
                </div>

                <ol className="schedule-list" role="list">
                  {SCHEDULE_DAYS.map((item) => (
                    <li key={item.day} className="schedule-item">
                      <div className="day-badge">
                        <span className="day-badge-label">Day</span>
                        <span className="day-badge-num">{item.day}</span>
                      </div>
                      <div className="schedule-body">
                        <h3>{item.title}</h3>
                        <p>{item.topics}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="outcomes-panel">
                <h3>Learning Outcomes</h3>
                <p>Upon completing the 6-day programme, participants will be able to:</p>

                <ol className="outcomes-list" role="list">
                  {LEARNING_OUTCOMES.map((outcome, index) => (
                    <li key={outcome}>
                      <span className="outcome-num" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ol>

                <div className="assessment-box">
                  <strong>Assessment &amp; Valedictory</strong>
                  <p>
                    Integrated hands-on project, technical assessment, feedback and valedictory
                    session on Day 6.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Resource Persons (7 Speakers) */}
        <section id="speakers" className="section section-dark">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Distinguished Speakers</span>
              <h2>Resource Persons</h2>
              <p>
                Learn directly from seven accomplished academic leaders, national research
                institute faculty, and senior industry architects from Amazon, Virtusa, NITTTR,
                Sathyabama, and SS40 Network.
              </p>
            </div>

            <ul className="speakers-grid" role="list">
              {RESOURCE_PERSONS.map((speaker) => (
                <li key={speaker.id} className="speaker-card">
                  <div className="speaker-avatar">
                    <Image
                      src={speaker.image}
                      alt={speaker.name}
                      width={speaker.width}
                      height={speaker.height}
                    />
                  </div>
                  <span
                    className={
                      speaker.category === 'Industry'
                        ? 'speaker-tag speaker-tag-industry'
                        : 'speaker-tag'
                    }
                  >
                    {speaker.badge}
                  </span>
                  <h3>{speaker.name}</h3>
                  <p className="speaker-role">{speaker.role}</p>
                  <p className="speaker-org">{speaker.organization}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* About Institution, Department, Vision & Mission */}
        <section id="institution" className="section section-surface">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Host Institution &amp; Department</span>
              <h2>Sri Sairam Engineering College</h2>
              <p>
                Three decades of engineering excellence across a sprawling 300-acre campus in
                Chennai, affiliated to Anna University and approved by AICTE, New Delhi.
              </p>
            </div>

            <figure className="campus-showcase">
              <Image
                src="/assets/campus.webp"
                alt="Twilight view of the illuminated main academic block at Sri Sairam Engineering College, West Tambaram, Chennai"
                className="campus-showcase-img"
                width={2190}
                height={829}
                sizes="(max-width: 1240px) 100vw, 1216px"
              />
              <figcaption className="campus-caption">
                <div className="campus-founder">
                  <Image
                    src="/assets/founder-medallion.png"
                    alt="MJF.Ln. Leo Muthu, Founder Chairman of Sairam Institutions"
                    width={272}
                    height={276}
                  />
                  <div className="campus-founder-text">
                    <strong>Established in 1995 by MJF.Ln. Leo Muthu</strong>
                    <span>
                      Founder Chairman &mdash; Sapthagiri Educational Trust &amp; Sairam
                      Institutions
                    </span>
                  </div>
                </div>

                <ul
                  className="accreditation-pills"
                  role="list"
                  aria-label="Institutional accreditations"
                >
                  <li>Autonomous Institution</li>
                  <li>NAAC &ldquo;A+&rdquo; Grade</li>
                  <li>NBA Accredited</li>
                  <li>IS/ISO 21001:2018 (EOMS)</li>
                  <li>NIRF Ranked</li>
                </ul>
              </figcaption>
            </figure>

            <div className="about-columns">
              <article className="info-card">
                <h3>About the Institution</h3>
                <p>
                  Sri Sairam Engineering College, Chennai, established in the year 1995 by
                  MJF.Ln.Leo Muthu, Chairman of Sapthagiri Educational Trust, is a non-profitable
                  and a non-minority institution. A well-defined vision, highly committed mission
                  and a dedicated leadership facilitate Sri Sairam Engineering College to be in
                  the best of educational institutions in the country.
                </p>
                <p>
                  Since its inception, the institution has grown into a vast conglomerate of
                  magnificent buildings, state-of-the-art laboratories, sophisticated internet
                  centres, modern digital library block and a superlative sports complex, each a
                  landmark in itself across 300 acres. The institution is affiliated to Anna
                  University and approved by the All India Council for Technical Education
                  (AICTE), New Delhi.
                </p>
              </article>

              <article className="info-card">
                <h3>About the Department (M.Tech. CSE Integrated)</h3>
                <p>
                  The Department of M.Tech Computer Science &amp; Engineering Integrated is a
                  5-year program offering B.Tech &amp; M.Tech degree (Powered by Virtusa) with
                  the objective to provide accelerated advanced industry-focused learning. Emerged
                  in the academic year 2021&ndash;2022, the integrated program inherits the core
                  curriculum from the CSE department and provides a platform for learning and
                  practicing real-time projects with experienced staff from industrial
                  backgrounds.
                </p>
                <ul className="tech-tags" role="list" aria-label="Core department technologies">
                  {DEPARTMENT_TECHNOLOGIES.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </article>
            </div>

            <div className="vm-grid">
              <article className="vision-card">
                <h3>Department Vision</h3>
                <p>
                  To be a pioneer in providing industry and research focused integrated
                  curriculum in computer science and engineering and to transform young minds to
                  sustain technically and compete globally with enriched, ethical and moral values
                  to serve the nation and beyond.
                </p>
              </article>

              <article className="info-card">
                <h3>Department Mission</h3>
                <p>
                  M.Tech Computer Science &amp; Engineering, Sri Sairam Engineering College is
                  committed to:
                </p>
                <ul className="mission-list" role="list">
                  {DEPARTMENT_MISSIONS.map((m) => (
                    <li key={m.code}>
                      <span className="mission-code">{m.code}</span>
                      <span>{m.text}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* Organising Committee */}
        <section id="committee" className="section section-light">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Leadership</span>
              <h2>Organising Committee</h2>
              <p>
                Guided by the institutional leadership and faculty of the Department of Computer
                Science and Engineering (5 Years Integrated).
              </p>
            </div>

            <ul className="committee-grid" role="list">
              {ORGANISING_COMMITTEE.map((member) => (
                <li
                  key={`${member.role}-${member.name}`}
                  className={
                    member.highlight ? 'committee-card highlight' : 'committee-card'
                  }
                >
                  <span className="committee-role">{member.role}</span>
                  <span className="committee-name">{member.name}</span>
                  <span className="committee-title">{member.designation}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Registration Details & Address for Communication */}
        <section id="registration" className="section section-dark">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Join the Programme</span>
              <h2>Registration &amp; Communication</h2>
              <p>
                Proposed capacity of 60 participants. Review key programme logistics below or
                reach out directly to the STTP Coordinator for updates.
              </p>
            </div>

            <div className="reg-contact-grid">
              <div className="reg-card">
                <h3>Registration Details &amp; Key Dates</h3>
                <dl className="detail-dl">
                  <div className="detail-row">
                    <dt>Programme Dates</dt>
                    <dd>
                      <span className="tba-pill">To be announced</span>
                    </dd>
                  </div>
                  <div className="detail-row">
                    <dt>Fee / Mode</dt>
                    <dd>
                      <span className="tba-pill">To be announced</span>
                    </dd>
                  </div>
                  <div className="detail-row">
                    <dt>Proposed Capacity</dt>
                    <dd>60 Participants</dd>
                  </div>
                  <div className="detail-row">
                    <dt>Morning Session</dt>
                    <dd>9:30 AM to 12:30 PM</dd>
                  </div>
                  <div className="detail-row">
                    <dt>Afternoon Session</dt>
                    <dd>1:30 PM to 3:30 PM</dd>
                  </div>
                  <div className="detail-row">
                    <dt>Registration Link</dt>
                    <dd>
                      <span className="tba-pill">Registration link to be announced</span>
                    </dd>
                  </div>
                </dl>

                <div className="hero-actions hero-actions-flush">
                  <RegisterInterestButton label="Express Interest via Email" />
                  <a className="btn btn-secondary" href={BROCHURE_PDF_PATH} download>
                    <span>Download Official Brochure</span>
                  </a>
                </div>
              </div>

              <div className="contact-card">
                <h3>Address for Communication</h3>
                <p className="contact-person">{COORDINATOR_CONTACT.name}</p>
                <p className="contact-affil">
                  {COORDINATOR_CONTACT.role}
                  <br />
                  {COORDINATOR_CONTACT.department}
                  <br />
                  {COORDINATOR_CONTACT.institution}
                </p>

                <ul className="contact-links" role="list">
                  <li>
                    <a href={COORDINATOR_CONTACT.phoneHref}>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      <span>{COORDINATOR_CONTACT.phoneDisplay}</span>
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${COORDINATOR_CONTACT.email}`}>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                      <span>{COORDINATOR_CONTACT.email}</span>
                    </a>
                  </li>
                </ul>

                <CopyEmailButton />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">
                <Image
                  src="/assets/sairam-crest.png"
                  alt="Sri Sairam Engineering College crest"
                  width={301}
                  height={301}
                />
                <div>
                  <h3>Sri Sairam Engineering College</h3>
                  <p className="footer-autonomous">An Autonomous Institution</p>
                  <p className="footer-accred">
                    Affiliated to Anna University &amp; Approved by AICTE, New Delhi.
                    <br />
                    Accredited by NBA and NAAC &ldquo;A+&rdquo; | IS/ISO 21001:2018 (EOMS)
                    Certified by BIS &amp; NIRF Ranked Institution.
                  </p>
                </div>
              </div>
              <div className="footer-initiatives">
                <Image
                  src="/assets/initiatives-badges.png"
                  alt="Sairam RAISE, Sairam EOMS, Sairam SDG Action Program, NIRF, Institution's Innovation Council, and UN Sustainable Development Goals 4 and 9"
                  width={976}
                  height={320}
                />
              </div>
            </div>

            <div>
              <h3 className="footer-heading">Campus Address</h3>
              <address className="footer-address">
                Sri Sairam Engineering College
                <br />
                Sai Leo Nagar, West Tambaram,
                <br />
                Chennai - 600 044, Tamil Nadu, India
                <br />
                Website:{' '}
                <a
                  href="https://www.sairam.edu.in"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  www.sairam.edu.in
                </a>
              </address>
            </div>

            <div>
              <h3 className="footer-heading">Administrative Office</h3>
              <address className="footer-address">
                &ldquo;Sai Bhavan&rdquo;, 31B, Madley Road,
                <br />
                T.Nagar, Chennai - 600 017
                <br />
                Phone: <a href="tel:+914442267777">044-4226 7777</a>
                <br />
                Group Portal:{' '}
                <a
                  href="https://www.sairamgroup.in"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  www.sairamgroup.in
                </a>
              </address>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              GEN-TWIN Six-Day STTP &bull; Dept. of M.Tech. CSE (5 Years Integrated), Powered by
              Virtusa
            </span>
            <span>Sri Sairam Engineering College, Chennai</span>
          </div>
        </div>
      </footer>
    </InterestModalProvider>
  );
}
