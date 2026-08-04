import React from "react";
import { Bot, Code, MessageSquare, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Service = () => {
  const services = [
    {
      id: 1,
      domain: "AI Agents & Automation",
      icon: <Bot size={28} className="text-primary" />,
      tagline: "Intelligent autonomous systems designed to scale operations.",
      categories: [
        { title: "Workflow Automation", content: "Automating repetitive processes to save hours of manual work." },
        { title: "Customer Support Agents", content: "24/7 AI-driven support that reads your docs and assists clients." },
        { title: "Content Generation Bots", content: "Automated high-quality drafting, blogging, and scheduling pipelines." },
        { title: "Personal Assistant Bots", content: "Context-aware bots managing calendar items, emails, and alerts." }
      ]
    },
    {
      id: 2,
      domain: "Full-Stack Web Development",
      icon: <Code size={28} className="text-secondary" />,
      tagline: "High-performance, secure, responsive web applications.",
      categories: [
        { title: "Business Websites", content: "Clean corporate web presences tailored to convert leads." },
        { title: "Creative Portfolios", content: "Custom high-end galleries showcasing skills and brands." },
        { title: "E-commerce Solutions", content: "Online stores backed by seamless payment processing." },
        { title: "Blogs & CMS Platforms", content: "Fast platforms structured for writing and search visibility." }
      ]
    },
    {
      id: 3,
      domain: "AI Tools & Marketing Automation",
      icon: <Sparkles size={28} className="text-primary" />,
      tagline: "Harnessing AI generators for marketing and business assets.",
      categories: [
        { title: "AI Ad Creatives", content: "Data-driven, high-converting social graphics built via automated scripts." },
        { title: "AI Copywriting Systems", content: "Large Language Models prompt-engineered to write high-converting copy." },
        { title: "Automated Reels & Video Editing", content: "Short-form video captions, cuts, and assets compiled dynamically." },
        { title: "Synthetic Voice & Speech Integration", content: "AI narrated podcasts, alerts, and custom voiceovers." }
      ]
    },
    {
      id: 4,
      domain: "Intelligent Chatbots",
      icon: <MessageSquare size={28} className="text-accent" />,
      tagline: "Conversational interfaces deployed across channels.",
      categories: [
        { title: "Website Chatbots", content: "Rich UI widgets embedded directly for onsite client guidance." },
        { title: "WhatsApp & Telegram API Integration", content: "Reaching clients on messengers with verified automated handlers." },
        { title: "Hybrid Logic Systems", content: "Fusing structured validation rules with natural language generation." },
        { title: "Semantic Knowledge Search", content: "Chatbots reading custom vectors for precise database question answering." }
      ]
    }
  ];

  const scrollToService = (id) => {
    const element = document.getElementById(`service-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050510] relative text-white overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/15 rounded-full blur-[150px] pointer-events-none" />

      {/* Main Container */}
      <div className="pt-28 pb-20 px-4 md:px-8 max-w-6xl mx-auto space-y-16 relative z-10">
        
        {/* Header Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold tracking-tight">
            Professional <span className="text-primary bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Services</span>
          </h1>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            Fusing custom software development with advanced Artificial Intelligence workflows to build scalable digital assets.
          </p>

          {/* Inline Navigation Pills */}
          <div className="flex flex-wrap justify-center gap-3 pt-6">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => scrollToService(service.id)}
                className="px-4 py-2 text-xs md:text-sm font-medium rounded-full bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 text-muted-foreground hover:text-white"
              >
                {service.domain}
              </button>
            ))}
          </div>
        </div>

        {/* Services Showcase Cards */}
        <div className="grid md:grid-cols-2 gap-8 pt-8">
          {services.map((service) => (
            <div
              key={service.id}
              id={`service-${service.id}`}
              className="flex flex-col p-6 md:p-8 rounded-2xl border border-white/10 bg-[#09091b]/40 backdrop-blur-xl hover:border-primary/30 transition-all duration-300 group hover:shadow-[0_0_30px_rgba(0,243,255,0.05)] justify-between"
            >
              <div className="space-y-6">
                {/* Domain Title Header */}
                <div className="flex items-center gap-4">
                  <div className="p-3.5 bg-white/5 rounded-xl border border-white/10 shadow-inner group-hover:border-primary/50 transition-colors">
                    {service.icon}
                  </div>
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white group-hover:text-primary transition-colors">
                      {service.domain}
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5">{service.tagline}</p>
                  </div>
                </div>

                {/* Subcategories (Bullet Items) */}
                <div className="space-y-4 pt-2">
                  {service.categories.map((cat, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.04] transition-all duration-200"
                    >
                      <h3 className="text-sm font-bold text-white/90 mb-1 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {cat.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed pl-3.5">{cat.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call To Action Box */}
        <div className="pt-12 text-center">
          <div className="p-8 md:p-12 rounded-3xl border border-white/10 bg-gradient-to-br from-[#0b0b20] to-[#050510] max-w-3xl mx-auto space-y-6 relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 opacity-30 pointer-events-none" />
            <h2 className="text-2xl md:text-4xl font-heading font-extrabold text-white">
              Have a Project in <span className="text-secondary">Mind?</span>
            </h2>
            <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
              Let's join forces to configure your custom agent workflows, build responsive web portals, and scale your automated outputs.
            </p>
            <div className="pt-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-primary to-secondary rounded-xl text-white font-bold text-base hover:opacity-95 hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-primary/20 group"
              >
                <span>Start a Project</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Service;
