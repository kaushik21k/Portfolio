'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';
import { useInView } from '@/hooks/useInView';
import { useSectionVisibility } from '@/hooks/useSectionVisibility';
import SectionBackground from '@/components/SectionBackground';
import StarBorder from '@/components/reactbits/StarBorder';

const Waves = dynamic(() => import('@/components/reactbits/Waves'), { ssr: false });

export default function Contact() {
  const { ref: inViewRef, inView } = useInView();
  const { ref: visRef, shouldMount, isActive } = useSectionVisibility('contact');
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [form, setForm] = useState({ name: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [web3Error, setWeb3Error] = useState<string | null>(null);
  const [waveColor, setWaveColor] = useState('rgba(214, 255, 62, 0.12)');

  useEffect(() => {
    const syncWave = (mode: 'dark' | 'light') => {
      setWaveColor(mode === 'dark' ? 'rgba(214, 255, 62, 0.12)' : 'rgba(22, 24, 29, 0.08)');
    };
    syncWave(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    const handler = (e: Event) => syncWave((e as CustomEvent).detail as 'dark' | 'light');
    window.addEventListener('themechange', handler);
    return () => window.removeEventListener('themechange', handler);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSend = async () => {
    if (!form.name || !form.message) return;
    setIsSending(true);
    setWeb3Error(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '6aa93192-7664-4806-aa0e-35aac5175a46',
          name: form.name,
          message: form.message,
          subject: `New message from ${form.name} (Portfolio)`,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setIsSent(true);
        setForm({ name: '', message: '' });
      } else {
        setWeb3Error(result.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setWeb3Error('Failed to send message. Please check your internet connection.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      ref={visRef as React.RefObject<HTMLElement>}
      style={{
        background: 'var(--bg)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <SectionBackground
        shouldMount={shouldMount}
        isActive={isActive}
        fallbackBg="linear-gradient(180deg, rgba(214,255,62,0.03), transparent)"
      >
        <Waves
          lineColor={waveColor}
          backgroundColor="transparent"
          waveSpeedX={0.01}
          waveSpeedY={0.005}
          waveAmpX={24}
          waveAmpY={12}
          xGap={18}
          yGap={34}
          friction={0.9}
          tension={0.01}
          maxCursorMove={60}
        />
      </SectionBackground>

      <div
        ref={inViewRef as React.RefObject<HTMLDivElement>}
        className="section-wrapper"
        style={{ position: 'relative', zIndex: 1 }}
      >
        <span className={`studio-kicker reveal ${inView ? 'in-view' : ''}`}>
          05 // Collaboration
        </span>
        <h2
          className={`reveal reveal-delay-1 ${inView ? 'in-view' : ''}`}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.1rem, 5vw, 3.6rem)',
            color: 'var(--ink)',
            marginTop: '14px',
            marginBottom: '20px',
          }}
        >
          Let&apos;s Build Together
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mt-10">
          {/* Left side: Info & Socials */}
          <div className={`reveal reveal-delay-2 ${inView ? 'in-view' : ''}`}>
            <p style={{ fontSize: '1.05rem', color: 'var(--body)', lineHeight: 1.75, marginBottom: '36px', maxWidth: '480px' }}>
              Have a product idea, engineering role, or collaboration in mind?
              Send a message and let&apos;s build something fast, modern, and impactful together.
            </p>

            <div className="flex flex-wrap gap-3">
              {[
                { label: 'Email', icon: FaEnvelope, href: 'https://mail.google.com/mail/?view=cm&fs=1&to=kaushikvicky852@gmail.com', color: 'var(--lime)' },
                { label: 'GitHub', icon: FaGithub, href: 'https://github.com/kaushik21k', color: 'var(--ink)' },
                { label: 'WhatsApp', icon: FaWhatsapp, href: 'https://wa.me/919025297161', color: 'var(--green)' },
                { label: 'LinkedIn', icon: FaLinkedin, href: 'https://linkedin.com/in/kaushik-k-391350329', color: 'var(--blue)' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="group px-4 py-3 rounded-full bg-[var(--panel)] border border-[var(--grid)] flex items-center gap-2.5 transition-all duration-200 hover:border-[var(--lime)] hover:-translate-y-0.5"
                >
                  <social.icon className="text-[1rem]" style={{ color: social.color }} />
                  <span className="font-mono text-xs text-[var(--ink)]">{social.label}</span>
                </a>
              ))}
            </div>

            <div className="cinema-slate mt-10 max-w-[420px]">
              <div className="title-block-row">
                <div className="title-block-cell">
                  <span className="title-block-label">Name</span>
                  <span className="title-block-value">Kaushik K</span>
                </div>
                <div className="title-block-cell">
                  <span className="title-block-label">Location</span>
                  <span className="title-block-value">Chennai, India</span>
                </div>
              </div>
              <div className="title-block-row">
                <div className="title-block-cell">
                  <span className="title-block-label">Status</span>
                  <span className="title-block-value" style={{ color: 'var(--green)' }}>● Open to Opportunities</span>
                </div>
                <div className="title-block-cell">
                  <span className="title-block-label">Focus</span>
                  <span className="title-block-value">Full-Stack &amp; AI</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right side: Studio Contact Card */}
          <div className={`reveal reveal-delay-3 ${inView ? 'in-view' : ''}`}>
            <motion.div
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
              }}
              whileHover={{ scale: 1.008 }}
              transition={{ duration: 0.35 }}
              className="relative rounded-3xl overflow-hidden"
              style={{
                background: 'var(--panel)',
                border: '1px solid var(--grid)',
                padding: '32px',
                boxShadow: '0 28px 70px -24px rgba(0,0,0,0.45)',
              }}
            >
              <div
                className="absolute w-64 h-64 rounded-full pointer-events-none blur-[90px] opacity-20 transition-all duration-200"
                style={{
                  left: position.x - 128,
                  top: position.y - 128,
                  background: 'radial-gradient(circle, var(--lime), transparent 70%)',
                }}
              />

              {isSent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative z-10 space-y-6 text-center py-6"
                >
                  <div className="w-14 h-14 bg-[var(--green)]/15 text-[var(--green)] rounded-full flex items-center justify-center mx-auto mb-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold tracking-tight text-[var(--ink)] font-display">Message Sent!</h3>
                    <p className="text-sm text-[var(--muted)] font-mono leading-relaxed px-4">
                      Thank you for reaching out! Your message has been delivered and I will get back to you soon.
                    </p>
                  </div>
                  <StarBorder
                    as="button"
                    onClick={() => {
                      setIsSent(false);
                      setWeb3Error(null);
                    }}
                    color="var(--lime)"
                    speed="5s"
                    thickness={1.5}
                    innerClassName="px-6 py-2.5 rounded-full bg-[var(--panel-2)] text-[var(--ink)] font-mono text-xs cursor-pointer"
                    style={{ borderRadius: '999px', marginTop: '16px' }}
                  >
                    Send Another Message
                  </StarBorder>
                </motion.div>
              ) : (
                <div className="relative z-10 space-y-6">
                  <div className="space-y-1.5">
                    <h3 className="text-2xl font-bold tracking-tight text-[var(--ink)] font-display">Direct Transmission</h3>
                    <p className="text-xs text-[var(--muted)] font-mono uppercase tracking-[0.12em]">Direct to Inbox · Fast Reply</p>
                  </div>

                  <div className="space-y-4">
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      disabled={isSending}
                      className="w-full h-12 px-5 rounded-xl bg-[var(--panel-2)] border border-[var(--grid)] text-[var(--ink)] placeholder:text-[var(--muted)] outline-none transition-all focus:border-[var(--lime)] font-mono text-sm disabled:opacity-50"
                    />
                    <textarea
                      rows={4}
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Write your message..."
                      disabled={isSending}
                      className="w-full p-5 rounded-xl bg-[var(--panel-2)] border border-[var(--grid)] text-[var(--ink)] placeholder:text-[var(--muted)] outline-none transition-all focus:border-[var(--lime)] font-mono text-sm resize-none disabled:opacity-50"
                    />
                    <button
                      onClick={handleSend}
                      disabled={!form.name || !form.message || isSending}
                      className="btn-lime w-full justify-center h-12 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSending ? (
                        <span>Sending...</span>
                      ) : (
                        <>
                          <FaEnvelope size={16} />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                    {web3Error && (
                      <p style={{ color: 'var(--pink)', fontSize: '0.78rem', fontFamily: 'var(--font-mono)', marginTop: '10px', textAlign: 'center' }}>
                        {web3Error}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <div className="w-2 h-2 rounded-full bg-[var(--green)] animate-pulse" />
                    <p className="text-[10px] text-[var(--muted)] font-mono uppercase tracking-wider">Studio Online · Ready for Inquiries</p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      <div
        style={{
          padding: '20px 24px 88px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px',
          maxWidth: '1200px',
          margin: '0 auto',
          borderTop: '1px solid var(--grid)',
        }}
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--muted)' }}>
          © {new Date().getFullYear()} Kaushik K · Studio Portfolio
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--muted)' }}>
          Built with Next.js · React Bits · Framer Motion
        </span>
      </div>
    </section>
  );
}
