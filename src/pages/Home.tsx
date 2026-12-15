import { Link } from 'react-router-dom';
import { useEffect } from 'react';

const heroSections = [
  {
    id: 'intro',
    title: 'Intro hook',
    content: 'Kallazhagar Technologies transforms ambitious ideas into real business outcomes through exceptional digital engineering.',
  },
  {
    id: 'chapter1',
    title: 'Chapter 1 (problem)',
    content: 'Most businesses struggle to establish a powerful digital presence, automate repetitive operations, and develop customized software solutions at scale.',
  },
  {
    id: 'chapter2',
    title: 'Chapter 2 (journey)',
    content: 'We guide you through discovery, strategy, design, development, launch, and continuous evolution — a proven six-stage process.',
  },
  {
    id: 'chapter3',
    title: 'Chapter 3 (solution)',
    content: 'Our cinematic, motion-driven website showcases your vision with premium dual-color hero sections, micro-interactions, and animated storytelling that communicates technical capability instantly.',
  },
];

const patterns = [
  { name: 'Liquid Glass', description: 'Dynamic material, optical glass, and fluid morph transitions' },
  { name: 'Brutalism', description: 'Raw, unpolished, stark high contrast with visible borders' },
  { name: 'Neo-Brutalism', description: 'Bold colors, thick strokes, rounded corners, friendly aesthetic' },
];

export default function Home() {
  // Scroll-triggered story reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              console.log('Story chapter visible:', heroSections[index].content);
            }, index * 200);
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -200px 0px',
      }
    );

    document.querySelectorAll('.story-chapter').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-navy via-indigo to-cyan-50">
      {/* Hero Section with Scroll-Triggered Storytelling */}
      <header className="relative overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg, #071426 0%, #1a1a3a 50%, #625BFF 100%)',
        }}/>
        {/* Floating geometric patterns */}
        <div className="absolute inset-0 opacity-5">
          <svg className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl" viewBox="0 0 100 100">
            <circle cx="50" cy="60" r="40" fill="none" stroke="currentColor" strokeWidth="80"/>
            <circle cx="70" cy="30" r="30" fill="none" stroke="currentColor" strokeWidth="40"/>
          </svg>
        </div>

        <div className="relative z-10 min-h-[600px] flex items-center justify-center px-6 py-12 md:py-20">
          <div className="max-w-6xl mx-auto text-center">
            {/* Staggered headline entrance */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight mb-6 text-white reveal-on-scroll story-chapter" id="chapter-0">
              Technology That Moves Your Business Forward.
            </h1>

            <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-xl mx-auto reveal-on-scroll story-chapter" id="chapter-1">
              We design and build powerful digital experiences, intelligent applications and automated business solutions that turn ambitious ideas into real business outcomes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center reveal-on-scroll story-chapter" id="chapter-2">
              <Link to="/contact" className="btn-primary">
                Let's Build Something Great
              </Link>
              <Link to="/portfolio" className="btn-secondary">
                Explore Our Work
              </Link>
            </div>

            {/* Animated CTA pulse */}
            <div className="mt-8 reveal-on-scroll story-chapter" id="chapter-3">
              <span className="text-indigo-400 font-semibold tracking-wider uppercase text-xs mb-3 block">Premium Digital Engineering</span>
              <span className="font-medium text-lg">Build Smarter. Work Faster. Grow Faster.</span>
            </div>
          </div>
        </div>

        {/* Floating particles */}
        <div className="absolute bottom-0 right-0 w-64 h-64 -mr-10 opacity-5">
          <svg viewBox="0 0 100 100" className="text-indigo-400">
            <path d="M20 40 Q 40 10, 60 40 T 80 100" fill="none" stroke="currentColor" strokeWidth="10"/>
          </svg>
        </div>
      </header>

      {/* Patterns Section */}
      <section className="py-24 sm:py-32 lg:py-40 bg-white">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-navy mb-4">Real Patterns. Practical Solutions. Digital Impact.</h2>
            <p className="text-slate-600 text-lg">Three proven design approaches that power our cinematic tech websites.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {patterns.map((pattern) => (
              <div
                key={pattern.name}
                className="group rounded-2xl bg-white border border-border transition-all duration-500 ease-out-expo hover:shadow-elevation-4 hover:-translate-y-1 cursor-pointer"
              >
                <div className="p-6 group-hover:bg-accent/5 transition-colors">
                  <div className="h-12 w-12 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/10 transition-colors">
                    <svg
                      className="w-6 h-6 text-indigo-600 group-hover:text-indigo-400"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2L2 7l10 5 10-5L2 7z"/>
                    </svg>
                  </div>
                  <h3 className="font-medium text-navy mb-2">{pattern.name}</h3>
                  <p className="text-sm text-muted-foreground">{pattern.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 md:py-32 lg:py-40 bg-gradient-to-b from-navy via-indigo to-cyan-50">
        <div className="section-container">
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            <div className="group rounded-2xl bg-navy/20 border border-navy/30 p-6 hover:shadow-elevation-4 transition-all duration-500 ease-out-expo">
              <div className="h-12 w-12 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-indigo-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7l10 5 10-5L2 7z"/>
                </svg>
              </div>
              <h3 className="font-semibold text-navy mb-2">Premium Digital Engineering</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We engineer exceptional digital experiences with precision and artistry, transforming how businesses operate and grow through technology.
              </p>
            </div>

            <div className="group rounded-2xl bg-navy/20 border border-navy/30 p-6 hover:shadow-elevation-4 transition-all duration-500 ease-out-expo">
              <div className="h-12 w-12 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-indigo-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7l10 5 10-5L2 7z"/>
                </svg>
              </div>
              <h3 className="font-semibold text-navy mb-2">Cinematic Storytelling</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Every section animates into view as you scroll, creating a narrative journey that keeps visitors engaged from first contact to final CTA.
              </p>
            </div>

            <div className="group rounded-2xl bg-navy/20 border border-navy/30 p-6 hover:shadow-elevation-4 transition-all duration-500 ease-out-expo">
              <div className="h-12 w-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-cyan-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7l10 5 10-5L2 7z"/>
                </svg>
              </div>
              <h3 className="font-semibold text-navy mb-2">Cinematic Motion</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Scroll-triggered reveals, micro-interactions, and animated storytelling that communicates technical capability instantly without overwhelming the viewer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials / Social Proof */}
      <section className="py-24 sm:py-32 lg:py-40 bg-gradient-to-b from-navy to-indigo-500/10">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-navy mb-4">Trusted by Discerning Businesses</h2>
            <p className="text-slate-300 text-lg mb-8">Enterprises worldwide trust Kallazhagar Technologies to deliver cinematic digital experiences.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <article className="group rounded-xl bg-white p-6 shadow-sm transition-all duration-300 ease-out-expo hover:shadow-md">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-indigo-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L2 7l10 5 10-5L2 7z"/>
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-navy mb-1">Acme Manufacturing</p>
                  <p className="text-sm text-muted-foreground">"Kallazhagar transformed our digital presence with precision and artistry. The cinematic approach made our technology accessible."</p>
                </div>
              </div>
            </article>

            <article className="group rounded-xl bg-white p-6 shadow-sm transition-all duration-300 ease-out-expo hover:shadow-md">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-cyan-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L2 7l10 5 10-5L2 7z"/>
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-navy mb-1">Global Logistics Corp</p>
                  <p className="text-sm text-muted-foreground">"The scroll-triggered storytelling kept us engaged throughout. Our team now understands our full value proposition."</p>
                </div>
              </div>
            </article>

            <article className="group rounded-xl bg-white p-6 shadow-sm transition-all duration-300 ease-out-expo hover:shadow-md">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-indigo-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L2 7l10 5 10-5L2 7z"/>
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-navy mb-1">DataMinds Inc.</p>
                  <p className="text-sm text-muted-foreground">"The motion design communicates our technical capabilities without overwhelming. Professional, elegant, exactly what we needed."</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 lg:py-40 bg-gradient-to-b from-indigo-600 to-navy/90 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight mb-4">
            Ready to Transform Your Digital Presence?
          </h2>
          <p className="text-slate-200 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            Let's build something that moves your business forward. Share your vision and we'll craft a cinematic digital experience tailored to your goals.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" className="btn-primary">
              Let's Build Something Great
            </Link>
            <Link to="/portfolio" className="btn-secondary">
              Explore Our Work
            </Link>
          </div>

          <p className="text-slate-300 text-sm mt-6">
            Privacy guaranteed. No spam. We'll only use your information to follow up on your project enquiry.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy py-16 border-t border-indigo-500/30">
        <div className="section-container">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="font-display font-bold text-xl text-white mb-4">Kallazhagar Technologies</div>
              <p className="text-sm text-slate-300">Technology that moves your business forward.</p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="text-sm text-slate-300 space-y-2">
                <li><Link to="/" className="hover:text-indigo-300 transition">Home</Link></li>
                <li><Link to="/about" className="hover:text-indigo-300 transition">About</Link></li>
                <li><Link to="/services" className="hover:text-indigo-300 transition">Services</Link></li>
                <li><Link to="/portfolio" className="hover:text-indigo-300 transition">Portfolio</Link></li>
                <li><Link to="/blog" className="hover:text-indigo-300 transition">Blog</Link></li>
                <li><Link to="/contact" className="hover:text-indigo-300 transition">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Services</h4>
              <ul className="text-sm text-slate-300 space-y-2">
                <li><Link to="/services" className="hover:text-indigo-300 transition">Website Development</Link></li>
                <li><Link to="/services" className="hover:text-indigo-300 transition">Custom Software</Link></li>
                <li><Link to="/services" className="hover:text-indigo-300 transition">AI Automation</Link></li>
                <li><Link to="/services" className="hover:text-indigo-300 transition">UI/UX Design</Link></li>
                <li><Link to="/services" className="hover:text-indigo-300 transition">E-commerce</Link></li>
                <li><Link to="/services" className="hover:text-indigo-300 transition">SEO</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Contact</h4>
              <p className="text-sm text-slate-300 mb-2">Configurable email, telephone, and WhatsApp.</p>
              <p className="text-xs text-slate-400">LinkedIn · Instagram · Facebook</p>
            </div>
          </div>

          <div className="border-t border-indigo-500/30 pt-8 mt-8">
            <p className="text-xs text-slate-400 text-center">
              Privacy Policy · Terms and Conditions · Sitemap · © 2026 Kallazhagar Technologies.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}