'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Send, ArrowRight, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  'Ecommerce',
  'Cloud Solutions',
  'Automation',
  'AI & Machine Learning',
  'Real-time Dashboards',
  'Other',
];

const budgets = [
  'Under $10k',
  '$10k - $25k',
  '$25k - $50k',
  '$50k - $100k',
  '$100k+',
];

export default function ContactPage() {
  const heroRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    budget: '',
    message: '',
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      const heroElements = heroRef.current?.querySelectorAll('.hero-animate');
      if (heroElements && heroElements.length > 0) {
        gsap.fromTo(heroElements,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
          }
        );
      }

      // Form animation
      if (formRef.current) {
        gsap.fromTo(formRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            scrollTrigger: {
              trigger: formRef.current,
              start: 'top 80%',
            }
          }
        );
      }

      // Info animation
      const infoElements = infoRef.current?.querySelectorAll('.info-item');
      if (infoElements && infoElements.length > 0) {
        gsap.fromTo(infoElements,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            stagger: 0.1,
            scrollTrigger: {
              trigger: infoRef.current,
              start: 'top 80%',
            }
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        company: '',
        service: '',
        budget: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <main className="relative bg-void">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-[50vh] flex items-center pt-32 pb-20"
      >
        <div className="absolute inset-0 grid-pattern opacity-30" />
        
        <div className="relative w-full px-6 md:px-10 max-w-7xl mx-auto">
          <p className="hero-animate text-xs font-medium tracking-widest text-neon mb-6">
            GET IN TOUCH
          </p>
          <h1 className="hero-animate text-section text-white max-w-4xl">
            LET'S START A <span className="text-neon">CONVERSATION</span>
          </h1>
          <p className="hero-animate mt-8 text-lg md:text-xl text-white/60 max-w-2xl">
            Have a project in mind? We'd love to hear about it. Fill out the form 
            below and we'll get back to you within 24 hours.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative py-20 md:py-32 border-t border-white/10">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        
        <div className="relative w-full px-6 md:px-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
            {/* Form */}
            <div className="lg:col-span-3">
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {/* Name & Email Row */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold tracking-wider text-white mb-2">
                      NAME *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-4 bg-transparent border-2 border-white/20 text-white placeholder:text-white/30 focus:border-neon focus:outline-none transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold tracking-wider text-white mb-2">
                      EMAIL *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-4 bg-transparent border-2 border-white/20 text-white placeholder:text-white/30 focus:border-neon focus:outline-none transition-colors"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                {/* Company */}
                <div>
                  <label className="block text-sm font-bold tracking-wider text-white mb-2">
                    COMPANY
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-4 bg-transparent border-2 border-white/20 text-white placeholder:text-white/30 focus:border-neon focus:outline-none transition-colors"
                    placeholder="Your Company"
                  />
                </div>

                {/* Service & Budget Row */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold tracking-wider text-white mb-2">
                      SERVICE INTERESTED IN
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-4 bg-void border-2 border-white/20 text-white focus:border-neon focus:outline-none transition-colors appearance-none"
                    >
                      <option value="" className="bg-void">Select a service</option>
                      {services.map((service, index) => (
                        <option key={index} value={service} className="bg-void">
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold tracking-wider text-white mb-2">
                      BUDGET RANGE
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-4 bg-void border-2 border-white/20 text-white focus:border-neon focus:outline-none transition-colors appearance-none"
                    >
                      <option value="" className="bg-void">Select budget</option>
                      {budgets.map((budget, index) => (
                        <option key={index} value={budget} className="bg-void">
                          {budget}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-bold tracking-wider text-white mb-2">
                    TELL US ABOUT YOUR PROJECT *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-4 bg-transparent border-2 border-white/20 text-white placeholder:text-white/30 focus:border-neon focus:outline-none transition-colors resize-none"
                    placeholder="Describe your project, goals, and any specific requirements..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitted}
                  className={`btn-brutal w-full md:w-auto flex items-center justify-center gap-3 ${
                    isSubmitted ? 'opacity-70' : ''
                  }`}
                >
                  {isSubmitted ? (
                    <>
                      <Check className="w-5 h-5" />
                      MESSAGE SENT!
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      SEND MESSAGE
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div ref={infoRef} className="lg:col-span-2">
              <div className="space-y-8">
                {/* Email */}
                <div className="info-item">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 flex items-center justify-center border border-neon">
                      <Mail className="w-5 h-5 text-neon" />
                    </div>
                    <span className="text-sm font-bold tracking-wider text-white/50">EMAIL</span>
                  </div>
                  <a
                    href="mailto:hello@krown.agency"
                    className="text-xl font-bold text-white hover:text-neon transition-colors"
                  >
                    hello@krown.agency
                  </a>
                </div>

                {/* Phone */}
                <div className="info-item">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 flex items-center justify-center border border-neon">
                      <Phone className="w-5 h-5 text-neon" />
                    </div>
                    <span className="text-sm font-bold tracking-wider text-white/50">PHONE</span>
                  </div>
                  <a
                    href="tel:+4930123456789"
                    className="text-xl font-bold text-white hover:text-neon transition-colors"
                  >
                    +49 30 123 456 789
                  </a>
                </div>

                {/* Address */}
                <div className="info-item">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 flex items-center justify-center border border-neon">
                      <MapPin className="w-5 h-5 text-neon" />
                    </div>
                    <span className="text-sm font-bold tracking-wider text-white/50">LOCATION</span>
                  </div>
                  <address className="not-italic text-white/80 leading-relaxed">
                    KROWN Digital Agency<br />
                    Alexanderplatz 1<br />
                    10178 Berlin, Germany
                  </address>
                </div>

                {/* Quick Response */}
                <div className="info-item p-6 border border-white/10">
                  <h3 className="text-lg font-bold text-white mb-2">
                    QUICK RESPONSE
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    We typically respond to all inquiries within 24 hours. 
                    For urgent matters, please call us directly.
                  </p>
                </div>

                {/* Social Links */}
                <div className="info-item">
                  <span className="text-sm font-bold tracking-wider text-white/50 mb-4 block">
                    FOLLOW US
                  </span>
                  <div className="flex gap-4">
                    {['Instagram', 'Twitter', 'LinkedIn'].map((social, index) => (
                      <a
                        key={index}
                        href="#"
                        className="text-white/60 hover:text-neon transition-colors text-sm font-medium"
                      >
                        {social}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-20 md:py-32 border-t border-white/10">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        
        <div className="relative w-full px-6 md:px-10 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-medium tracking-widest text-neon mb-4">
              COMMON QUESTIONS
            </p>
            <h2 className="text-section text-white">
              FREQUENTLY ASKED <span className="text-neon">QUESTIONS</span>
            </h2>
          </div>
          
          <div className="space-y-6">
            {[
              {
                q: 'What is your typical project timeline?',
                a: 'Project timelines vary based on scope and complexity. A typical website project takes 6-12 weeks, while larger enterprise solutions may take 3-6 months. We\'ll provide a detailed timeline during our initial consultation.',
              },
              {
                q: 'How do you handle project communication?',
                a: 'We believe in transparent, regular communication. You\'ll have a dedicated project manager, weekly status meetings, and access to our project management tools. We\'re always just a message away.',
              },
              {
                q: 'What technologies do you work with?',
                a: 'We work with modern, proven technologies including React, Next.js, Node.js, Python, AWS, and more. We choose the best tech stack for your specific needs and goals.',
              },
              {
                q: 'Do you offer ongoing support?',
                a: 'Absolutely! We offer various maintenance and support packages to keep your digital products running smoothly. This includes security updates, performance monitoring, and feature enhancements.',
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="p-6 border border-white/10 hover:border-neon transition-colors"
              >
                <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-3">
                  <ArrowRight className="w-5 h-5 text-neon flex-shrink-0" />
                  {faq.q}
                </h3>
                <p className="text-white/60 leading-relaxed ml-8">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}


