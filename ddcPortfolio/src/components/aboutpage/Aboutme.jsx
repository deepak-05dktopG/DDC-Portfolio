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
            ]
        },
        {
            category: "DevOps & Deployment",
            icon: <Wrench className="text-green-400" />,
            items: [
                "Git & GitHub",
                "GitHub Actions (CI/CD)",
                "Vercel",
                "Netlify",
                "Render",
                "GCP",
                "Cloud Hosting",
            ]
        },
        {
            category: "Tools & Productivity",
            icon: <Wrench className="text-yellow-400" />,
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

    const projects = [
        {
            title: "Blufins Aquatic Solutions",
            desc: "A freelance MERN-based business website created for an aquatic solutions company, featuring product showcases, service listings, lead-capture forms, and a clean modern UI.",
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

                {/* Skills Section */}
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-8 text-white">
                        Technical <span className="text-secondary">Strengths</span>
                    </h2>

                    <div className="relative w-full max-w-4xl mx-auto">
                        <DepthCarousel
                            cardWidth={isMobile ? 380 : 340}
                            cardHeight={isMobile ? 520 : 340}
                            radius={30}
                            depth={isMobile ? 30 : 180}
                            spread={isMobile ? 20 : 60}
                            tilt={isMobile ? 4 : 15}
                            visibleCards={isMobile ? 3 : 3}
                            autoplay={true}
                            loop={true}
                            items={skills.map((skillGroup, index) => ({
                                content: (
                                    <div
                                        key={index}
                                        className="w-full h-full p-6 md:p-8 border border-white/10 bg-card/60 backdrop-blur-xl flex flex-col gap-4 rounded-2xl shadow-lg select-text cursor-default"
                                    >
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="p-3 bg-white/5 rounded-xl border border-white/10 shadow-inner">
                                                {skillGroup.icon}
                                            </div>
                                            <h3 className="text-2xl md:text-xl font-bold text-white tracking-tight">{skillGroup.category}</h3>
                                        </div>

                                        <div className="flex flex-wrap gap-3 overflow-y-auto max-h-[420px] pr-1">
                                            {skillGroup.items.map((item, i) => (
                                                <span
                                                    key={i}
                                                    className="px-4 py-2.5 bg-white/5 rounded-lg text-base md:text-xs text-muted-foreground border border-white/10 hover:border-primary/50 hover:text-white transition-all duration-300"
                                                >
                                                    {item}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )
                            }))}
                        />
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