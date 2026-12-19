'use client';

import { useEffect, useState, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

export default function KnowMorePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Background Particle & Fiber Animation Engine (Shared)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const mouse = { x: -9999, y: -9999, active: false };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      mouse.active = false;
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      baseRadius: number;
      radius: number;
      colorVal: number;
      alpha: number;
      pulseTime: number;
      pulseSpeed: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.32;
        this.vy = (Math.random() - 0.5) * 0.32;
        this.baseRadius = Math.random() * 1.5 + 0.6;
        this.radius = this.baseRadius;
        this.colorVal = Math.random();
        this.alpha = Math.random() * 0.45 + 0.15;
        this.pulseTime = Math.random() * 100;
        this.pulseSpeed = Math.random() * 0.015 + 0.005;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        if (mouse.active) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            const force = (180 - dist) / 180 * 0.04;
            this.vx -= (dx / dist) * force;
            this.vy -= (dy / dist) * force;
          }
        }

        const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
        if (speed > 0.8) {
          this.vx = (this.vx / speed) * 0.8;
          this.vy = (this.vy / speed) * 0.8;
        }

        this.pulseTime += this.pulseSpeed;
        this.radius = this.baseRadius + Math.sin(this.pulseTime) * 0.4;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        
        let color = 'rgba(40, 40, 40,'; // Accent color #282828
        if (this.colorVal < 0.35) {
          color = 'rgba(140, 116, 129,'; // Soft Plum-Grey (visible on white)
        } else if (this.colorVal < 0.7) {
          color = 'rgba(94, 22, 56,'; // Medium Plum
        }
        
        ctx.fillStyle = color + this.alpha + ')';
        ctx.fill();
      }
    }

    const particles: Particle[] = [];
    const particleCount = 80;
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const fibers: {
      yRatio: number;
      amplitude: number;
      speed: number;
      phase: number;
      frequency: number;
      color: string;
      lineWidth: number;
    }[] = [];
    const numFibers = 4;
    for (let i = 0; i < numFibers; i++) {
      fibers.push({
        yRatio: 0.2 + (i * 0.2),
        amplitude: Math.random() * 30 + 15,
        speed: Math.random() * 0.0015 + 0.0008,
        phase: Math.random() * Math.PI * 2,
        frequency: Math.random() * 0.002 + 0.001,
        color: i % 2 === 0 ? 'rgba(40, 40, 40, 0.08)' : 'rgba(94, 22, 56, 0.05)',
        lineWidth: Math.random() * 1.0 + 0.5
      });
    }

    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      time += 1;

      fibers.forEach((fiber) => {
        ctx.beginPath();
        const centerY = height * fiber.yRatio;
        for (let x = 0; x < width; x += 15) {
          const angle = x * fiber.frequency + fiber.phase + (time * fiber.speed);
          const y = centerY + Math.sin(angle) * fiber.amplitude + Math.cos(angle * 0.4) * (fiber.amplitude * 0.35);
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.strokeStyle = fiber.color;
        ctx.lineWidth = fiber.lineWidth;
        ctx.stroke();
      });

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <div className="landing-container visible">
        <canvas ref={canvasRef} className="hero-particles-canvas" />

        {/* Navigation */}
        <header className="nav-header">
          <div className="nav-logo">
            {(() => {
              let delayIndex = 0;
              return "INFORMATYKA 6.0".split('').map((char, index) => {
                const isSpace = char === ' ';
                if (isSpace) {
                  return (
                    <span key={index} style={{ width: '0.22em', display: 'inline-block' }}>
                      &nbsp;
                    </span>
                  );
                }
                const isGold = index >= 12;
                const delay = `${delayIndex * 0.06}s`;
                delayIndex++;
                return (
                  <span 
                    key={index} 
                    className={`logo-letter ${isGold ? 'logo-gold' : ''}`}
                    style={{ animationDelay: delay }}
                  >
                    {char}
                  </span>
                );
              });
            })()}
          </div>
          <ul className="nav-links">
            <li><Link href="/" className="nav-link">Home</Link></li>
            <li><Link href="/about" className="nav-link">About</Link></li>
            <li><Link href="/gallery" className="nav-link">Gallery</Link></li>
            <li><Link href="/contact" className="nav-link">Contact</Link></li>
          </ul>
          <button className="menu-toggle-btn" aria-label="Toggle Menu" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </header>

        {/* Timeline Content */}
        <main className="know-more-container">
          <div className="know-more-hero">
            <h1 className="about-main-title know-more-title">
              INFORMATYKA <span className="title-gold">6.0</span>
            </h1>
            <p className="know-more-motto">INSPIRE. CREATE. EMPOWER.</p>
            <p className="know-more-lead">
              A statewide movement for technology, innovation and inclusion.
            </p>
          </div>

          {/* Section 1: Introduction */}
          <div className="info-intro-card">
            <h2 className="info-section-title">What is Informatyka?</h2>
            <div className="info-intro-body">
              <p className="info-intro-text">
                Informatyka is the annual flagship initiative of the <strong>IEEE Computer Society Kerala Chapter – Women in Computing (WiC)</strong>, bringing together Student Branch Chapters (SBCs) from across Kerala through a collaborative journey of technology, innovation, leadership and community engagement.
              </p>
              <p className="info-intro-text">
                Connecting 52 Student Branch Chapters across the Travancore, Kochi and Malabar hubs, Informatyka creates a platform for students to explore emerging technologies, develop practical skills, exchange ideas and build meaningful connections.
              </p>
              <p className="info-intro-text">
                More than an event series, Informatyka is a growing ecosystem of opportunities. It takes technology beyond classrooms, brings digital literacy closer to communities, encourages student-led innovation and empowers women to actively shape the future of technology.
              </p>
              <p className="info-intro-text">
                Through five months of structured activities, technical sessions, competitions, workshops, outreach initiatives and regional engagements, Informatyka transforms individual chapter efforts into a unified statewide movement.
              </p>
              <p className="info-tagline-highlight">
                One initiative. Three regional hubs. 52 chapters. One shared vision.
              </p>
            </div>
          </div>

          {/* Section 2: The Informatyka 6.0 Journey */}
          <div className="timeline-header-group">
            <h2 className="timeline-title-main timeline-title-compact">The Informatyka 6.0 Journey</h2>
            <p className="timeline-subtitle">
              A five-month journey designed to move students from inspiration to innovation and from campus engagement to community impact.
            </p>
          </div>

          <div className="timeline-wrapper">

            {/* Phase 1 */}
            <div className="timeline-phase-card">
              <div className="phase-header">
                <span className="phase-number">Phase 01</span>
                <h3 className="phase-title">Event Launch &amp; Onboarding</h3>
                <span className="phase-date">June 2026 | Building the Foundation</span>
              </div>
              <p className="phase-description">
                The beginning of a statewide movement. The opening phase focused on introducing Informatyka 6.0, aligning participating chapters and establishing a common vision for the months ahead.
              </p>
              <ul className="phase-milestones">
                <li><strong>June 23:</strong> Official section-wide launch and kickoff of Informatyka 6.0.</li>
                <li><strong>June 30:</strong> Mandatory execution of one introductory, orientation or brand-onboarding event by every participating Student Branch Chapter.</li>
              </ul>
              <p className="phase-focus">
                <strong>Focus:</strong> Awareness, onboarding and chapter mobilisation.
              </p>
            </div>

            {/* Phase 2 */}
            <div className="timeline-phase-card">
              <div className="phase-header">
                <span className="phase-number">Phase 02</span>
                <h3 className="phase-title">Virtual Technical Tracks</h3>
                <span className="phase-date">July 2026 | Expanding Technical Horizons</span>
              </div>
              <p className="phase-description">
                The second phase brought the participating chapters together through central coordination and technical knowledge-sharing, encouraging students to explore emerging and in-demand technology domains.
              </p>
              <ul className="phase-milestones">
                <li><strong>July 5:</strong> Statewide onboarding and briefing session with all 52 Student Branch Chairs and Women in Computing Leads, introducing leaderboard metrics, reporting guidelines and central drive operations.</li>
                <li><strong>July 31:</strong> Compliance deadline for every participating SBC to conduct at least one mandatory online technical event focusing on relevant and in-demand technology domains.</li>
              </ul>
              <p className="phase-focus">
                <strong>Focus:</strong> Technical exposure, knowledge-sharing and statewide collaboration.
              </p>
            </div>

            {/* Phase 3 */}
            <div className="timeline-phase-card">
              <div className="phase-header">
                <span className="phase-number">Phase 03</span>
                <h3 className="phase-title">Technical Sprints &amp; IEEEXtreme Launch</h3>
                <span className="phase-date">August 2026 | Learn. Practise. Compete.</span>
              </div>
              <p className="phase-description">
                August marked the transition towards intensive technical development, problem-solving and competitive programming. Students were encouraged to strengthen their foundations and prepare for advanced technical challenges.
              </p>
              <ul className="phase-milestones">
                <li><strong>August 1:</strong> Launch of the intensive IEEEXtreme competitive programming training track, supported by mentorship sessions and technical workshops.</li>
                <li><strong>August 31:</strong> Compliance deadline for every participating SBC to successfully conduct a minimum of two technical events.</li>
              </ul>
              <p className="phase-focus">
                <strong>Focus:</strong> DSA, coding, competitive programming, technical upskilling and placement readiness.
              </p>
            </div>

            {/* Phase 4 */}
            <div className="timeline-phase-card">
              <div className="phase-header">
                <span className="phase-number">Phase 04</span>
                <h3 className="phase-title">Launch of TechSavvy &amp; Buildathon</h3>
                <span className="phase-date">September 2026 | Technology with Purpose</span>
              </div>
              <p className="phase-description">
                Moving beyond conventional technical learning, September introduced initiatives that connected innovation with real-world challenges and community needs.
              </p>
              <ul className="phase-milestones">
                <li><strong>September 1:</strong> Statewide rollout of TechSavvy, the rural digital literacy and technology-awareness campaign.</li>
                <li><strong>September 15:</strong> Release of the central Buildathon problem statements and opening of Phase 1 registrations for the statewide Buildathon.</li>
                <li><strong>September 30:</strong> Compliance deadline for every participating SBC to conduct at least one mandatory event.</li>
              </ul>
              <p className="phase-focus">
                <strong>Focus:</strong> Digital inclusion, social impact, ideation and collaborative problem-solving.
              </p>
            </div>

            {/* Phase 5 */}
            <div className="timeline-phase-card">
              <div className="phase-header">
                <span className="phase-number">Phase 05</span>
                <h3 className="phase-title">Regional Hub Meets &amp; Grand Finale</h3>
                <span className="phase-date">October 2026 | Celebrating the Collective Impact</span>
              </div>
              <p className="phase-description">
                The concluding phase brought the statewide community together through regional flagship gatherings, project showcases, networking and recognition of outstanding chapter contributions.
              </p>
              <ul className="phase-milestones">
                <li><strong>October 1–20:</strong> In-person regional flagship meets across the Travancore, Kochi and Malabar hubs, featuring expert panels, networking opportunities and Phase 2 Buildathon final project pitches.</li>
                <li><strong>October 31:</strong> Grand Finale and online closing track, celebrating the journey and crowning the official Informatyka 6.0 Champions.</li>
              </ul>
              <p className="phase-focus">
                <strong>Focus:</strong> Collaboration, innovation showcases, recognition and celebration.
              </p>
            </div>

          </div>

          {/* Section 3: Beyond the Five Months */}
          <div className="info-intro-card beyond-card">
            <h2 className="info-section-title">Beyond the Five Months</h2>
            <div className="info-intro-body">
              <p className="info-intro-text">
                Informatyka 6.0 was built on a simple belief: technology creates its greatest impact when opportunities are accessible to everyone.
              </p>
              <p className="info-intro-text">
                From technical learning and competitive programming to rural digital literacy and student-led innovation, every phase contributed to a larger vision of building a connected, capable and empowered technology community.
              </p>
              <div className="beyond-metrics">
                <span>11,500+ People Reached</span>
                <span className="beyond-divider" aria-hidden="true">|</span>
                <span>240+ Events</span>
                <span className="beyond-divider" aria-hidden="true">|</span>
                <span>50+ Colleges</span>
                <span className="beyond-divider" aria-hidden="true">|</span>
                <span>52 Student Branch Chapters</span>
                <span className="beyond-divider" aria-hidden="true">|</span>
                <span>3 Regional Hubs</span>
              </div>
              <p className="info-intro-text">
                We set out to create opportunities. Together, we built a movement.
              </p>
              <p className="beyond-closing-tagline">
                INFORMATYKA 6.0 — MORE THAN AN EVENT. A MOVEMENT.
              </p>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="footer-container">
          <hr className="footer-line" />
          <div className="footer-content">
            <span className="footer-left">Copyright @ 2026 - All rights are reserved</span>
            <span className="footer-right">IEEE Computer Society Kerala Chapter 2026</span>
          </div>
        </footer>

        {/* Mobile Full-Screen Menu Overlay */}
        <div className={`mobile-menu-overlay ${isMenuOpen ? 'open' : ''}`}>
          <ul className="overlay-links">
            <li>
              <Link href="/" className="overlay-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
            </li>
            <li>
              <Link href="/about" className="overlay-link" onClick={() => setIsMenuOpen(false)}>About</Link>
            </li>
            <li>
              <Link href="/gallery" className="overlay-link" onClick={() => setIsMenuOpen(false)}>Gallery</Link>
            </li>
            <li>
              <Link href="/contact" className="overlay-link" onClick={() => setIsMenuOpen(false)}>Contact</Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
