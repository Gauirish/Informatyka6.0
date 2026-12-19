'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Menu, X, ChevronUp, ChevronDown, Minus, Users, Calendar, GraduationCap, MapPin } from 'lucide-react';

const word = "INFORMATYKA 6.0";


const colleges = [
  { name: "Toc H Institute of Science and Technology", points: 975, rankChange: 0, hub: "Kochi Hub" },
  { name: "St. Joseph's College of Engineering and Technology", points: 45, rankChange: 0, hub: "Kochi Hub" },
  { name: "Adi Shankara Institute of Engineering and Technology", points: -35, rankChange: 0, hub: "Kochi Hub" },
  { name: "CUSAT", points: 315, rankChange: 0, hub: "Kochi Hub" },
  { name: "Federal Institute of Science and Technology", points: -65, rankChange: 0, hub: "Kochi Hub" },
  { name: "Govt. Model Engineering College Thrikkakara", points: 75, rankChange: 0, hub: "Kochi Hub" },
  { name: "Mar Athanasius College of Engineering", points: 155, rankChange: 0, hub: "Kochi Hub" },
  { name: "Mar Baselios Institute of Technology and Science", points: 70, rankChange: 0, hub: "Kochi Hub" },
  { name: "Rajagiri School of Engineering & Technology", points: 65, rankChange: 0, hub: "Kochi Hub" },
  { name: "SCMS School of Engineering and Technology", points: 100, rankChange: 0, hub: "Kochi Hub" },
  { name: "Muthoot Institute of Technology & Science", points: 55, rankChange: 0, hub: "Kochi Hub" },
  { name: "Sree Narayana Gurukulam College of Engineering", points: 45, rankChange: 0, hub: "Kochi Hub" },
  { name: "VISAT Engineering College", points: 195, rankChange: 0, hub: "Kochi Hub" },
  { name: "Rajiv Gandhi Institute of Technology", points: 95, rankChange: 0, hub: "Kochi Hub" },
  { name: "College of Engineering Kidangoor", points: 350, rankChange: 0, hub: "Kochi Hub" },
  { name: "Mangalam College of Engineering", points: 130, rankChange: 0, hub: "Kochi Hub" },
  { name: "Amal Jyothi College of Engineering", points: -85, rankChange: 0, hub: "Kochi Hub" },
  { name: "Government Engineering College, Idukki", points: 250, rankChange: 0, hub: "Kochi Hub" },
  { name: "College of Engineering, Munnar", points: 0, rankChange: 0, hub: "Kochi Hub" },
  { name: "Government Engineering College, Thrissur", points: 530, rankChange: 0, hub: "Kochi Hub" },
  { name: "Sahrdaya College of Engineering and Technology", points: 315, rankChange: 0, hub: "Kochi Hub" },
  { name: "College of Engineering, Chengannur", points: 410, rankChange: 0, hub: "Kochi Hub" },
  { name: "Sree Buddha College of Engineering,Pattoor", points: 195, rankChange: 0, hub: "Kochi Hub" },
  { name: "Carmel college of Engineering and Technology", points: 235, rankChange: 0, hub: "Kochi Hub" },
  { name: "College of Engineering Poonjar", points: -115, rankChange: 0, hub: "Kochi Hub" },
  { name: "ViswaJyothi College of Engineering", points: 10, rankChange: 0, hub: "Kochi Hub" },
  { name: "Providence College of Engineering", points: 155, rankChange: 0, hub: "Kochi Hub" },
  { name: "KMEA College Of Engg", points: 0, rankChange: 0, hub: "Kochi Hub" },
  { name: "Mar Baselious Kuttikanam", points: 0, rankChange: 0, hub: "Kochi Hub" },

  { name: "College of Engineering, Vadakara", points: 0, rankChange: 0, hub: "Malabar Hub" },
  { name: "College of Engineering, Kannur", points: 0, rankChange: 0, hub: "Malabar Hub" },
  { name: "Government Engineering College, Kozhikode", points: 10, rankChange: 0, hub: "Malabar Hub" },
  { name: "MES College of Engineering, Kuttipuram", points: 105, rankChange: 0, hub: "Malabar Hub" },
  { name: "Vimal Jyothi Engineering College, Chempri", points: 25, rankChange: 0, hub: "Malabar Hub" },
  { name: "Government Engineering College Palakkad", points: 85, rankChange: 0, hub: "Malabar Hub" },
  { name: "Mea Engineering College, Perinthalmanna", points: 90, rankChange: 0, hub: "Malabar Hub" },
  { name: "LBS College of Engineering, Kasargod", points: 40, rankChange: 0, hub: "Malabar Hub" },
  { name: "Government Engineering College, Wayanad", points: 210, rankChange: 0, hub: "Malabar Hub" },
  { name: "NSS College of Engineering, Palakkad", points: 0, rankChange: 0, hub: "Malabar Hub" },
  { name: "NIT Calicut", points: -20, rankChange: 0, hub: "Malabar Hub" },

  { name: "Mohandas College of Engineering & Technology", points: 80, rankChange: 0, hub: "Travancore Hub" },
  { name: "Government Engineering College, Bartonhill", points: 360, rankChange: 0, hub: "Travancore Hub" },
  { name: "Sree Chitra Thirunal College Of Engineering", points: 245, rankChange: 0, hub: "Travancore Hub" },
  { name: "College of Engineering Trivandrum", points: 110, rankChange: 0, hub: "Travancore Hub" },
  { name: "Baselios Mathews II College of Engineering", points: 615, rankChange: 0, hub: "Travancore Hub" },
  { name: "TKM Institute of Technology", points: -15, rankChange: 0, hub: "Travancore Hub" },
  { name: "College Of Engineering Adoor", points: 160, rankChange: 0, hub: "Travancore Hub" },
  { name: "TKM College of Engineering", points: -15, rankChange: 0, hub: "Travancore Hub" },
  { name: "Rajadhani Institute of Engineering & Technology", points: -10, rankChange: 0, hub: "Travancore Hub" },
  { name: "College of Engineering Attingal", points: 95, rankChange: 0, hub: "Travancore Hub" },
  { name: "Mar Baselious College of Engineering and Technology", points: 75, rankChange: 0, hub: "Travancore Hub" },
  { name: "College of Engineering Kallopara", points: 70, rankChange: 0, hub: "Travancore Hub" },
  { name: "LBS Institute of Technology for Women", points: 165, rankChange: 0, hub: "Travancore Hub" },
];

interface StatCardProps {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  targetNumber: number;
  suffix?: string;
  label: string;
  desc: string;
}

function StatCard({ icon: Icon, targetNumber, suffix = "", label, desc }: StatCardProps) {
  const [count, setCount] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (!('IntersectionObserver' in window)) {
      setCount(targetNumber);
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 1600;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easeOut * targetNumber));

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(targetNumber);
            }
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.15 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated, targetNumber]);

  return (
    <div ref={cardRef} className="stat-card">
      <div className="stat-icon-wrapper">
        <Icon size={28} />
      </div>
      <div className="stat-number">
        {(hasAnimated ? count : targetNumber).toLocaleString()}{suffix}
      </div>
      <div className="stat-label">{label}</div>
      <p className="stat-desc">{desc}</p>
    </div>
  );
}


export default function Home() {
  const router = useRouter();
  const [animationStep, setAnimationStep] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedHub, setSelectedHub] = useState<string>("All");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const filteredColleges = selectedHub === "All" 
    ? colleges 
    : colleges.filter(college => college.hub === selectedHub);

  const sortedColleges = [...filteredColleges].sort((a, b) => b.points - a.points);
  
  let currentRank = 1;
  const rankedColleges = sortedColleges.map((college, index, arr) => {
    if (index > 0 && college.points < arr[index - 1].points) {
      currentRank++;
    }
    return { ...college, rank: currentRank };
  });

  const scrollToLeaderboard = () => {
    const element = document.querySelector('.leaderboard-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    // Check if user has already seen the intro animation in this session
    const hasSeenIntro = sessionStorage.getItem('hasSeenIntro');
    if (hasSeenIntro === 'true') {
      setAnimationStep(4);
      return;
    }

    // Set the flag immediately so that any subsequent reload/navigation skips it
    try {
      sessionStorage.setItem('hasSeenIntro', 'true');
    } catch (e) {
      console.warn('sessionStorage is not available:', e);
    }

    // Stage 1: Trigger immediately (fade in starts)
    setAnimationStep(1);

    // Stage 2: Trigger zoom into the center at 2.5s (after 6.0 is fully loaded)
    const zoomTimeout = setTimeout(() => {
      setAnimationStep(2);
    }, 2500);

    // Stage 3: Fade out intro overlay at 3.8s (after 1.3s of zoom transition)
    const fadeOverlayTimeout = setTimeout(() => {
      setAnimationStep(3);
    }, 3800);

    // Stage 4: Completely remove overlay at 4.4s (600ms of overlay fade-out)
    const removeOverlayTimeout = setTimeout(() => {
      setAnimationStep(4);
    }, 4400);

    return () => {
      clearTimeout(zoomTimeout);
      clearTimeout(fadeOverlayTimeout);
      clearTimeout(removeOverlayTimeout);
    };
  }, []);

  // Background Particle & Fiber Animation Engine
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

    // Track mouse coordinates for subtle gravitational interaction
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

    // Particle configuration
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
        this.vx = (Math.random() - 0.5) * 0.32; // Very slow drift velocity
        this.vy = (Math.random() - 0.5) * 0.32;
        this.baseRadius = Math.random() * 1.5 + 0.6;
        this.radius = this.baseRadius;
        this.colorVal = Math.random();
        this.alpha = Math.random() * 0.45 + 0.15; // Soft opacity ranges
        this.pulseTime = Math.random() * 100;
        this.pulseSpeed = Math.random() * 0.015 + 0.005;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce back from boundaries
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Subtle repulsion away from mouse pointer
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

        // Keep drifting speed slow and smooth
        const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
        if (speed > 0.8) {
          this.vx = (this.vx / speed) * 0.8;
          this.vy = (this.vy / speed) * 0.8;
        }

        // Organic pulsing radius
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
    const particleCount = 100;
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Long cosmic waving fiber lines
    const fibers: {
      yRatio: number;
      amplitude: number;
      speed: number;
      phase: number;
      frequency: number;
      color: string;
      lineWidth: number;
    }[] = [];
    const numFibers = 6;
    for (let i = 0; i < numFibers; i++) {
      fibers.push({
        yRatio: 0.15 + (i * 0.14),
        amplitude: Math.random() * 35 + 20,
        speed: Math.random() * 0.002 + 0.001,
        phase: Math.random() * Math.PI * 2,
        frequency: Math.random() * 0.0025 + 0.0012,
        color: i % 2 === 0 ? 'rgba(40, 40, 40, 0.08)' : 'rgba(94, 22, 56, 0.05)',
        lineWidth: Math.random() * 1.2 + 0.6
      });
    }

    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      time += 1;

      // Draw waving continuous cosmic fibers in background
      fibers.forEach((fiber) => {
        ctx.beginPath();
        const centerY = height * fiber.yRatio;

        for (let x = 0; x < width; x += 12) {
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


        ctx.shadowBlur = 5;
        ctx.shadowColor = '#282828';
        ctx.stroke();
        ctx.shadowBlur = 0;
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

  // CSS variables for zoom animation inline styles
  const introOverlayClass = `intro-overlay 
    ${animationStep >= 2 ? 'fade-to-white' : ''} 
    ${animationStep >= 3 ? 'hidden-overlay' : ''}`;

  return (
    <>
      {/* 1. Intro Animation Overlay */}
      {animationStep < 4 && (
        <div className={introOverlayClass}>
          <div
            className={`intro-text-wrapper ${animationStep >= 2 ? 'zoomed' : ''}`}
          >
            <h1 className="intro-heading">
              {word.split('').map((char, index) => {
                const isGold = index >= 12;
                return (
                  <span
                    key={index}
                    className={`intro-letter ${isGold ? 'gold-text' : ''}`}
                    style={char === ' ' ? { width: '0.25em' } : undefined}
                  >
                    {char}
                  </span>
                );
              })}
            </h1>
          </div>
        </div>
      )}

      {/* 2. Main Premium Landing Page */}
      <div className={`landing-container ${animationStep >= 3 ? 'visible' : ''}`}>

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
          {/* Mobile Menu Button (Hamburger / Morph to Cross) */}
          <button className="menu-toggle-btn" aria-label="Toggle Menu" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </header>

        {/* Hero Cover Section */}
        <main className="landing-hero">
          <canvas ref={canvasRef} className="hero-particles-canvas" />
          <div className="hero-text-block">
            <span className="hero-subheading">Women in Computing presents</span>
            <h1 className="hero-main-title">
              INFORMATYKA <span className="title-gold">6.0</span>
            </h1>
            <p className="hero-description">
              Join us for an exciting series of events, brought to you by the <strong>IEEE Computer Society Kerala Chapter Women in Computing</strong>. Discover inspiring stories, fresh perspectives, and the latest innovations. It is more than an event - it’s a celebration of ideas, creativity, and the power of community.
            </p>
            <div className="hero-btn-group">
              <button onClick={() => router.push('/know-more')} className="know-more-btn">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  width="18"
                  height="18"
                  className="question-icon"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
                <span>Know more about 6.0</span>
              </button>

              <button className="leaderboard-scroll-btn" onClick={scrollToLeaderboard}>
                <span>Current leaderboard</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  width="16"
                  height="16"
                  className="leaderboard-arrow-icon"
                >
                  <path d="m21 16-4 4-4-4" />
                  <path d="M17 20V4" />
                  <path d="m3 8 4-4 4 4" />
                  <path d="M7 4v16" />
                </svg>
              </button>
            </div>
          </div>
        </main>

        {/* Impact & Milestones Section */}
        <section className="stats-section">
          <div className="stats-container">
            <div className="stats-header">
              <span className="stats-badge">Our Impact</span>
              <h2 className="stats-title">Informatyka 6.0 Reach</h2>
              <p className="stats-subtitle">
                Inspiring minds, driving innovation, and celebrating technology across Kerala.
              </p>
            </div>

            <div className="stats-grid">
              <StatCard
                icon={Users}
                targetNumber={11500}
                suffix="+"
                label="People Reached"
                desc="Event reached 11,500+ students and tech enthusiasts across communities."
              />
              <StatCard
                icon={Calendar}
                targetNumber={240}
                suffix="+"
                label="Events Conducted"
                desc="240+ workshops, competitions, talks, and technical sessions conducted."
              />
              <StatCard
                icon={GraduationCap}
                targetNumber={50}
                suffix="+"
                label="Colleges Participating"
                desc="Active IEEE Computer Society Student Branch Chapters collaborating together."
              />
              <StatCard
                icon={MapPin}
                targetNumber={3}
                suffix=""
                label="Regional Hubs"
                desc="Connecting institutions across Kochi, Malabar, and Travancore Hubs."
              />
            </div>
          </div>
        </section>

        {/* Leaderboard Section */}
        <section className="leaderboard-section" id="leaderboard">

          <div className="leaderboard-container">
            <h2 className="leaderboard-title">Current Leaderboard</h2>
            <p className="leaderboard-subheading">Who will claim the top spot?</p>
            
            <div className="hub-filter-container" style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '30px', flexWrap: 'wrap' }}>
              {["All", "Travancore Hub", "Kochi Hub", "Malabar Hub"].map(hub => (
                <button 
                  key={hub} 
                  onClick={() => setSelectedHub(hub)}
                  className={`hub-filter-btn ${selectedHub === hub ? 'active' : ''}`}
                  style={{
                    padding: '8px 20px',
                    borderRadius: '25px',
                    border: '1px solid #5E1638',
                    backgroundColor: selectedHub === hub ? '#5E1638' : 'transparent',
                    color: selectedHub === hub ? '#fff' : '#5E1638',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    fontWeight: 600,
                    fontSize: '14px'
                  }}
                >
                  {hub}
                </button>
              ))}
            </div>

            {<div className="leaderboard-list">
              {rankedColleges.map((college, index) => (
                <div key={index} className="leaderboard-card">
                  <div className="leaderboard-rank-wrapper">
                    <span
                      className="leaderboard-rank"
                      style={{
                        color: college.rank === 1 ? '#FFD700' : college.rank === 2 ? '#C0C0C0' : college.rank === 3 ? '#CD7F32' : undefined
                      }}
                    >
                      {String(college.rank).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="leaderboard-college-info">
                    <span className="leaderboard-college-name">
                      {college.name}
                    </span>
                  </div>
                  <div className="leaderboard-points-wrapper">
                    <span className="leaderboard-points">
                      {college.points} pts
                    </span>
                    {college.rankChange > 0 && (
                      <span className="rank-change-up" title={`Gained ${college.rankChange} ranks`}>
                        <ChevronUp size={16} style={{ marginRight: '2px' }} />
                        {college.rankChange}
                      </span>
                    )}
                    {college.rankChange < 0 && (
                      <span className="rank-change-down" title={`Lost ${Math.abs(college.rankChange)} ranks`}>
                        <ChevronDown size={16} style={{ marginRight: '2px' }} />
                        {Math.abs(college.rankChange)}
                      </span>
                    )}
                    {college.rankChange === 0 && (
                      <span className="rank-change-neutral" title="No change in rank">
                        <Minus size={14} />
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>}
          </div>
        </section>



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
