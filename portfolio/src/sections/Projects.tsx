import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
    const sectionRef = useRef<HTMLElement | null>(null);
    const carouselRef = useRef<HTMLDivElement | null>(null);
    const projectRefs = useRef<Array<HTMLDivElement | null>>([]);

    const scrollProjects = (direction: -1 | 1) => {
        const carousel = carouselRef.current;
        const firstProject = carousel?.firstElementChild;
        if (!carousel || !(firstProject instanceof HTMLElement)) return;

        const gap = Number.parseFloat(window.getComputedStyle(carousel).columnGap) || 0;
        carousel.scrollBy({
            left: direction * (firstProject.offsetWidth + gap),
            behavior: "smooth",
        });
    };

    useGSAP(() => {
        projectRefs.current.forEach((card, index) => {
            if (!card) return;
            gsap.fromTo(card, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, delay: 0.2 * (index + 1), scrollTrigger: { trigger: card, start: "top bottom-=1" } });
        });

        gsap.fromTo(sectionRef.current, { opacity: 0 }, { opacity: 1, duration: 1.5 });
    }, []);

    return (
        <section id="projects" ref={sectionRef} className="app-showcase xl:min-h-screen">
            <div className="w-full">
                <div className="projects-label">
                <p className="text-indigo-300 mb-10 flex justify-center items-center font-semibold md:text-5xl text-3xl text-center tracking-[0.05em] uppercase relative w-fit mx-auto pb-3 after:content-[''] after:absolute after:left-1/2 after:-bottom-1 after:-translate-x-1/2 after:w-16 after:h-[2px] after:bg-gradient-to-r after:from-transparent after:via-indigo-400 after:to-transparent after:shadow-[0_0_12px_rgba(99,102,241,0.8)] ">
                        PROJECTS
                    </p>
                </div>
                <div className="relative">
                    <div id="projects-carousel" className="showcaselayout" ref={carouselRef}>
                    <div className="project-wrapper group" ref={(element) => { projectRefs.current[0] = element; }}>
                        <div className="image-wrapper relative">
                            <img src="/images/project1.png" alt="Hivbnb" />
                            <a
                                href="https://hivbnb.vercel.app"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="absolute top-4 right-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-black/10 backdrop-blur-md text-black opacity-100 xl:opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:scale-110"
                            >
                                <span className="text-xl">↗</span>
                            </a>
                        </div>
                        <div className="text-content">
                            <h2>Hivbnb</h2>
                        </div>
                        <div className="text-sm group-hover:text-white-50 group-hover:px-4 pb-5 transition-all duration-300">
                            <p>Hivbnb is a full-stack vacation rental platform inspired by Airbnb. Users can explore properties, book stays, save wishlists, and securely pay online. Hosts can list and manage properties, while admins can monitor listings and bookings through a dedicated dashboard.</p>
                        </div>
                    </div>

                    <div className="project-wrapper group" ref={(element) => { projectRefs.current[1] = element; }}>
                        <div className="image-wrapper relative">
                            <img src="/images/project2.png" alt="Prime Nova" />
                            <a
                                href="https://prime-novaa.vercel.app"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="absolute top-4 right-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-md text-black opacity-100 xl:opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:scale-110"
                            >
                                <span className="text-xl">↗</span>
                            </a>
                        </div>
                        <div className="text-content">
                            <h2>Prime Nova</h2>
                        </div>
                        <div className="text-sm group-hover:text-white-50 group-hover:px-4 pb-5 transition-all duration-300">
                            <p>Prime Nova is a full-stack MERN e-commerce platform designed for handcrafted products. The platform provides a seamless shopping experience with secure authentication, product management, shopping cart functionality, order tracking, and online payments through Razorpay.</p>
                        </div>
                    </div>

                    <div className="project-wrapper group" ref={(element) => { projectRefs.current[2] = element; }}>
                        <div className="image-wrapper relative">
                            <img src="/images/project3.png" alt="Cravio" />
                            <a
                                href="https://cravioo.vercel.app"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="absolute top-4 right-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-md text-black opacity-100 xl:opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:scale-110"
                            >
                                <span className="text-xl">↗</span>
                            </a>
                        </div>
                        <div className="text-content">
                            <h2>Cravio</h2>
                        </div>
                        <div className="text-sm group-hover:text-white-50 group-hover:px-4 pb-5 transition-all duration-300">
                            <p>Cravio is a food delivery platform where users can explore restaurants, browse menus, and order their favorite meals with ease. Its intuitive experience makes discovering food and getting it delivered simple and convenient.</p>
                        </div>
                    </div>

                    <div className="project-wrapper group" ref={(element) => { projectRefs.current[3] = element; }}>
                        <div className="image-wrapper relative">
                            <img src="/images/project4.png" alt="MailGuard" />
                            <a
                                href="https://mailguardd.vercel.app"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="View MailGuard project"
                                className="absolute top-4 right-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-md text-black opacity-100 xl:opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:scale-110"
                            >
                                <span className="text-xl">↗</span>
                            </a>
                        </div>
                        <div className="text-content">
                            <h2>MailGuard</h2>
                        </div>
                        <div className="text-sm group-hover:text-white-50 group-hover:px-4 pb-5 transition-all duration-300">
                            <p>MailGuard connects with your Gmail to scan incoming emails and help identify spam and scam messages, making it easier to spot suspicious mail.</p>
                        </div>
                    </div>
                    </div>
                    <button
                        type="button"
                        aria-label="Scroll to previous project"
                        aria-controls="projects-carousel"
                        onClick={() => scrollProjects(-1)}
                        className="group absolute left-2 top-48 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-950/85 text-white shadow-[inset_0_2px_8px_rgba(99,102,241,0.3),inset_0_-4px_8px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-all duration-300 hover:scale-110 hover:border-indigo-300/70 hover:bg-indigo-500/90 hover:shadow-[inset_0_2px_12px_rgba(165,180,252,0.45),inset_0_-4px_10px_rgba(0,0,0,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 md:top-[15vh] xl:top-[20vh]"
                    >
                        <ChevronLeft size={22} strokeWidth={2.5} aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        aria-label="Scroll to next project"
                        aria-controls="projects-carousel"
                        onClick={() => scrollProjects(1)}
                        className="group absolute right-2 top-48 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-950/85 text-white shadow-[inset_0_2px_8px_rgba(99,102,241,0.3),inset_0_-4px_8px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-all duration-300 hover:scale-110 hover:border-indigo-300/70 hover:bg-indigo-500/90 hover:shadow-[inset_0_2px_12px_rgba(165,180,252,0.45),inset_0_-4px_10px_rgba(0,0,0,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 md:top-[15vh] xl:top-[20vh]"
                    >
                        <ChevronRight size={22} strokeWidth={2.5} aria-hidden="true" />
                    </button>
                </div>
            </div>

        </section>
    );
}

export default Projects;