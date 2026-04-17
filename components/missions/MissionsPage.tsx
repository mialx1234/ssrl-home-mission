"use client";

import { useEffect, useRef } from "react";
import MissionSection from "./MissionSection";
import { missions } from "./missionsData";
import styles from "./MissionsPage.module.css";

class Particle {
  angle: number;
  distance: number;
  speed: number;
  size: number;
  opacity: number;
  x: number;
  y: number;

  constructor() {
    this.angle = Math.random() * Math.PI * 2;
    this.distance = Math.random() * 450 + 100;
    this.speed = Math.random() * 0.0006 + 0.0002;
    this.size = Math.random() * 1.2;
    this.opacity = Math.random() * 0.5;
    this.x = 0;
    this.y = 0;
  }

  update(width: number, height: number, bhPos: { x: number; y: number }) {
    this.angle += this.speed;
    this.x = width / 2 + bhPos.x + Math.cos(this.angle) * this.distance;
    this.y = height / 2 + bhPos.y + Math.sin(this.angle) * this.distance;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

class Dust {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  opacity: number;

  constructor(width: number, height: number) {
    this.x = Math.random() * (width * 0.3);
    this.y = Math.random() * height;
    this.size = Math.random() * 1.5;
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.4;
  }

  update(width: number, height: number) {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > width * 0.35) this.vx *= -1;
    if (this.y < 0 || this.y > height) this.vy *= -1;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

export default function MissionsPage() {
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const dustCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const lightBeamRef = useRef<HTMLDivElement | null>(null);
  const blackHoleRef = useRef<HTMLDivElement | null>(null);
  const snapContainerRef = useRef<HTMLDivElement | null>(null);
  const progressDotRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const particleCanvas = particleCanvasRef.current;
    const dustCanvas = dustCanvasRef.current;
    const bgLayer = bgLayerRef.current;
    const lightBeam = lightBeamRef.current;
    const blackHole = blackHoleRef.current;
    const snapContainer = snapContainerRef.current;
    const progressDot = progressDotRef.current;
    const header = headerRef.current;

    if (
      !particleCanvas ||
      !dustCanvas ||
      !bgLayer ||
      !lightBeam ||
      !blackHole ||
      !snapContainer ||
      !progressDot ||
      !header
    ) {
      return;
    }

    const ctx = particleCanvas.getContext("2d");
    const dtx = dustCanvas.getContext("2d");

    if (!ctx || !dtx) return;

    let width = 0;
    let height = 0;
    let animationFrameId = 0;

    const particles: Particle[] = [];
    const dustParticles: Dust[] = [];
    const mouse = { x: 0, y: 0 };
    const bhPos = { x: 0, y: 0 };

    const resize = () => {
      width = particleCanvas.width = dustCanvas.width = window.innerWidth;
      height = particleCanvas.height = dustCanvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 350; i++) particles.push(new Particle());
    for (let i = 0; i < 60; i++) dustParticles.push(new Dust(width, height));

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX - width / 2) * 0.04;
      mouse.y = (e.clientY - height / 2) * 0.04;
    };

    const handleScroll = () => {
      const scrollTop = snapContainer.scrollTop;
      const scrollHeight = snapContainer.scrollHeight - window.innerHeight;
      const totalScrollPercent = scrollHeight > 0 ? scrollTop / scrollHeight : 0;

      bgLayer.style.opacity = String(
        Math.max(0, 1 - scrollTop / (window.innerHeight * 0.8))
      );

      if (scrollTop > window.innerHeight * 0.3) {
        lightBeam.style.opacity = "1";
        dustCanvas.style.opacity = "1";
      } else {
        lightBeam.style.opacity = "0";
        dustCanvas.style.opacity = "0";
      }

      header.classList.toggle(styles.scrolled, scrollTop > 50);

      const dotTop = 10 + totalScrollPercent * 80;
      progressDot.style.top = `${dotTop}%`;
    };

    snapContainer.addEventListener("mousemove", handleMouseMove);
    snapContainer.addEventListener("scroll", handleScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const target = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            target.classList.add(styles.visible);
          } else {
            target.classList.remove(styles.visible);
          }
        });
      },
      { threshold: 0.2 }
    );

    const fadeElements = snapContainer.querySelectorAll(`.${styles.fadeInElement}`);
    fadeElements.forEach((el) => observer.observe(el));

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      dtx.clearRect(0, 0, width, height);

      bhPos.x += (mouse.x - bhPos.x) * 0.03;
      bhPos.y += (mouse.y - bhPos.y) * 0.03;

      blackHole.style.transform = `translate(calc(-50% + ${bhPos.x}px), calc(-50% + ${bhPos.y}px))`;

      particles.forEach((p) => {
        p.update(width, height, bhPos);
        p.draw(ctx);
      });

      dustParticles.forEach((d) => {
        d.update(width, height);
        d.draw(dtx);
      });

      animationFrameId = window.requestAnimationFrame(animate);
    };

    animate();
    handleScroll();

    return () => {
      window.removeEventListener("resize", resize);
      snapContainer.removeEventListener("mousemove", handleMouseMove);
      snapContainer.removeEventListener("scroll", handleScroll);
      observer.disconnect();
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className={styles.pageRoot}>
      <header ref={headerRef} className={styles.mainHeader}>
        <div className={styles.headerContainer}>
          <nav className={styles.nav}>
            <a href="/" className={styles.logoLink}>
              <img
                src="/images/ssrl.svg"
                width="100"
                alt="SSRL Logo"
                className={styles.logo}
              />
            </a>

            <ul className={styles.navLinks}>
              <li><a href="/">Home</a></li>
              <li><a href="/missions">Mission</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <div ref={bgLayerRef} className={styles.bgLayer}>
        <div ref={blackHoleRef} className={styles.blackHoleVoid} />
        <canvas ref={particleCanvasRef} className={styles.particleCanvas} />
      </div>

      <div ref={lightBeamRef} className={styles.lightBeam} />
      <canvas ref={dustCanvasRef} className={styles.dustCanvas} />

      <div className={styles.globalTimelineTrack}>
        <div className={styles.verticalTrack}>
          <div ref={progressDotRef} className={styles.progressDot} />
        </div>
      </div>

      <div ref={snapContainerRef} className={styles.snapContainer}>
        <section className={`${styles.snapSection} ${styles.hero}`}>
          <div className={styles.interface}>
            <div className={styles.topText}>SSRL</div>
            <h1 className={styles.mainTitle}>
              <em>MISSIONS</em>
            </h1>
            <div className={styles.bottomScrollHint}>DISCOVER MISSIONS</div>
          </div>
        </section>

        {missions.map((mission) => (
          <MissionSection key={mission.title} mission={mission} />
        ))}
      </div>

      <div className={styles.globalFooter}>UGA SSRL</div>
    </div>
  );
}