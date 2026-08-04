import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { MagicCard } from "../magicui/magic-card";
import ShineBorder from "../magicui/shine-border";
import { Mail, Phone, MapPin, Send, Github, Linkedin, MessageCircle } from "lucide-react";
import confetti from "canvas-confetti";
import VisitorCounter from "./VisitorCounter";

const Contact = () => {
    useEffect(() => {
        const redirectUrlInput = document.getElementById('redirect-url');
        if (redirectUrlInput) {
            redirectUrlInput.value = window.location.href;
        }
    }, []);

    const triggerConfetti = () => {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
    };

    return (
        <div className="min-h-screen bg-[#050510] text-white pt-28 pb-16 px-4 md:px-8 relative overflow-hidden flex flex-col justify-center">
            {/* Ambient Background Glows */}
            <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-primary/10 rounded-full blur-[160px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-secondary/10 rounded-full blur-[160px] pointer-events-none" />

            <div className="max-w-6xl mx-auto w-full relative z-10 space-y-16">
                
                {/* Header Title */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center space-y-4 max-w-2xl mx-auto"
                >
                    <h1 className="text-4xl md:text-6xl font-heading font-extrabold tracking-tight">
                        Let's <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Connect</span>
                    </h1>
                    <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                        Ready to automate your operations, build a premium web interface, or discuss creative ideas? Send me a line.
                    </p>
                </motion.div>

                {/* Content Grid */}
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Contact details */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="lg:col-span-5 space-y-6"
                    >
                        <div className="p-6 md:p-8 rounded-2xl border border-white/10 bg-[#09091b]/50 backdrop-blur-xl space-y-6">
                            <div>
                                <h3 className="text-xl font-bold text-white tracking-tight">Contact Information</h3>
                                <p className="text-xs text-muted-foreground mt-1">Get in touch directly or follow my social profiles.</p>
                            </div>

                            <div className="space-y-4 pt-2">
                                <a href="mailto:forwebdeepak@gmail.com" className="flex items-center gap-4 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-primary/30 hover:bg-white/[0.05] transition-all duration-300 group">
                                    <div className="p-3 bg-white/5 rounded-lg group-hover:bg-primary/20 text-muted-foreground group-hover:text-primary transition-colors">
                                        <Mail size={20} />
                                    </div>
                                    <div className="overflow-hidden">
                                        <span className="text-xs text-muted-foreground block">Email Me</span>
                                        <span className="text-sm font-medium text-white/90 truncate block">forwebdeepak@gmail.com</span>
                                    </div>
                                </a>

                                <a href="https://wa.me/+919025454148" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-primary/30 hover:bg-white/[0.05] transition-all duration-300 group">
                                    <div className="p-3 bg-white/5 rounded-lg group-hover:bg-primary/20 text-muted-foreground group-hover:text-primary transition-colors">
                                        <MessageCircle size={20} />
                                    </div>
                                    <div>
                                        <span className="text-xs text-muted-foreground block">WhatsApp Chat</span>
                                        <span className="text-sm font-medium text-white/90 block">+91 9025454148</span>
                                    </div>
                                </a>

                                <div className="flex items-center gap-4 p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                                    <div className="p-3 bg-white/5 rounded-lg text-muted-foreground">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <span className="text-xs text-muted-foreground block">Location</span>
                                        <span className="text-sm font-medium text-white/90 block">Erode, Tamil Nadu, India</span>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-white/10 space-y-3">
                                <h4 className="text-sm font-bold text-white">Social Channels</h4>
                                <div className="flex gap-3">
                                    <a href="https://github.com/deepak-05dktopG" target="_blank" rel="noreferrer" className="p-3 bg-white/5 rounded-xl border border-white/10 hover:border-primary/50 hover:bg-primary/10 transition-all text-muted-foreground hover:text-white">
                                        <Github size={20} />
                                    </a>
                                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-3 bg-white/5 rounded-xl border border-white/10 hover:border-primary/50 hover:bg-primary/10 transition-all text-muted-foreground hover:text-white">
                                        <Linkedin size={20} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="lg:col-span-7 w-full"
                    >
                        <ShineBorder
                            className="w-full p-1 bg-[#09091b]/50 rounded-2xl border-white/5 overflow-hidden"
                            color={["#00f3ff", "#bc13fe", "#ff0055"]}
                        >
                            <form
                                action="https://api.web3forms.com/submit"
                                method="POST"
                                className="bg-[#070716] rounded-xl p-6 md:p-8 space-y-5 w-full border border-white/5"
                            >
                                <input type="hidden" name="access_key" value="bf09f79e-4888-4ddb-af54-5b31e0dc1fe4" />
                                <input type="hidden" name="redirect" id="redirect-url" />

                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-muted-foreground">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-muted-foreground/45"
                                        placeholder="eg., Deepakkumar"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-muted-foreground">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-muted-foreground/45"
                                        placeholder="eg., forwebdeepak@gmail.com"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-muted-foreground">Message</label>
                                    <textarea
                                        name="message"
                                        required
                                        rows="4"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none placeholder:text-muted-foreground/45"
                                        placeholder="Tell me about your project..."
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    onClick={triggerConfetti}
                                    className="w-full py-3.5 bg-gradient-to-r from-primary to-secondary rounded-xl text-white font-bold text-sm hover:opacity-95 hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-primary/10"
                                >
                                    <Send size={16} />
                                    Send Message
                                </button>
                            </form>
                        </ShineBorder>
                    </motion.div>

                </div>

                {/* Visitor counter block */}
                <div className="flex justify-center items-center pt-8">
                    <div className="px-5 py-2.5 rounded-full border border-white/5 bg-[#09091b]/30 backdrop-blur text-xs text-muted-foreground/80 flex items-center gap-2">
                        <VisitorCounter />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Contact;

