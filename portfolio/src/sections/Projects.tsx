import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        name: "Hivbnb",
        category: "STAYS & TRAVEL",
        image: "/images/project1.png",
        url: "https://hivbnb.vercel.app",
        description: "A full-stack vacation rental platform for discovering stays, managing listings, and booking securely.",
    },
    {
        name: "Prime Nova",
        category: "E-COMMERCE",
        image: "/images/project2.png",
        url: "https://prime-novaa.vercel.app",
        description: "A polished marketplace for handcrafted products, complete with order tracking and Razorpay payments.",
    },
    {
        name: "Cravio",
        category: "FOOD & DELIVERY",
        image: "/images/project3.png",
        url: "https://cravioo.vercel.app",
        description: "A food delivery experience that makes finding restaurants, exploring menus, and ordering feel effortless.",
    },
    {
        name: "MailGuard",
        category: "EMAIL SECURITY",
        image: "/images/project4.png",
        url: "https://mailguardd.vercel.app",
        description: "A Gmail-connected tool that scans incoming messages and helps flag spam and suspicious emails.",
    },
];

const cardTransforms = [
    "translate(-50%, -50%) translateZ(5rem) scale(1)",
    "translate(-50%, -50%) translateX(var(--side-offset)) translateZ(-7rem) rotateY(24deg) scale(0.82)",
    "translate(-50%, -50%) translateZ(-18rem) scale(0.68)",
    "translate(-50%, -50%) translateX(calc(var(--side-offset) * -1)) translateZ(-7rem) rotateY(-24deg) scale(0.82)",
];

const Projects = () => {
    const sectionRef = useRef<HTMLElement | null>(null);
    const stageRef = useRef<HTMLDivElement | null>(null);
    const [rotationSteps, setRotationSteps] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const activeIndex = (rotationSteps % projects.length + projects.length) % projects.length;

    const rotateProjects = (direction: -1 | 1) => {
        setRotationSteps((current) => current + direction);
    };

    useEffect(() => {
        if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const intervalId = window.setInterval(() => {
            if (!document.hidden) {
                setRotationSteps((current) => current + 1);
            }
        }, 6500);

        return () => window.clearInterval(intervalId);
    }, [isPaused]);

    useGSAP(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        gsap.fromTo(stageRef.current, { opacity: 0, y: 36 }, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: stageRef.current, start: "top 82%", once: true },
        });
    }, { scope: sectionRef });

    return (
        <section id="projects" ref={sectionRef} className="app-showcase projects-showcase xl:min-h-screen">
            <div className="projects-content w-full">
                <div className="projects-label">
                    <p className="text-indigo-300 mb-2 md:mb-3 flex justify-center items-center font-semibold md:text-5xl text-3xl text-center tracking-[0.05em] uppercase relative w-fit mx-auto pb-3 after:content-[''] after:absolute after:left-1/2 after:-bottom-1 after:-translate-x-1/2 after:w-16 after:h-[2px] after:bg-gradient-to-r after:from-transparent after:via-indigo-400 after:to-transparent after:shadow-[0_0_12px_rgba(99,102,241,0.8)]">
                        PROJECTS
                    </p>
                    <p className="mb-2 text-center text-sm tracking-wide text-white/45 md:mb-1 md:text-base">
                        A few things I&apos;ve been building
                    </p>
                </div>

                <div
                    className="project-stage"
                    ref={stageRef}
                    role="region"
                    aria-label="Featured projects"
                    aria-roledescription="carousel"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    onFocus={() => setIsPaused(true)}
                    onBlur={() => setIsPaused(false)}
                >
                    <div className="project-orbit-track">
                        {projects.map((project, index) => {
                            const isActive = index === activeIndex;
                            const position = (index - activeIndex + projects.length) % projects.length;
                            const positionClass = ["is-active", "is-next", "is-far", "is-previous"][position];

                            return (
                                <article
                                    className={`project-wrapper group ${positionClass}`}
                                    key={project.name}
                                    aria-label={`${index + 1} of ${projects.length}: ${project.name}`}
                                    aria-roledescription="slide"
                                    aria-hidden={!isActive}
                                    style={{
                                        transform: cardTransforms[position],
                                    }}
                                >
                                    <div className="image-wrapper">
                                        <img src={project.image} alt={`${project.name} project preview`} />
                                        <span className="project-orbit" aria-hidden="true" />
                                        <span className="project-count">
                                            <span>{String(index + 1).padStart(2, "0")}</span>
                                            <span className="project-count-divider" />
                                            <span>{String(projects.length).padStart(2, "0")}</span>
                                        </span>
                                        <span className="project-category">{project.category}</span>
                                        <a
                                            href={project.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`Visit ${project.name} live project`}
                                            tabIndex={isActive ? 0 : -1}
                                            className="project-link"
                                        >
                                            <span aria-hidden="true">↗</span>
                                        </a>
                                        <div className="project-overlay">
                                            <p className="project-eyebrow">SELECTED WORK</p>
                                            <h2>{project.name}</h2>
                                            <p className="project-description">{project.description}</p>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>

                <div className="project-controls">
                    <button
                        type="button"
                        aria-label="Show previous project"
                        onClick={() => rotateProjects(-1)}
                        className="project-carousel-button"
                    >
                        <ChevronLeft size={20} strokeWidth={2} aria-hidden="true" />
                    </button>
                    <div className="project-pagination" aria-live="polite">
                        <span>{String(activeIndex + 1).padStart(2, "0")}</span>
                        <span className="project-pagination-divider" />
                        <span>{String(projects.length).padStart(2, "0")}</span>
                    </div>
                    <div className="project-dots" aria-label="Choose a project">
                        {projects.map((project, index) => (
                            <button
                                type="button"
                                key={project.name}
                                aria-label={`Show ${project.name}`}
                                aria-current={index === activeIndex ? "true" : undefined}
                                onClick={() => setRotationSteps((current) => current + index - activeIndex)}
                                className={`project-dot${index === activeIndex ? " is-active" : ""}`}
                            />
                        ))}
                    </div>
                    <button
                        type="button"
                        aria-label="Show next project"
                        onClick={() => rotateProjects(1)}
                        className="project-carousel-button"
                    >
                        <ChevronRight size={20} strokeWidth={2} aria-hidden="true" />
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Projects;
