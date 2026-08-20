'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaEnvelope, FaLinkedin, FaGithub, FaYoutube, FaTelegram } from "react-icons/fa";
import { useInView } from '@/hooks/useInView';
import { useSectionVisibility } from '@/hooks/useSectionVisibility';
import SectionBackground from '@/components/SectionBackground';
import StarBorder from '@/components/reactbits/StarBorder';

const Waves = dynamic(() => import('@/components/reactbits/Waves'), { ssr: false });

export default function Contact() {
  const { ref: inViewRef, inView } = useInView();
  const { ref: visRef, shouldMount, isActive } = useSectionVisibility('contact');
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [form, setForm] = useState({ name: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [web3Error, setWeb3Error] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSend = async () => {
    if (!form.name || !form.message) return;
    setIsSending(true);
    setWeb3Error(null);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: "6aa93192-7664-4806-aa0e-35aac5175a46", // Replace with your free Web3Forms key
          name: form.name,
          message: form.message,
          subject: `New message from ${form.name} (Portfolio)`
        })
      });

      const result = await response.json();
      if (result.success) {
        setIsSent(true);
        setForm({ name: "", message: "" });
      } else {
        setWeb3Error(result.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setWeb3Error("Failed to send message. Please check your internet connection.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      ref={(node) => {
        (inViewRef as React.MutableRefObject<HTMLElement | null>).current = node;
        (visRef as React.MutableRefObject<HTMLElement | null>).current = node;
      }}
      style={{
        background: 'var(--panel)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <SectionBackground
        shouldMount={shouldMount}
        isActive={isActive}
        fallbackBg="linear-gradient(180deg, rgba(22,24,29,0.02), transparent)"
      >
        <Waves
          lineColor="rgba(22, 24, 29, 0.08)"
          backgroundColor="transparent"
          waveSpeedX={0.01}
          waveSpeedY={0.005}
          waveAmpX={24}
          waveAmpY={12}
          xGap={16}
          yGap={32}
          friction={0.9}
          tension={0.01}
          maxCursorMove={60}
        />
      </SectionBackground>

      <div className="section-wrapper" style={{ position: 'relative', zIndex: 1 }}>


        <div style={{ marginTop: '16px' }}>
          <h2
            className={`reveal reveal-delay-1 ${inView ? 'in-view' : ''}`}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              color: 'var(--ink)',
              marginBottom: '20px',
            }}
          >
            Let&apos;s Build Together
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mt-12">
            {/* Left side: Info & Socials */}
            <div className={`reveal reveal-delay-2 ${inView ? 'in-view' : ''}`}>
              <p style={{ fontSize: '1.05rem', color: 'var(--body)', lineHeight: 1.75, marginBottom: '40px', maxWidth: '480px' }}>
                Have an idea, project, or collaboration in mind?
                Send me a message and let&apos;s create something clean, modern, and impactful together.
                I usually reply within a few hours.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                {[
                  { icon: FaEnvelope, href: "https://mail.google.com/mail/?view=cm&fs=1&to=kaushikvicky852@gmail.com", color: "var(--blue)" },
                  { icon: FaGithub, href: "https://github.com/kaushik21k", color: "var(--ink)" },
                  { icon: FaWhatsapp, href: "https://wa.me/919025297161", color: "#25D366" },
                  { icon: FaLinkedin, href: "https://linkedin.com/in/kaushik-k-391350329", color: "#0077B5" },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-12 h-12 rounded-xl bg-[var(--bg)] flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm"
                  >
                    <social.icon className="text-[1.2rem] transition-colors duration-300 group-hover:text-[var(--ink)]" style={{ color: social.color }} />
                  </a>
                ))}
              </div>

              <div style={{ marginTop: '48px', padding: '20px', borderRadius: '6px', fontFamily: 'var(--font-mono)', background: 'var(--bg)', maxWidth: '400px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 24px' }}>
                  {[
                    ['Name',     'Kaushik K'],
                    ['Location', 'Chennai, India'],
                    ['Status',   'Open to Opps'],
                    ['Focus',    'Full-Stack & AI'],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <span style={{ fontSize: '0.6rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', display: 'block', marginBottom: '2px' }}>{k}</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--ink)', fontWeight: 500 }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right side: Contact Card from Example */}
            <div className={`reveal reveal-delay-3 ${inView ? 'in-view' : ''}`}>
              <motion.div
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
                }}
                whileHover={{ rotateX: 2, rotateY: -2, scale: 1.01 }}
                transition={{ duration: 0.4 }}
                className="relative bg-white rounded-[32px] shadow-xl overflow-hidden group"
                style={{ background: 'var(--bg)', padding: '32px' }}
              >
                {/* Glow effect adapted to theme */}
                <div
                  className="absolute w-64 h-64 rounded-full pointer-events-none blur-[80px] opacity-10 transition-all duration-200"
                  style={{
                    left: position.x - 128,
                    top: position.y - 128,
                    background: 'radial-gradient(circle, var(--blue), transparent 70%)',
                  }}
                />

                {isSent ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative z-10 space-y-6 text-center py-6"
                  >
                    <div className="w-14 h-14 bg-[var(--green)]/15 text-[var(--green)] rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold tracking-tight text-[var(--ink)] font-display">Message Sent!</h3>
                      <p className="text-sm text-[var(--muted)] font-mono leading-relaxed px-4">
                        Thank you for reaching out! Your message was sent successfully. An acknowledgment has been processed, and I will get back to you soon.
                      </p>
                    </div>
                    <StarBorder
                      as="button"
                      onClick={() => {
                        setIsSent(false);
                        setWeb3Error(null);
                      }}
                      color="var(--blue)"
                      speed="5s"
                      thickness={1.5}
                      innerClassName="px-6 py-2.5 rounded-[10px] bg-[var(--panel)] text-[var(--ink)] font-mono text-xs cursor-pointer"
                      style={{ borderRadius: '12px', marginTop: '16px' }}
                    >
                      Send Another Message
                    </StarBorder>
                  </motion.div>
                ) : (
                  <div className="relative z-10 space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold tracking-tight text-[var(--ink)] font-display">Send Message</h3>
                      <p className="text-sm text-[var(--muted)] font-mono">Direct to Email — No Spam</p>
                    </div>

                    <div className="space-y-4">
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your Name"
                        disabled={isSending}
                        className="w-full h-12 px-5 rounded-xl bg-[var(--panel)] border border-[var(--grid)] text-[var(--ink)] placeholder:text-[var(--muted)] outline-none transition-all focus:border-[var(--blue)] font-mono text-sm disabled:opacity-50"
                      />
                      <textarea
                        rows={4}
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Write your message..."
                        disabled={isSending}
                        className="w-full p-5 rounded-xl bg-[var(--panel)] border border-[var(--grid)] text-[var(--ink)] placeholder:text-[var(--muted)] outline-none transition-all focus:border-[var(--blue)] font-mono text-sm resize-none disabled:opacity-50"
                      />
                      <StarBorder
                        as="button"
                        onClick={handleSend}
                        disabled={!form.name || !form.message || isSending}
                        color="var(--blue)"
                        speed="4s"
                        thickness={2.5}
                        className="w-full"
                        innerClassName="flex items-center justify-center gap-2 font-bold tracking-wide text-xs uppercase h-12 w-full rounded-[18px] bg-[var(--ink)] text-[var(--bg)] transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                        style={{ display: 'block', borderRadius: '20px' }}
                      >
                        {isSending ? (
                          <>
                            <svg className="animate-spin h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Sending...
                          </>
                        ) : (
                          <>
                            <FaEnvelope size={18} />
                            Send Message
                          </>
                        )}
                      </StarBorder>
                      {web3Error && (
                        <p style={{ color: 'var(--pink)', fontSize: '0.78rem', fontFamily: 'var(--font-mono)', marginTop: '12px', textAlign: 'center' }}>
                          {web3Error}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 pt-4">
                      <div className="w-2 h-2 rounded-full bg-[var(--green)] animate-pulse" />
                      <p className="text-[10px] text-[var(--muted)] font-mono uppercase tracking-wider">Active & Ready</p>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <div style={{
        padding: '16px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '8px',
        maxWidth: '1160px',
        margin: '0 auto',
      }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--muted)' }}>
          © {new Date().getFullYear()} Kaushik K · Engineering Portfolio
        </span>
      </div>
    </section>
  );
}

