import React, { useEffect } from "react";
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
        <div className="min-h-screen pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto flex flex-col items-center justify-center">

            <div className="pt-2 text-center mb-16 space-y-4">
                <h1 className="text-4xl md:text-6xl font-heading font-bold text-white">
                    Get in <span className="text-primary">Touch</span>
                </h1>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                    Have a project in mind or just want to say hi? I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 w-full">

                {/* Contact Info */}
                <div className="space-y-8">
                    <div className="p-8 border border-white/10 bg-card/30 backdrop-blur-xl rounded-xl flex flex-col gap-6">
                        <h3 className="text-2xl font-bold text-white mb-4">Contact Information</h3>

                        <div className="space-y-6">
                            <a href="mailto:forwebdeepak@gmail.com" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group">
                                <div className="p-3 bg-white/5 rounded-full group-hover:bg-primary/20 transition-colors">
                                    <Mail size={24} />
                                </div>
                                <span className="text-lg">forwebdeepak@gmail.com</span>
                            </a>

                            <a href="https://wa.me/+919025454148" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group">
                                <div className="p-3 bg-white/5 rounded-full group-hover:bg-primary/20 transition-colors">
                                    <MessageCircle size={24} />
                                </div>
                                <span className="text-lg">+91 9025454148</span>
                            </a>

                            <div className="flex items-center gap-4 text-muted-foreground group">
                                <div className="p-3 bg-white/5 rounded-full">
                                    <MapPin size={24} />
                                </div>
                                <span className="text-lg">Erode, Tamil Nadu, India</span>
                            </div>
                        </div>

                        <div className="mt-8 pt-8 border-t border-white/10">
                            <h4 className="text-white font-bold mb-4">Follow Me</h4>
                            <div className="flex gap-4">
                                <a href="https://github.com/deepak-05dktopG" target="_blank" rel="noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-primary/20 transition-colors text-white hover:text-primary">
                                    <Github size={24} />
                                </a>
                                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-primary/20 transition-colors text-white hover:text-primary">
                                    <Linkedin size={24} />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div>
                    <div className="w-full p-1 bg-card/30 rounded-2xl border border-white/5">
                        <form
                            action="https://api.web3forms.com/submit"
                            method="POST"
                            className="bg-card/80 backdrop-blur-xl rounded-xl p-8 space-y-6 w-full"
                        >
                            <input type="hidden" name="access_key" value="bf09f79e-4888-4ddb-af54-5b31e0dc1fe4" />
                            <input type="hidden" name="redirect" id="redirect-url" />

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                                    placeholder="eg., Deepakkumar"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                                    placeholder="eg., forwebdeepak@gmail.com"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Message</label>
                                <textarea
                                    name="message"
                                    required
                                    rows="4"
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors resize-none"
                                    placeholder="Tell me about your project..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                onClick={triggerConfetti}
                                className="w-full py-4 bg-gradient-to-r from-primary to-secondary rounded-lg text-black font-bold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                            >
                                <Send size={20} />
                                Send Message
                            </button>

                        </form>
                    </div>
                </div>

            </div>
            <div className="d-flex justify-content-center align-items-center">
                <span>
                    <VisitorCounter />
                </span>
            </div>
        </div>
    );
};

export default Contact;
