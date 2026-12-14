import React, { useState, useEffect } from "react";
import { Github, Linkedin, Mail, ExternalLink, Database, Code, Server, Bot, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import DepthCarousel from "../ui/DepthCarousel";
import DomeGallery from "../ui/DomeGallery";

// Project images
import blufinsImg from "../../images/project-blufins.png";
import qualitypicksImg from "../../images/project-qualitypicks.png";
import weatherImg from "../../images/project-weather.png";
import automationImg from "../../images/project-automation.png";
import skillmatchImg from "../../images/project-skillmatch.png";

const Aboutme = () => {
    const [isMobile, setIsMobile] = useState(false);
    const [currentSkill, setCurrentSkill] = useState(0);


    useEffect(() => {
        const media = window.matchMedia('(max-width: 768px)');
        setIsMobile(media.matches);
        const listener = (e) => setIsMobile(e.matches);
        media.addEventListener('change', listener);
        return () => media.removeEventListener('change', listener);
    }, []);

    const skills = [
        {
            category: "Frontend Development",
            icon: <Code className="text-primary" />,
            items: [
                "React.js",
                "Vite",
                "JavaScript (ES6+)",
                "HTML5",
                "CSS3",
                "Bootstrap",
                "Responsive UI",
                "State Management",
                "API-driven UI"
            ]
        },
        {
            category: "Backend Development",
            icon: <Server className="text-secondary" />,
            items: [
                "Node.js",
                "Express.js",
                "FastAPI",
                "REST API Development",
                "JWT Authentication",
                "MongoDB",
                "Mongoose",
                "MongoDB Aggregation",
                "Middleware & Error Handling"
            ]
        },
        {
            category: "AI & Automation",
            icon: <Bot className="text-accent" />,
            items: [
                "LLM APIs",
                "LangChain",
                "RAG Pipelines",
                "AI Agents",
                "n8n Automation",
                "CrewAI",
                "MultiAgent Architectures",
                "Prompt Engineering",
                "Webhooks",
                "Model Context Protocol (MCP)",
            ]
        },
        {
            category: "Databases & Storage",
            icon: <Database className="text-blue-400" />,
            items: [
                "MongoDB",
                "Mongoose ODM",
                "NoSQL Design",
                "Indexing & Query Optimization",
                "Vector Databases (Pinecone)",
                "ChromaDB",
            ]
        },
        {
            category: "DevOps & Deployment",
            icon: <Wrench className="text-green-400" />,
            items: [
                "Git & GitHub",
                "GitHub Actions (CI/CD)",
          {
              category: "Databases & Storage",
              icon: <Database className="text-blue-400" />,
              items: [
                  "MongoDB",
                  "Mongoose ODM",
                  "NoSQL Design",
                  "Indexing & Query Optimization",
                  "Vector Databases (Pinecone)",
              ]
          },
            items: [
                "Postman",
                "VS Code",
                "Cursor AI",
                "GitHub Copilot",
                "Antigravity AI",
                "Figma",
                "Canva"
            ]
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSkill((prev) =>
                prev === skills.length - 1 ? 0 : prev + 1
            );
        }, 3500);

        return () => clearInterval(interval);
    }, [skills.length]);

    const projects = [
        {
            title: "Blufins Aquatic Solutions",
            desc: "A freelance MERN-based business website created for an aquatic solutions company, featuring product showcases, service listings, lead-capture forms, and a clean modern UI. ",
            tags: ["MERN", "Business Website", "Full-Stack", "Responsive UI"],
            link: "https://blufinsaquatics.netlify.app/",
            image: blufinsImg
        },
        {
            title: "QualityPicks – Product Discovery Platform",
            desc: "A full-stack product discovery platform that allows users to browse, search, and filter products across categories with secure access and fast performance.",
            tags: ["MERN", "Filtering", "Search", "JWT", "Full-Stack"],
            link: "https://qualitypicks.vercel.app/",
            image: qualitypicksImg
        },
        {
            title: "Weather App – Live Forecasting",
            desc: "A real-time weather forecasting application displaying temperature, humidity, wind data, and location-based conditions with an optimized, responsive UI.",
            tags: ["React", "API Integration", "OpenWeather API", "Responsive UI"],
            link: "https://ddcweather.netlify.app/",
            image: weatherImg
        },
        {
            title: "AI Automation Workflows",
            desc: "Automated workflows using AI triggers, webhooks, and LLMs to AI Agents , AI Chatbots,  generate emails, summarize content, process text, and perform real-time automated tasks.",
            tags: ["API", "LangChain", "n8n", "Automation", "LLM"],
            link: "https://qualitypicks.vercel.app/",
            image: automationImg
        },
        {
            title: "SkillMatch AI – Smart Job Role Predictor",
            desc: "An AI-powered system that analyzes user skills and automatically suggests suitable job roles using prompt engineering, automation flows, and LLM-based logic.",
            tags: ["AI", "LLM", "Automation", "Skill Analysis", "Prompt Engineering", "Python Fast-API"],
            link: "https://skill-match-ai.netlify.app/",
            image: skillmatchImg
        },
        {
            title: "Login-Sports-Academy",
            desc: "A comprehensive, full-stack management portal and customer website designed for Login Sports Academy (Salem, Tamil Nadu).",
            tags: ["React", "API Integration", "N8N", "Responsive UI", "Authentication", "Full-Stack"],
            link: "https://ddcweather.netlify.app/",
            image: weatherImg
        },
    ];

    return (
        <div className="min-h-screen relative ">
            <div className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto space-y-20">

                {/* About Section */}
                <section className="pt-2 grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-white">
                            About <span className="text-primary">Me</span>
                        </h2>
                        <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                            <p>
                                I'm someone who believes in <strong className="text-white">learning by doing</strong>. My journey started with frontend development using HTML, CSS, and JavaScript. Over time, I expanded into <strong className="text-white">React.js, Node.js, Express.js, and MongoDB</strong>, which led me into building complete full-stack applications.
                            </p>
                            <p>
                                Along the way, my interest in <strong className="text-white">Artificial Intelligence</strong> grew rapidly. Today, I'm focused on developing <span className="text-white">AI Agents</span>, <span className="text-white">Autonomous Workflows</span>, and <span className="text-white">RAG Pipelines</span>. My curiosity pushes me to try new tools, tackle challenging problems, and keep upgrading my skills every day.
                            </p>
                        </div>

                        <div className="flex gap-4">
                            <a
                                href="https://github.com/deepak-05dktopG"
                                target="_blank"
                                rel="noreferrer"
                                className="p-3 bg-white/5 rounded-full hover:bg-primary/20 transition-colors text-white hover:text-primary relative overflow-hidden"
                            >
                                <Github size={24} className="relative z-10" />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/deepak-05dktopg/"
                                target="_blank"
                                rel="noreferrer"
                                className="p-3 bg-white/5 rounded-full hover:bg-primary/20 transition-colors text-white hover:text-primary relative overflow-hidden"
                            >
                                <Linkedin size={24} className="relative z-10" />
                            </a>
                            <a
                                href="mailto:forwebdeepak@gmail.com"
                                className="p-3 bg-white/5 rounded-full hover:bg-primary/20 transition-colors text-white hover:text-primary relative overflow-hidden"
                            >
                                <Mail size={24} className="relative z-10" />
                            </a>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="overflow-hidden p-8 border border-white/10 bg-card/50 backdrop-blur-xl flex flex-col gap-6 rounded-2xl shadow-xl">
                            <h3 className="text-2xl font-bold text-white">
                                My Vision
                            </h3>
                            <p className="text-muted-foreground">
                                I want to build <span className="text-white">intelligent systems</span> that make life simpler. My long-term vision is to become a <span className="text-primary font-bold">Full-Stack + AI Engineer</span> who can create smart automation tools, intelligent agents, and scalable full-stack products.
                            </p>
                            <div className="space-y-2 pt-2">
                                <h4 className="font-bold text-white">What Defines Me:</h4>
                                <ul className="space-y-2 text-muted-foreground">
                                    {[
                                        { emoji: "🚀", text: "Fast learner with a growth mindset" },
                                        { emoji: "💡", text: "Problem solver who breaks down complex ideas" },
                                        { emoji: "🔥", text: "Passionate about clean code & user-focused design" }
                                    ].map((item, i) => (
                                        <li
                                            key={i}
                                            className="flex items-center gap-2"
                                        >
                                            <span>
                                                {item.emoji}
                                            </span>
                                            {item.text}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-8 text-white">
                    Technical <span className="text-secondary">Strengths</span>
                </h2>

                <div
                    className="relative w-full mx-auto"
                    style={{
                        maxWidth: "1000px",
                        padding: isMobile ? "0 48px" : "0 65px",
                    }}
                >
                    {/* Carousel */}
                    <div
                        style={{
                            overflow: "hidden",
                            borderRadius: "24px",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                transform: `translateX(-${currentSkill * 100}%)`,
                                transition: "transform 500ms ease-in-out",
                            }}
                        >
                            {skills.map((skillGroup, index) => (
                                <div
                                    key={index}
                                    style={{
                                        minWidth: "100%",
                                        padding: isMobile ? "5px 0 15px" : "10px 15px 20px",
                                        boxSizing: "border-box",
                                    }}
                                >
                                    {/* Card */}
                                    <div
                                        style={{
                                            minHeight: isMobile ? "500px" : "340px",
                                            padding: isMobile ? "24px" : "32px",
                                            borderRadius: "24px",
                                            border: "1px solid rgba(255,255,255,0.1)",
                                            background: "rgba(255,255,255,0.04)",
                                            backdropFilter: "blur(18px)",
                                            WebkitBackdropFilter: "blur(18px)",
                                            boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
                                        }}
                                    >
                                        {/* Header */}
                                        <div
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: "14px",
                                                marginBottom: "24px",
                                            }}
                                        >
                                            <div
                                                style={{
                                                    width: "52px",
                                                    height: "52px",
                                                    minWidth: "52px",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    borderRadius: "16px",
                                                    background: "rgba(255,255,255,0.06)",
                                                    border: "1px solid rgba(255,255,255,0.1)",
                                                }}
                                            >
                                                {skillGroup.icon}
                                            </div>

                                            <h3
                                                style={{
                                                    margin: 0,
                                                    color: "#fff",
                                                    fontSize: isMobile ? "21px" : "24px",
                                                    fontWeight: 700,
                                                }}
                                            >
                                                {skillGroup.category}
                                            </h3>
                                        </div>

                                        {/* Skills */}
                                        <div
                                            style={{
                                                display: "flex",
                                                flexWrap: "wrap",
                                                gap: "10px",
                                                maxHeight: isMobile ? "390px" : "240px",
                                                overflowY: "auto",
                                                paddingRight: "5px",
                                            }}
                                        >
                                            {skillGroup.items.map((item, i) => (
                                                <span
                                                    key={i}
                                                    style={{
                                                        padding: "9px 14px",
                                                        borderRadius: "10px",
                                                        background: "rgba(255,255,255,0.05)",
                                                        border: "1px solid rgba(255,255,255,0.1)",
                                                        color: "rgba(255,255,255,0.7)",
                                                        fontSize: isMobile ? "14px" : "13px",
                                                        transition: "all 0.25s ease",
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        e.currentTarget.style.background =
                                                            "rgba(255,255,255,0.1)";
                                                        e.currentTarget.style.color = "#fff";
                                                        e.currentTarget.style.borderColor =
                                                            "rgba(255,255,255,0.3)";
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.currentTarget.style.background =
                                                            "rgba(255,255,255,0.05)";
                                                        e.currentTarget.style.color =
                                                            "rgba(255,255,255,0.7)";
                                                        e.currentTarget.style.borderColor =
                                                            "rgba(255,255,255,0.1)";
                                                    }}
                                                >
                                                    {item}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* PREVIOUS BUTTON */}
                    <button
                        type="button"
                        onClick={() => {
                            setCurrentSkill((prev) =>
                                prev === 0 ? skills.length - 1 : prev - 1
                            );
                        }}
                        style={{
                            position: "absolute",
                            left: isMobile ? "0" : "5px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            width: isMobile ? "40px" : "48px",
                            height: isMobile ? "40px" : "48px",
                            borderRadius: "50%",
                            border: "1px solid rgba(255,255,255,0.15)",
                            background: "rgba(255,255,255,0.06)",
                            backdropFilter: "blur(12px)",
                            WebkitBackdropFilter: "blur(12px)",
                            color: "#fff",
                            fontSize: "30px",
                            lineHeight: "1",
                            cursor: "pointer",
                            zIndex: 10,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                        aria-label="Previous skill"
                    >
                        ‹
                    </button>

                    {/* NEXT BUTTON */}
                    <button
                        type="button"
                        onClick={() => {
                            setCurrentSkill((prev) =>
                                prev === skills.length - 1 ? 0 : prev + 1
                            );
                        }}
                        style={{
                            position: "absolute",
                            right: isMobile ? "0" : "5px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            width: isMobile ? "40px" : "48px",
                            height: isMobile ? "40px" : "48px",
                            borderRadius: "50%",
                            border: "1px solid rgba(255,255,255,0.15)",
                            background: "rgba(255,255,255,0.06)",
                            backdropFilter: "blur(12px)",
                            WebkitBackdropFilter: "blur(12px)",
                            color: "#fff",
                            fontSize: "30px",
                            lineHeight: "1",
                            cursor: "pointer",
                            zIndex: 10,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                        aria-label="Next skill"
                    >
                        ›
                    </button>

                    {/* DOTS */}
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            gap: "7px",
                            marginTop: "10px",
                        }}
                    >
                        {skills.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentSkill(index)}
                                style={{
                                    width: currentSkill === index ? "24px" : "7px",
                                    height: "7px",
                                    padding: 0,
                                    border: "none",
                                    borderRadius: "20px",
                                    background:
                                        currentSkill === index
                                            ? "#fff"
                                            : "rgba(255,255,255,0.3)",
                                    cursor: "pointer",
                                    transition: "all 300ms ease",
                                }}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Projects Section (Full Width) */}
            <section className="w-full relative overflow-hidden py-16">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4 text-white">
                    Featured <span className="text-primary">Projects</span>
                </h2>
                <p className="text-center text-muted-foreground text-sm tracking-widest font-mono uppercase mb-8">
                    Explore some of my work
                </p>

                <div style={{ width: '100vw', height: isMobile ? '400px' : '600px', position: 'relative' }}>
                    <DomeGallery
                        projects={projects}
                        fit={0.4}
                        imageBorderRadius="12px"
                        openedImageBorderRadius="24px"
                        openedImageWidth={isMobile ? "300px" : "440px"}
                        openedImageHeight="auto"
                    />
                </div>
            </section>

            <div className="pb-12 px-4 md:px-8 max-w-7xl mx-auto space-y-20">
                {/* CTA Section */}
                <section className="text-center pt-8 pb-12">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-8">
                        Ready to <span className="text-primary">Collaborate?</span>
                    </h2>
                    <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                        <Link to="/service" className="px-8 py-4 border border-white/10 rounded-lg text-white hover:bg-white/5 transition-colors font-bold text-xl inline-block">
                            View Services
                        </Link>
                        <Link to="/contact" className="px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-lg text-white hover:opacity-90 transition-opacity font-bold text-xl inline-block">
                            Contact Me
                        </Link>
                    </div>
                </section>

            </div>
        </div>
    );
};

export default Aboutme;
