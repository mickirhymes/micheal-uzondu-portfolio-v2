import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Send, CheckCircle2, MapPin, ArrowUpRight, Instagram, Linkedin, MessageCircle, Briefcase } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.subject && formData.message) {
      // Trigger mailto link pre-filled to uzondumicheal11@gmail.com
      const mailtoSubject = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject}`);
      const mailtoBody = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`
      );
      const mailtoUrl = `mailto:uzondumicheal11@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

      window.location.href = mailtoUrl;
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="w-full bg-white text-[#1D1D1F] py-14 md:py-20 px-6 sm:px-12 md:px-16 lg:px-24 selection:bg-[#1D1D1F] selection:text-white border-t border-[#E5E5E7] scroll-mt-20 md:scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 border-b border-[#E5E5E7] pb-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3.5 py-1.5 rounded-full bg-[#1D1D1F] text-white text-xs font-mono uppercase tracking-widest flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" /> Contact
            </span>
            <span className="text-xs font-mono uppercase tracking-widest text-[#86868B]">
              // Direct Communication
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#1D1D1F] leading-[1.1] mb-6 max-w-4xl">
            Let's Build Something Meaningful Together.
          </h2>

          <div className="space-y-4 text-lg sm:text-xl text-[#515154] leading-relaxed font-normal max-w-3xl">
            <p>
              Whether you're looking for a creative partner, want to discuss a project, or simply want to connect, I'd love to hear from you.
            </p>
            <p className="text-base sm:text-lg text-[#6E6E73]">
              I'm always open to conversations about creativity, design, technology and opportunities to create meaningful work.
            </p>
          </div>
        </motion.div>

        {/* Main Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7]">
              <h3 className="text-2xl font-medium text-[#1D1D1F] mb-2">
                Send a Message
              </h3>
              <p className="text-xs font-mono text-[#86868B] mb-8">
                Messages route directly to uzondumicheal11@gmail.com
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 rounded-xl bg-white border border-[#E5E5E7] text-center space-y-4"
                >
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="text-xl font-medium text-[#1D1D1F]">
                    Conversation Started
                  </h4>
                  <p className="text-sm text-[#515154] max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-[#1D1D1F]">{formData.name}</span>. Your mail app should have opened to send the message to <span className="font-mono text-[#1D1D1F]">uzondumicheal11@gmail.com</span>. I will respond as soon as possible.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="mt-4 px-6 py-2.5 text-xs font-mono uppercase tracking-wider text-[#1D1D1F] border border-[#E5E5E7] rounded-full hover:bg-[#FAFAFC] transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#86868B] mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl border border-[#E5E5E7] bg-white text-sm text-[#1D1D1F] focus:outline-none focus:border-[#1D1D1F] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#86868B] mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your.email@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-[#E5E5E7] bg-white text-sm text-[#1D1D1F] focus:outline-none focus:border-[#1D1D1F] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#86868B] mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Project Inquiry / Collaboration / Hello"
                      className="w-full px-4 py-3 rounded-xl border border-[#E5E5E7] bg-white text-sm text-[#1D1D1F] focus:outline-none focus:border-[#1D1D1F] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#86868B] mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your project, timeline, or idea..."
                      className="w-full px-4 py-3 rounded-xl border border-[#E5E5E7] bg-white text-sm text-[#1D1D1F] focus:outline-none focus:border-[#1D1D1F] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#1D1D1F] text-white text-xs font-mono uppercase tracking-wider font-semibold rounded-full hover:bg-black active:scale-[0.98] transition-all cursor-pointer shadow-sm"
                  >
                    <span>Start a Conversation</span>
                    <Send className="w-4 h-4 text-white/90" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Contact Methods & Meta Info */}
          <div className="lg:col-span-5 space-y-8">
            {/* Direct Channels */}
            <div className="p-8 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block border-b border-[#E5E5E7] pb-3">
                Direct Channels
              </span>

              {/* Email */}
              <div className="space-y-1">
                <span className="text-xs font-mono text-[#86868B]">Email</span>
                <a
                  href="mailto:uzondumicheal11@gmail.com"
                  className="group flex items-center justify-between text-sm sm:text-base font-medium text-[#1D1D1F] hover:text-black transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#1D1D1F]" />
                    uzondumicheal11@gmail.com
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#86868B] group-hover:text-[#1D1D1F] transition-colors" />
                </a>
              </div>

              {/* WhatsApp */}
              <div className="space-y-1 pt-3 border-t border-[#E5E5E7]">
                <span className="text-xs font-mono text-[#86868B]">WhatsApp</span>
                <a
                  href="https://wa.me/2349164275365?text=Hi%20Micheal!%20I%20came%20across%20your%20portfolio%20and%20I'd%20love%20to%20discuss%20a%20project%20with%20you."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between text-sm sm:text-base font-medium text-[#1D1D1F] hover:text-black transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-[#1D1D1F]" />
                    +234 916 427 5365
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#86868B] group-hover:text-[#1D1D1F] transition-colors" />
                </a>
              </div>

              {/* Social Channels: Instagram & LinkedIn */}
              <div className="space-y-3 pt-3 border-t border-[#E5E5E7]">
                <span className="text-xs font-mono text-[#86868B] block">Social Media</span>
                
                <a
                  href="https://www.instagram.com/mickirhymes_xx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between text-sm font-medium text-[#1D1D1F] hover:text-black transition-colors py-1"
                >
                  <span className="flex items-center gap-2">
                    <Instagram className="w-4 h-4 text-[#1D1D1F]" />
                    Instagram (@mickirhymes_xx)
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#86868B] group-hover:text-[#1D1D1F] transition-colors" />
                </a>

                <a
                  href="https://www.linkedin.com/in/micheal-uzondu-800b37295"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between text-sm font-medium text-[#1D1D1F] hover:text-black transition-colors py-1"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin className="w-4 h-4 text-[#1D1D1F]" />
                    LinkedIn (Micheal Uzondu)
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#86868B] group-hover:text-[#1D1D1F] transition-colors" />
                </a>
              </div>
            </div>

            {/* Location & Availability */}
            <div className="p-8 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] space-y-6">
              {/* Location */}
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-2">
                  Location
                </span>
                <div className="flex items-center gap-2 text-base font-medium text-[#1D1D1F]">
                  <MapPin className="w-4 h-4 text-[#1D1D1F]" />
                  <span>Nigeria</span>
                </div>
              </div>

              {/* Availability */}
              <div className="pt-4 border-t border-[#E5E5E7]">
                <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-3">
                  Availability
                </span>
                <ul className="space-y-2">
                  {[
                    'Freelance Projects',
                    'Full-Time Opportunities',
                    'Creative Collaborations',
                    'Consulting',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs font-mono text-[#515154]">
                      <Briefcase className="w-3.5 h-3.5 text-[#1D1D1F] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Final CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-20 p-10 sm:p-14 rounded-2xl bg-[#1D1D1F] text-white text-center space-y-4"
        >
          <p className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-white">
            Great ideas often begin with a conversation.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:uzondumicheal11@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#1D1D1F] text-xs font-mono uppercase tracking-wider font-semibold rounded-full hover:bg-white/90 transition-all"
            >
              <Mail className="w-4 h-4" />
              <span>Email Micheal</span>
            </a>
            <a
              href="https://wa.me/2349164275365?text=Hi%20Micheal!%20I%20came%20across%20your%20portfolio%20and%20I'd%20love%20to%20discuss%20a%20project%20with%20you."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white text-xs font-mono uppercase tracking-wider font-semibold rounded-full hover:bg-white/10 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
