import React, { useState } from "react";
import Head from "next/head";
import { 
  Mail, Phone, MapPin, Sparkles, Check, ChevronRight, Send, Clock, RefreshCw
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Web Development",
    budget: "$1,000 - $5,000",
    message: ""
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/submit-form", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          formType: "Contact",
          name: formData.name,
          email: formData.email,
          service: formData.service,
          budget: formData.budget,
          message: formData.message
        })
      });

      const result = await response.json();
      if (result.success) {
        setFormSubmitted(true);
      } else {
        alert(result.message || "Submission failed. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Head>
        <title>Contact Us | ByteNLearn IT Solutions</title>
        <meta name="description" content="Get in touch with ByteNLearn for custom website development, mobile apps, database integrations, Power BI dashboards, and growth marketing." />
      </Head>

      <section className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-20">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
            <span className="text-xs uppercase tracking-widest font-semibold text-white/90">Get In Touch</span>
          </div>
          <h1 className="mt-5 text-4xl md:text-6xl font-semibold tracking-tight uppercase leading-none">
            Start Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-orange">Sprint.</span>
          </h1>
          <p className="mt-6 text-white/60 text-sm md:text-base leading-relaxed font-light">
            Contact our project management team directly. Tell us what you want to build, and we will frame a custom blueprint.
          </p>
        </div>

        {/* Form & Info Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Coordinates */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="liquid-glass rounded-3xl p-6 border border-white/10 flex flex-col gap-8">
              <div>
                <span className="text-[9px] uppercase tracking-widest font-bold text-white/40 block mb-1">Company Headquarters</span>
                <h3 className="text-lg font-bold text-white">ByteNLearn IT Solutions</h3>
              </div>

              {/* Coordinates List */}
              <div className="flex flex-col gap-6">
                
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-brand-teal/10 border border-brand-teal/20 flex items-center justify-center shrink-0 text-brand-teal">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[8px] uppercase tracking-wider text-white/45 font-bold block mb-0.5">Physical Office</span>
                    <span className="text-xs text-white/80 leading-relaxed font-light">
                      Moradabad, Uttar Pradesh, <br />
                      India - 244001
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center shrink-0 text-brand-orange">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[8px] uppercase tracking-wider text-white/45 font-bold block mb-0.5">Phone Channels</span>
                    <div className="flex flex-col gap-0.5">
                      <a href="tel:+919837033948" className="text-xs text-white/80 hover:text-brand-orange transition-colors font-medium">
                        +91 98370 33948
                      </a>
                      <a href="tel:+918077897867" className="text-xs text-white/80 hover:text-brand-orange transition-colors font-medium">
                        +91 80778 97867
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-brand-teal/10 border border-brand-teal/20 flex items-center justify-center shrink-0 text-brand-teal">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[8px] uppercase tracking-wider text-white/45 font-bold block mb-0.5">Email Support</span>
                    <a href="mailto:bytenlearn@gmail.com" className="text-xs text-white/80 hover:text-brand-teal transition-colors font-medium">
                      bytenlearn@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center shrink-0 text-purple-400">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[8px] uppercase tracking-wider text-white/45 font-bold block mb-0.5">Active Sprint Hours</span>
                    <span className="text-xs text-white/80 font-light">
                      Mon - Sat: 9:00 AM - 7:00 PM IST
                    </span>
                  </div>
                </div>

              </div>

              {/* Tag note */}
              <div className="border-t border-white/5 pt-5 mt-2 text-[10px] text-white/40 leading-relaxed font-light">
                * Blueprints and project proposals are structured and emailed within 24 hours of form validation.
              </div>

            </div>
          </div>

          {/* Right Column: Dynamic Form Box */}
          <div className="lg:col-span-7">
            <div className="liquid-glass rounded-3xl p-6 md:p-8 border border-white/10 min-h-[440px] flex flex-col justify-center">
              
              {!formSubmitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="flex flex-col sm:flex-row gap-5">
                    <div className="flex-1">
                      <label className="block text-[9px] uppercase tracking-widest text-white/50 mb-1.5 font-bold">Your Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Aditya Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-brand-teal transition-colors"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-[9px] uppercase tracking-widest text-white/50 mb-1.5 font-bold">Your Email</label>
                      <input 
                        type="email" 
                        required
                        placeholder="e.g. aditya@zenith.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-brand-teal transition-colors"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-5">
                    <div className="flex-1">
                      <label className="block text-[9px] uppercase tracking-widest text-white/50 mb-1.5 font-bold">Selected Capability</label>
                      <select 
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-brand-teal transition-colors [&>option]:bg-[#0e1014]"
                      >
                        <option value="Web Development">Web Development (Next.js)</option>
                        <option value="App Development">App Development (React Native)</option>
                        <option value="Data Science & AI">Data Science & AI Integration</option>
                        <option value="Power BI & Analytics">Power BI & Analytics Reports</option>
                        <option value="SEO & Growth">SEO & Growth Marketing</option>
                      </select>
                    </div>
                    <div className="flex-1">
                      <label className="block text-[9px] uppercase tracking-widest text-white/50 mb-1.5 font-bold">Estimated Budget</label>
                      <select 
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-brand-teal transition-colors [&>option]:bg-[#0e1014]"
                      >
                        <option value="$1,000 - $3,000">$1,000 - $3,000</option>
                        <option value="$3,000 - $7,000">$3,000 - $7,000</option>
                        <option value="$7,000 - $15,000">$7,000 - $15,000</option>
                        <option value="$15,000+">$15,000+ (Enterprise)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] uppercase tracking-widest text-white/50 mb-1.5 font-bold">Project Details</label>
                    <textarea 
                      rows="4"
                      required
                      placeholder="Outline your requirements, specialized technologies desired, or database parameters..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-brand-teal transition-colors resize-none leading-relaxed"
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 rounded-full bg-white hover:bg-white/90 text-black font-bold text-xs py-3.5 transition-all cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin text-black" />
                        <span>Reserving Staging Nodes...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 text-black" />
                        <span>Activate Project Blueprint</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Interactive success state animation card */
                <div className="flex flex-col items-center text-center p-4 md:p-8 animate-fade-in gap-5">
                  <div className="w-12 h-12 rounded-full bg-brand-teal/10 border border-brand-teal/20 flex items-center justify-center text-brand-teal mb-2">
                    <Sparkles className="w-6 h-6 animate-pulse" />
                  </div>
                  
                  <h3 className="font-heading text-lg font-bold text-white uppercase tracking-wide">
                    Staging Node Reserved!
                  </h3>
                  
                  <p className="text-xs text-slate-300 leading-relaxed font-light max-w-sm">
                    Thank you <span className="font-bold text-white">{formData.name}</span>. ByteNLearn AI has successfully scheduled a sandbox container for your <span className="font-semibold text-brand-teal">{formData.service}</span> request.
                  </p>

                  <div className="bg-black/55 border border-white/5 rounded-xl p-4 w-full text-left font-mono text-[10px] leading-relaxed text-slate-300 flex flex-col gap-2.5">
                    <div className="flex justify-between border-b border-white/[0.02] pb-1.5">
                      <span className="text-white/40">NODE_STATUS:</span>
                      <span className="text-emerald-500 font-bold uppercase">PENDING_REVIEW</span>
                    </div>
                    <div className="flex justify-between border-b border-white/[0.02] pb-1.5">
                      <span className="text-white/40">SCHEDULER:</span>
                      <span className="text-brand-orange">Aman Sharma (Lead Architect)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">EST_CONTACT:</span>
                      <span className="text-white">&lt; 24 Hours via {formData.email}</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => setFormSubmitted(false)}
                    className="mt-4 text-[10px] uppercase font-bold tracking-widest text-brand-teal hover:text-white transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>

      </section>
    </>
  );
}
