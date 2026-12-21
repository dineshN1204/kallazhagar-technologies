import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';
import PageSEO from '@/components/seo/PageSEO';
import { canonicalUrl } from '@/lib/seo';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 text-foreground selection:bg-indigo-500/30">
      <PageSEO
        title="About Kallazhagar Technologies"
        description="Kallazhagar Technologies is a digital engineering company that transforms business ideas into powerful digital products and intelligent business solutions."
        path="/about"
        type="website"
        breadcrumbs={[
          { name: 'Home', url: canonicalUrl('/') },
          { name: 'About', url: canonicalUrl('/about') },
        ]}
      />
      <Nav />

      {/* 1. Hero image section */}
      <section className="relative bg-navy text-white px-6 pt-20 pb-32 lg:pt-28 lg:pb-40 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(98,91,255,0.15),transparent_60%)]"/>
        <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[120px] -mr-32 -mt-20"/>
        <div className="absolute bottom-0 left-0 -z-10 w-[500px] h-[500px] rounded-full bg-cyan-500/5 blur-[100px] -ml-16 -mb-24"/>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center"
        >
          {/* Left: content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 mb-8">
              <span className="w-px h-3 bg-accent"/>
              <span className="text-[11px] font-mono font-semibold text-cyan-400 uppercase tracking-widest">Digital Engineering</span>
            </div>
            <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-tight mb-8">
              <span className="block">Technology With Purpose.</span>
              <span className="block mt-2 text-gradient">Innovation With Impact.</span>
            </h1>
            <p className="text-slate-600 text-lg md:text-xl leading-relaxed max-w-xl mb-10">
              Kallazhagar Technologies is a digital engineering company that transforms business ideas into powerful
              digital products and intelligent business solutions. We do more than build websites — we help businesses
              establish a powerful digital presence, automate repetitive operations, develop customized software and grow
              through technology.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="px-5 py-3 rounded-xl border border-border bg-card text-xs font-mono font-semibold text-accent uppercase tracking-wider">Digital engineering</div>
              <div className="px-5 py-3 rounded-xl border border-border bg-card text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider">Real outcomes</div>
            </div>
          </motion.div>

          {/* Right: image visual */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[460px] aspect-square overflow-hidden rounded-2xl group">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <img
                  src="/images/about-hero.webp"
                  alt="Developer writing code in a dark-themed code editor with terminal"
                  className="w-full h-full object-cover block"
                  loading="eager"
                  decoding="async"
                />
              </motion.div>
              <div className="absolute bottom-0 right-0 w-full h-full blur-[40px] bg-accent/20 pointer-events-none"/>
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cyan-400/35 to-transparent pointer-events-none"/>
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent pointer-events-none"/>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. Philosophy */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="px-6 pb-24 lg:pb-32"
      >
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto"
        >
          <div className="relative rounded-2xl border border-border bg-card p-8 lg:p-12">
            <div className="relative p-8 rounded-xl border border-border bg-background">
              <h3 className="font-display font-bold text-xl text-foreground mb-3 tracking-tight">Our philosophy</h3>
              <p className="text-slate-600 text-sm leading-relaxed max-w-2xl">
                We engineer better ways for businesses to work, connect and grow — combining the visual
                sophistication of a premium technology studio with the credibility of an enterprise software company.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* 3. Vision */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="py-20 lg:py-28 relative overflow-hidden"
      >
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(53,215,232,0.05),transparent_50%)]"/>
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto px-6"
        >
          <div className="text-center mb-20">
            <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground tracking-tight mb-6">Shape how businesses meet their future.</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">A world where every business — regardless of size — can run on technology built around its actual work, not around software compromises.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              'Digital systems that serve real workflows.',
              'Custom software over off-the-shelf compromise.',
              'Engineering that lasts beyond launch day.',
            ].map((v, i) => (
              <motion.div
                key={v}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-xl border border-border bg-card"
              >
                <div className="w-2 h-24 bg-accent/20 rounded-full mx-auto mb-6"/>
                <p className="text-slate-600 text-sm leading-relaxed text-center">{v}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* 4. Mission */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="py-20 lg:py-28 px-6"
      >
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto px-6"
        >
          <div className="text-center mb-20">
            <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground tracking-tight mb-6">Build digital experiences that move business forward.</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">We partner with teams to design, develop and launch websites, web applications, automation and AI integrations — scoped to the problem, not to a price list.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { t: 'Websites', d: 'Corporate, business and landing pages built responsively.', c: 'indigo' },
              { t: 'Custom software', d: 'Dashboards, management systems and SaaS platforms.', c: 'cyan' },
              { t: 'AI & automation', d: 'Assistants, chatbots and workflow integrations.', c: 'indigo' },
              { t: 'UI/UX design', d: 'Product interfaces and design systems.', c: 'cyan' },
              { t: 'E-commerce', d: 'Online ordering and product management.', c: 'indigo' },
              { t: 'SEO & growth', d: 'Technical SEO and performance optimization.', c: 'cyan' },
            ].map((m, i) => {
              const ring = m.c === 'indigo' ? 'border-accent/20 text-accent bg-accent/5' : 'border-cyan-400/20 text-cyan-400 bg-cyan-400/5';
              return (
                <motion.div
                  key={m.t}
                  whileHover={{ y: -8 }}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: i * 0.08 }}
                  className={`relative p-8 rounded-xl border bg-card delay-${i * 100} hover:border-${m.c}-400/40 hover:-translate-y-1 hover:shadow-elevation-2 transition-all duration-300 ${ring}`}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 ring-1 ring-inset ${ring}">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      {m.c === 'indigo' ? (
                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                      ) : (
                        <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      )}
                    </svg>
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2 tracking-tight">{m.t}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{m.d}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </motion.div>

      {/* 5. Approach */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="py-24 lg:py-32 relative overflow-hidden"
      >
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(98,91,255,0.05),transparent_50%)]"/>
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto px-6"
        >
          <div className="text-center mb-20">
            <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground tracking-tight mb-6">Our Approach to Technology.</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">We start from your business constraint and work backward to the stack — never the other way around.</p>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-border hidden lg:block"/>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { n: '01', t: 'Discover', d: 'Learn your goals, constraints and users before proposing anything.' },
                { n: '02', t: 'Design', d: 'Interfaces and architecture validated before a line of code.' },
                { n: '03', t: 'Develop', d: 'Clean, tested code built on React, TypeScript and PostgreSQL.' },
                { n: '04', t: 'Launch', d: 'Deployed, verified and handed over with documentation.' },
                { n: '05', t: 'Support', d: 'Maintenance, monitoring and iteration after launch.' },
                { n: '06', t: 'Evolve', d: 'Metrics-driven improvements as your business grows.' },
              ].map((a, i) => (
                <motion.div
                  key={a.n}
                  whileHover={{ borderColor: '#625BFF' }}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: i * 0.1 }}
                  className={`card p-7 relative delay-${i * 120} hover:border-accent/50 transition-colors`}
                >
                  <div className="w-10 h-10 rounded-full bg-accent text-on-accent flex items-center justify-center text-sm font-bold mb-5">{a.n}</div>
                  <h3 className="font-semibold text-lg text-foreground mb-2 tracking-tight">{a.t}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{a.d}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* 6. Difference */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="py-20 lg:py-28 px-6"
      >
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto px-6"
        >
          <div className="text-center mb-20">
            <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground tracking-tight mb-6">What Makes Us Different.</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">We build what actually works for your operation — not what looks good in a demo.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { t: 'Business-first thinking', d: 'Every solution starts with your challenge, not the tech stack.', c: 'indigo' },
              { t: 'Tailored solutions', d: 'Custom-built around your workflows, not off-the-shelf compromises.', c: 'cyan' },
              { t: 'Scalable architecture', d: 'Systems designed to grow with your users, data and traffic.', c: 'indigo' },
              { t: 'User-centered design', d: 'Interfaces built for real people, with accessibility from day one.', c: 'cyan' },
              { t: 'Reliable support', d: 'Maintenance and iteration after launch, not a handoff and goodbye.', c: 'indigo' },
              { t: 'Transparent process', d: 'Discover, strategize, design, develop, launch, evolve — documented.', c: 'cyan' },
            ].map((d, i) => (
              <motion.div
                key={d.t}
                whileHover={{ y: -6, scale: 1.02 }}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: i * 0.08 }}
                className={`relative p-8 rounded-xl border transition-all duration-300 delay-${i * 100} hover:border-${d.c}-400/50 hover:-translate-y-1 hover:shadow-elevation-2 ${i % 2 === 0 ? 'bg-card border-border' : 'bg-background border-border'}`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-5 ring-1 ring-inset ${d.c === 'indigo' ? 'text-accent bg-accent/10 border-accent/20' : 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20'}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    {d.c === 'indigo' ? (
                      <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    ) : (
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                    )}
                  </svg>
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2 tracking-tight">{d.t}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{d.d}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* 7. Commitment */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="py-20 lg:py-28 relative overflow-hidden"
      >
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(53,215,232,0.05),transparent_50%)]"/>
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto px-6"
        >
          <div className="text-center mb-20">
            <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground tracking-tight mb-6">Our Commitment to Clients.</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">We do not fabricate history or inflate outcomes. What we show is what we can deliver.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { t: 'Honest estimates', d: 'Scope, timeline and pricing discussed before work begins.' },
              { t: 'No invented outcomes', d: 'We do not publish statistics, testimonials or ROI we cannot verify.' },
              { t: 'Clear documentation', d: 'Every handover includes the records you need to run the system.' },
              { t: 'Ongoing support', d: 'Launch is the start of support, not the end of the relationship.' },
            ].map((c, i) => (
              <motion.div
                key={c.t}
                whileHover={{ borderColor: '#625BFF' }}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: i * 0.08 }}
                className={`p-8 rounded-xl border border-border bg-card text-center delay-${i * 100} hover:border-accent/50 transition-colors`}
              >
                <svg className="w-10 h-10 text-accent mx-auto mb-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                <h3 className="font-semibold text-lg text-foreground mb-2 tracking-tight">{c.t}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{c.d}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* 8. Final CTA */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        className="py-24 lg:py-32 px-6"
      >
        <div className="max-w-2xl mx-auto">
          <div className="relative rounded-[3rem] bg-[linear-gradient(135deg,#625BFF_0%,#071426_100%)] p-12 md:p-20 text-center overflow-hidden">
            <div className="absolute inset-0 -z-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cmFkaWFsR3JhZGllbnQgaWQ9ImciIGN4PSI1MCUiIGN5PSI1MCUiIHI9IjUwJSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSJyZ2JhKDk4LDk4LDI1NSwwLjAyKSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0icmdiYSg5OCw5OCwyNTUsMCkiLz48L3JhZGlhbEdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2cpIi8+PC9zdmc+')] opacity-20 pointer-events-none"/>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white tracking-tight mb-6">Share your vision.</h2>
            <p className="text-indigo-100 mb-10 max-w-lg mx-auto leading-relaxed">Tell us your goals and we will craft a digital experience tailored to them.</p>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-semibold bg-accent text-on-accent hover:bg-indigo-600 transition shadow-glow-indigo active:scale-[0.98]">
              Start a Project <ArrowRight className="w-4 h-4"/>
            </Link>
          </div>
        </div>
      </motion.div>

      <Footer />
    </div>
  );
}
