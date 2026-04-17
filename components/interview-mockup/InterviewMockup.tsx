"use client";

import { useEffect } from "react";
import styles from "./InterviewMockup.module.css";

export default function InterviewMockup() {
    useEffect(() => {
        const header = document.getElementById("main-header");
        const menuToggle = document.getElementById("menu-toggle");
        const navLinks = document.querySelector(`.${styles.navLinks}`);
        const title = document.getElementById("showcase-title");
        const desc = document.getElementById("showcase-desc");
        const counter = document.getElementById("current-step-num");
        const nextBtn = document.getElementById("next-btn");
        const prevBtn = document.getElementById("prev-btn");
        const container = document.getElementById("planet-container");

        const handleScroll = () => {
            if (header) {
                header.classList.toggle(styles.scrolled, window.scrollY > 50);
            }
        };

        window.addEventListener("scroll", handleScroll);

        if (menuToggle && navLinks) {
            menuToggle.addEventListener("click", () => {
                menuToggle.classList.toggle(styles.active);
                navLinks.classList.toggle(styles.active);
            });
        }

        document.querySelectorAll(`.${styles.navLinks} a`).forEach((link) => {
            link.addEventListener("click", () => {
                if (menuToggle && navLinks) {
                    menuToggle.classList.remove(styles.active);
                    navLinks.classList.remove(styles.active);
                }
            });
        });

        const steps = [
            {
                title: "Fully Assembled CubeSat",
                desc: "Use the arrows to disassemble the unit in stages.",
            },
            {
                title: "Solar Panels",
                desc: "Like any other space craft, a CubeSat needs energy to survive. Solar panels provide the satellite with energy so that it can power its systems. Solar panels are the standard of power generation in Low Earth Orbit.",
            },
            {
                title: "The Frame",
                desc: "The frame of the CubeSat holds the parts of the satellite in place like the payloads and core avionics. The frame also helps dissipate excess heat while the satellite is in orbit. When the satellite is launched, the frame helps ensure that all of the parts stay in place and the system is structurally stable.",
            },
            {
                title: "ADCS",
                desc: "The ADCS is the satellite's Attitude Determination and Control System. This is what lets the CubeSat move around and reorient itself in space. While not all CubeSat missions require an ADCS, most missions that require some level of precision will.",
            },
            {
                title: "The Payload",
                desc: "The payload of the CubeSat is the instrument that gathers the primary scientific data in orbit. Every mission has a different payload, so here we have an example camera payload. This system could image the Earth in fine detail from Low Earth Orbit.",
            },
            {
                title: "The Computer",
                desc: "At the heart of the CubeSat is the computer, but don't let its size fool you. Though it may be small, it can be more powerful than the Apollo moon mission's flight computers. Thanks to smart phones, we are able to cram more computational power into a small space than ever before. In some cases, these boards can even run a Linux kernel. Our lab focuses on making these computers stronger and better suited for the space environment.",
            },
        ];

        const directions: Record<number, string> = {
            0: styles.offLeft,
            1: styles.offDown,
            2: styles.offBack,
            3: styles.offBack,
            4: styles.offRight,
            5: styles.offUp,
            6: styles.offDown,
            7: styles.offLeft,
            8: styles.offUp,
            9: styles.offUp,
            10: styles.offDown,
            11: styles.offDown,
            12: styles.offUp,
            13: styles.offFront,
            14: styles.offUp,
            15: styles.offRight,
            16: styles.offFront,
        };

        const stepActions: Record<number, number[]> = {
            1: [0, 1, 2, 14, 15, 16],
            2: [3, 4, 7, 13],
            3: [5, 6],
            4: [12],
            5: [8, 9, 10, 11],
        };

        let currentStep = 0;
        const layers = document.querySelectorAll(`.${styles.stackLayer}`);

        function updateShowcase() {
            layers.forEach((layer) => {
                const idx = parseInt(layer.getAttribute("data-index") || "0", 10);

                layer.classList.remove(
                    styles.offUp,
                    styles.offDown,
                    styles.offLeft,
                    styles.offRight,
                    styles.offFront,
                    styles.offBack,
                    styles.spread,
                    styles.spreadHide
                );

                for (let i = 1; i <= currentStep; i++) {
                    if (stepActions[i] && stepActions[i].includes(idx)) {
                        if (i === 5) {
                            layer.classList.add(styles.spread);
                            setTimeout(() => {
                                if (currentStep === 5) {
                                    layer.classList.add(styles.spreadHide);
                                }
                            }, 1000);
                        } else {
                            layer.classList.add(directions[idx]);
                        }
                    }
                }
            });

            if (title) title.innerText = steps[currentStep].title;
            if (desc) desc.innerText = steps[currentStep].desc;
            if (counter) counter.innerText = String(currentStep + 1);
        }

        const handleNext = () => {
            currentStep = currentStep < steps.length - 1 ? currentStep + 1 : 0;
            updateShowcase();
        };

        const handlePrev = () => {
            currentStep = currentStep > 0 ? currentStep - 1 : steps.length - 1;
            updateShowcase();
        };

        nextBtn?.addEventListener("click", handleNext);
        prevBtn?.addEventListener("click", handlePrev);

        updateShowcase();

        if (container) {
            const numPlanets = 15;
            for (let i = 0; i < numPlanets; i++) {
                const planet = document.createElement("div");
                planet.classList.add(styles.planet);

                const size = Math.random() * 50 + 10;
                const radius =
                    (Math.random() * 0.4 + 0.1) *
                    Math.min(window.innerWidth, window.innerHeight);
                const duration = Math.random() * 100 + 50;
                const direction = Math.random() > 0.5 ? 1 : -1;
                const phase = Math.random() * 100;

                planet.style.width = `${size}px`;
                planet.style.height = `${size}px`;
                planet.style.setProperty("--radius", `${radius}px`);
                planet.style.animationDuration = `${duration}s`;
                planet.style.animationDirection = direction === 1 ? "normal" : "reverse";
                planet.style.background = `linear-gradient(90deg, rgba(20,20,30,1) ${phase - 30
                    }%, rgba(138, 159, 252, 0.4) ${phase}%, rgba(20,20,30,1) ${phase + 30
                    }%)`;

                container.appendChild(planet);
            }
        }

        const faders = document.querySelectorAll(`.${styles.fadeIn}`);
        const appearOnScroll = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add(styles.visible);
                    }
                });
            },
            { threshold: 0.2 }
        );

        faders.forEach((fader) => appearOnScroll.observe(fader));

        return () => {
            window.removeEventListener("scroll", handleScroll);
            nextBtn?.removeEventListener("click", handleNext);
            prevBtn?.removeEventListener("click", handlePrev);
            appearOnScroll.disconnect();
        };
    }, []);

    return (
        <div className={styles.page}>
            <header className={styles.mainHeader} id="main-header">
                <div className={styles.container}>
                    <nav className={styles.nav}>
                        <a href="#" className={styles.logoLink}>
                            <img
                                src="/images/ssrl.svg"
                                width="100"
                                alt="SSRL Logo"
                                className={styles.logo}
                            />
                        </a>

                        <button
                            className={styles.menuToggle}
                            id="menu-toggle"
                            aria-label="Toggle navigation"
                        >
                            <span></span>
                            <span></span>
                            <span></span>
                        </button>

                        <ul className={styles.navLinks}>
                            <li><a href="#about">About</a></li>
                            <li><a href="#cubesat">The CubeSat</a></li>
                            <li><a href="#components">Components</a></li>
                            <li><a href="/missions">Mission</a></li>
                            <li><a href="#join">Join Us</a></li>
                        </ul>
                    </nav>
                </div>
            </header>

            <main>
                <section className={styles.hero}>
                    <div id="planet-container" className={styles.planetContainer}></div>
                    <div className={styles.heroContent}>
                        <h1>
                            Step Into the <span className={styles.highlight}>Future of Space</span>
                        </h1>
                        <p>
                            The Small Satellite Research Laboratory is developing and launching
                            new and innovative technologies into space by utilizing the CubeSat
                            platform.
                        </p>
                    </div>
                </section>

                <div className={styles.sectionDivider}></div>

                <section id="about" className={`${styles.container} ${styles.fadeIn}`}>
                    <h2>Who We Are</h2>
                    <p className={styles.aboutText}>
                        The Small Satellite Research Laboratory (SSRL) is developing and
                        launching new and innovative technologies into space by utilizing the
                        CubeSat platform, a small-scale satellite that is designed for rapid
                        iteration and development. The lab is currently driving technological
                        innovation at UGA through the building of 2 satellites, funded by the
                        Air Force and NASA. The UGA SSRL was founded in 2016, primarily as an
                        avenue for undergraduates to design, build, and test space-ready
                        components. Over the past three years, the SSRL has steadily increased
                        the reach of its research, student involvement, and community
                        enrichment.
                    </p>

                    <div className={styles.partnerLogos}>
                        <img src="/images/air_force_logo.png" alt="Air Force Logo" />
                        <img src="/images/nasa_logo.png" alt="NASA Logo" />
                        <img src="/images/unp_logo3.png" alt="UNP Logo" />
                        <img src="/images/ssrl_logo_long-new.png" alt="SSRL Logo" />
                    </div>
                </section>

                <section id="cubesat" className={`${styles.container} ${styles.fadeIn}`}>
                    <h2>The CubeSat Platform</h2>
                    <p>
                        The CubeSat is a new standard that allows students to access space like
                        never before. These are a class of small satellites composed of modular
                        units 10cm x 10cm x 10cm in size, with a maximum mass of 1.33kg.
                    </p>
                </section>

                <section id="components" className={`${styles.container} ${styles.fadeIn}`}>
                    <h2>Anatomy of a CubeSat</h2>

                    <div className={styles.showcaseWrapper}>
                        <button
                            className={styles.navArrow}
                            id="prev-btn"
                            aria-label="Previous Step"
                        >
                            &lt;
                        </button>

                        <div className={styles.showcaseDisplay}>
                            <div className={styles.imageStack}>
                                <img src="/images/Left_Side_Solar_Panel.png" className={styles.stackLayer} data-index="0" alt="" />
                                <img src="/images/Bottom_Solar_Panel.png" className={styles.stackLayer} data-index="1" alt="" />
                                <img src="/images/Back_Solar_Panel.png" className={styles.stackLayer} data-index="2" alt="" />
                                <img src="/images/Frame_Back.png" className={styles.stackLayer} data-index="3" alt="" />
                                <img src="/images/Back_Frame_End_Plate.png" className={styles.stackLayer} data-index="4" alt="" />
                                <img src="/images/MAI100.png" className={styles.stackLayer} data-index="5" alt="" />
                                <img src="/images/Interface_Module.png" className={styles.stackLayer} data-index="6" alt="" />
                                <img src="/images/Frame_Extention.png" className={styles.stackLayer} data-index="7" alt="" />
                                <img src="/images/GPS_Module.png" className={styles.stackLayer} data-index="8" alt="" />
                                <img src="/images/EPS_Module.png" className={styles.stackLayer} data-index="9" alt="" />
                                <img src="/images/PPM.png" className={styles.stackLayer} data-index="10" alt="" />
                                <img src="/images/Motherboard.png" className={styles.stackLayer} data-index="11" alt="" />
                                <img src="/images/Nanocam.png" className={styles.stackLayer} data-index="12" alt="" />
                                <img src="/images/Frame_Front.png" className={styles.stackLayer} data-index="13" alt="" />
                                <img src="/images/Top_Solar_Panel.png" className={styles.stackLayer} data-index="14" alt="" />
                                <img src="/images/Right_Side_Solar_Panel.png" className={styles.stackLayer} data-index="15" alt="" />
                                <img src="/images/Front_Solar_Panel.png" className={styles.stackLayer} data-index="16" alt="" />
                            </div>
                        </div>

                        <button
                            className={styles.navArrow}
                            id="next-btn"
                            aria-label="Next Step"
                        >
                            &gt;
                        </button>
                    </div>

                    <div className={styles.showcaseInfo}>
                        <div className={styles.stepCounter}>
                            <span id="current-step-num">1</span> / 6
                        </div>
                        <h3 id="showcase-title">Fully Assembled CubeSat</h3>
                        <p id="showcase-desc">Use the arrows to disassemble the unit in stages.</p>
                    </div>
                </section>

                <section id="join" className={`${styles.container} ${styles.fadeIn}`}>
                    <h2>Join Us</h2>
                    <p>If you are a student with an interest in spacecraft, why don't you join us?</p>
                    <a
                        href="https://qualtricsxmfclnmhypx.qualtrics.com/jfe/form/SV_bqhBY8mdHZPuPEG"
                        className={styles.ctaButton}
                    >
                        Apply to the Lab
                    </a>
                </section>
            </main>

            <div className={styles.sectionDivider}></div>

            <footer className={styles.footer}>
                <div className={styles.container}>
                    <p>Mock design by Mia Liang for interview use only.</p>
                </div>
            </footer>
        </div>
    );
}