import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Github, Linkedin, CheckCircle, AlertCircle, ExternalLink, X } from 'lucide-react';
import { WhatsAppIcon, WHATSAPP_NUMBER, WHATSAPP_URL } from './WhatsAppIcon';

const SERVICE_OPTIONS = [
  'Full Stack Development',
  'Frontend Development',
  'Backend Development',
  'Graphic Design',
  'Data Entry',
  'Other Inquiry',
];

interface ContactProps {
  selectedService?: string;
}

export default function Contact({ selectedService }: ContactProps) {
  const ref = useRef(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: '', subject: '', message: '' });
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<Array<{ label: string; value: string }>>([]);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState(WHATSAPP_URL);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    if (selectedService && SERVICE_OPTIONS.includes(selectedService)) {
      setFormData((prev) => ({
        ...prev,
        service: selectedService,
        subject:
          !prev.subject || prev.subject.endsWith(' Inquiry')
            ? `${selectedService} Inquiry`
            : prev.subject,
      }));
    }
  }, [selectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const phoneValue = formData.phone.trim();
    const digitsOnly = phoneValue.replace(/\D/g, '');
    if (!phoneValue) {
      setPhoneError('Mobile number bharna zaroori hai (Please enter your mobile number).');
      phoneInputRef.current?.focus();
      return;
    }
    if (digitsOnly.length < 10) {
      setPhoneError('Kripya kam se kam 10 digit ka sahi mobile number bharein.');
      phoneInputRef.current?.focus();
      return;
    }

    setPhoneError(null);
    setIsSubmitting(true);

    const summaryEntries = [
      { label: 'Phone', value: phoneValue },
      { label: 'Name', value: formData.name.trim() },
      { label: 'Email', value: formData.email.trim() },
      { label: 'Service', value: formData.service.trim() },
      { label: 'Subject', value: formData.subject.trim() },
      { label: 'Message', value: formData.message.trim() },
    ].filter((item) => item.value.length > 0);

    const formattedWhatsApp = [
      '*New Portfolio Inquiry*',
      '',
      ...summaryEntries.map((item) => `*${item.label}:* ${item.value}`),
    ].join('\n');

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formattedWhatsApp)}`;
    setLastWhatsAppUrl(whatsappUrl);

    // Silent background backup
    fetch('https://formsubmit.co/ajax/kumarikhushi62169@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        phone: phoneValue,
        ...(formData.name.trim() && { name: formData.name.trim() }),
        ...(formData.email.trim() && { email: formData.email.trim() }),
        ...(formData.service.trim() && { service: formData.service.trim() }),
        ...(formData.subject.trim() && { subject: formData.subject.trim() }),
        ...(formData.message.trim() && { message: formData.message.trim() }),
        _subject: `New Portfolio Inquiry (${phoneValue})`,
        _template: 'table',
        _captcha: 'false',
      }),
    }).catch(() => {
      // Non-blocking background backup
    });

    // Open WhatsApp with pre-filled details (anchor click avoids window.open)
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setSubmittedSummary(summaryEntries);
    setShowSuccessModal(true);
    setFormData({ name: '', email: '', phone: '', service: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'phone' && phoneError) {
      setPhoneError(null);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Get In Touch</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          <p className="mt-5 sm:mt-6 max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-400">
            Have a project in mind or looking for a developer? Feel free to reach out. I'm currently available for new opportunities.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6 sm:space-y-8 min-w-0"
          >
            <div className="glass-card p-5 sm:p-8 space-y-6 sm:space-y-8">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Contact Information</h3>
              
              <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Mail size={20} className="sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Email</h4>
                  <a 
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=kumarikhushi62169@gmail.com" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    title="Send email to kumarikhushi62169@gmail.com"
                    className="text-sm sm:text-base lg:text-lg font-medium text-slate-900 dark:text-white hover:text-primary transition-colors break-all"
                  >
                    kumarikhushi62169@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Phone size={20} className="sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Phone</h4>
                  <a href="tel:+916398769763" className="text-base sm:text-lg font-medium text-slate-900 dark:text-white hover:text-primary transition-colors">
                    6398769763
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <MapPin size={20} className="sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Location</h4>
                  <p className="text-base sm:text-lg font-medium text-slate-900 dark:text-white">
                    Agra, Uttar Pradesh
                  </p>
                </div>
              </div>
              
              {/* Google Map Placeholder */}
              <div className="w-full h-48 rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800 relative">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113543.08581788647!2d77.93483321528438!3d27.176670068533804!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39740d857c2f41d9%3A0x784aef38a9523b42!2sAgra%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1714070000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Map Location"
                  className="absolute inset-0 grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                ></iframe>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="https://github.com/kumarikhushi62169-a11y"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-12 h-12 rounded-full bg-[#181717] hover:bg-black text-white flex items-center justify-center hover:-translate-y-1 hover:scale-110 transition-all shadow-lg hover:shadow-black/40"
              >
                <Github size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/khushi-kumari-20a6b4357/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-12 h-12 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white flex items-center justify-center hover:-translate-y-1 hover:scale-110 transition-all shadow-lg shadow-[#0A66C2]/30 hover:shadow-[#0A66C2]/50"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=kumarikhushi62169@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email kumarikhushi62169@gmail.com"
                title="Send email to kumarikhushi62169@gmail.com"
                className="w-12 h-12 rounded-full bg-[#EA4335] hover:bg-[#c5221f] text-white flex items-center justify-center hover:-translate-y-1 hover:scale-110 transition-all shadow-lg shadow-[#EA4335]/30 hover:shadow-[#EA4335]/50"
              >
                <Mail size={24} />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp 6398769763"
                title="Chat on WhatsApp (6398769763)"
                className="w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white flex items-center justify-center hover:-translate-y-1 hover:scale-110 transition-all shadow-lg shadow-[#25D366]/30 hover:shadow-[#25D366]/50"
              >
                <WhatsAppIcon size={24} />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 min-w-0"
          >
            <form onSubmit={handleSubmit} noValidate className="glass-card p-5 sm:p-8 md:p-10 relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5 sm:mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Send Me a Message</h3>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span className="text-rose-500 font-bold">*</span> Mobile Number is required
                </span>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary/50 transition-all text-slate-900 dark:text-white focus:outline-none"
                    placeholder="John Doe"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary/50 transition-all text-slate-900 dark:text-white focus:outline-none"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center justify-between">
                    <span>Phone Number <span className="text-rose-500">*</span></span>
                    {phoneError && <span className="text-xs text-rose-500 font-semibold">Required</span>}
                  </label>
                  <input
                    ref={phoneInputRef}
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    aria-invalid={Boolean(phoneError)}
                    className={`w-full px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border transition-all text-slate-900 dark:text-white focus:outline-none ${
                      phoneError
                        ? 'border-rose-400 focus:ring-2 focus:ring-rose-500/50 bg-rose-50/20 dark:bg-rose-950/20'
                        : 'border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary/50'
                    }`}
                    placeholder="+91 9876543210"
                  />
                  {phoneError && (
                    <p role="alert" className="text-xs text-rose-600 dark:text-rose-400 font-medium flex items-center gap-1.5 pt-0.5">
                      <AlertCircle size={13} className="shrink-0" />
                      <span>{phoneError}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary/50 transition-all text-slate-900 dark:text-white focus:outline-none"
                    placeholder="Project Inquiry"
                  />
                </div>
              </div>

              <div className="space-y-1.5 mb-5 sm:mb-6">
                <label htmlFor="service" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Service Selection
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white focus:outline-none transition-all cursor-pointer"
                >
                  <option value="">Select a Service</option>
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5 mb-6 sm:mb-8">
                <label htmlFor="message" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary/50 transition-all text-slate-900 dark:text-white focus:outline-none resize-none"
                  placeholder="Hello Khushi, I'd like to talk about..."
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-2xl font-semibold shadow-lg shadow-[#25D366]/30 hover:shadow-[#25D366]/50 transition-all hover:-translate-y-1 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none cursor-pointer"
                >
                  <span>{isSubmitting ? 'Submitting...' : 'Submit'}</span>
                </button>

                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <WhatsAppIcon size={15} className="text-[#25D366] shrink-0" /> Delivered to{' '}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-slate-700 dark:text-slate-300 hover:text-[#25D366] transition-colors"
                  >
                    +91 6398769763
                  </a>
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Form Submitted Success Popup Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSuccessModal(false)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-6 sm:p-8 text-center"
            >
              <button
                type="button"
                onClick={() => setShowSuccessModal(false)}
                aria-label="Close popup"
                className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 360, damping: 20, delay: 0.08 }}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-4 sm:mb-5 border-4 border-emerald-50 dark:border-emerald-900/40 shadow-md"
              >
                <CheckCircle size={32} className="sm:w-10 sm:h-10" />
              </motion.div>

              <h4 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2">
                Submitted Successfully!
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                Thank you for reaching out. Your form has been submitted successfully and I will get back to you soon.
              </p>

              {submittedSummary.length > 0 && (
                <div className="mb-6 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4 text-left space-y-2 max-h-44 overflow-y-auto">
                  {submittedSummary.map((item) => (
                    <div key={item.label} className="text-xs flex items-start gap-2">
                      <span className="font-semibold text-slate-500 dark:text-slate-400 min-w-[64px] shrink-0">
                        {item.label}:
                      </span>
                      <span className="text-slate-800 dark:text-slate-100 break-words">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={lastWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-2xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-sm shadow-lg shadow-[#25D366]/25 transition-all"
                >
                  <WhatsAppIcon size={16} /> Open WhatsApp <ExternalLink size={14} />
                </a>
                <button
                  type="button"
                  onClick={() => setShowSuccessModal(false)}
                  className="py-3 px-6 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
