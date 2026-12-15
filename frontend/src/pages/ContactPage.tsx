import React, { useState } from 'react';
import { Mail, MessageSquare, CheckCircle2, Send, ShieldCheck, MapPin, Phone } from 'lucide-react';
import { SEO } from '../components/common/SEO';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('General enquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <SEO
        title="Contact Us — We'd Love to Hear From You"
        description="Have a question, need technical support or want to explore an educational partnership? Get in touch with the Anatomy Lab AI team."
      />

      {/* Header */}
      <div className="max-w-2xl mx-auto text-center space-y-3">
        <div className="inline-flex items-center space-x-2 bg-softTeal border border-brandTeal/30 text-brandTeal px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
          <Mail className="w-3.5 h-3.5" />
          <span>Get In Touch</span>
        </div>
        <h1 className="text-4xl font-extrabold text-textPrimary tracking-tight">We'd Love to Hear From You</h1>
        <p className="text-sm text-textSecondary leading-relaxed">
          Have a question, need technical support or want to explore an educational partnership? Get in touch with the Anatomy Lab AI team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Contact Form (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-borderLight rounded-3xl p-8 space-y-6 shadow-card-soft">
          <h2 className="text-xl font-bold text-textPrimary flex items-center space-x-2">
            <MessageSquare className="w-5 h-5 text-brandTeal" />
            <span>Send Us a Message</span>
          </h2>

          {submitted ? (
            <div className="bg-softTeal border border-brandTeal/40 text-brandTeal p-6 rounded-2xl space-y-2 text-center">
              <CheckCircle2 className="w-8 h-8 text-brandTeal mx-auto" />
              <h3 className="text-base font-bold">Message Sent Successfully!</h3>
              <p className="text-xs text-textSecondary">
                Thank you for reaching out. A member of our medical support team will respond to {email} within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="block font-bold text-textPrimary uppercase tracking-wider">Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Dr. Alex Rivera"
                  className="w-full bg-pageBg border border-borderLight focus:border-brandTeal rounded-xl p-3 text-textPrimary focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-textPrimary uppercase tracking-wider">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex.rivera@medschool.edu"
                  className="w-full bg-pageBg border border-borderLight focus:border-brandTeal rounded-xl p-3 text-textPrimary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block font-bold text-textPrimary uppercase tracking-wider">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-pageBg border border-borderLight focus:border-brandTeal rounded-xl p-3 text-textPrimary focus:outline-none"
                  >
                    <option value="General enquiry">General Enquiry</option>
                    <option value="Technical support">Technical Support</option>
                    <option value="Educational partnership">Educational Partnership</option>
                    <option value="Institutional enquiry">Institutional Enquiry</option>
                    <option value="Billing and subscriptions">Billing & Subscriptions</option>
                    <option value="Content correction">Content Correction</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block font-bold text-textPrimary uppercase tracking-wider">Subject</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Brief summary..."
                    className="w-full bg-pageBg border border-borderLight focus:border-brandTeal rounded-xl p-3 text-textPrimary focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-textPrimary uppercase tracking-wider">Message *</label>
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your question or inquiry in detail..."
                  className="w-full bg-pageBg border border-borderLight focus:border-brandTeal rounded-xl p-3 text-textPrimary focus:outline-none h-32 leading-relaxed"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brandTeal hover:bg-brandTeal-600 text-white font-bold py-3.5 rounded-xl shadow-md transition flex items-center justify-center space-x-2 text-xs"
              >
                <Send className="w-4 h-4" />
                <span>Submit Enquiry</span>
              </button>
            </form>
          )}
        </div>

        {/* Info Box (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-borderLight rounded-3xl p-8 space-y-6 shadow-card-soft flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-textPrimary">Contact Information</h3>
            <p className="text-xs text-textSecondary leading-relaxed">
              Our medical education team is available Monday through Friday to support students, educators, and institutional partners.
            </p>

            <div className="space-y-3 text-xs pt-2">
              <div className="flex items-start space-x-3 p-3 bg-pageBg rounded-xl border border-borderLight">
                <Mail className="w-4 h-4 text-brandTeal shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-textPrimary">Email Support</div>
                  <div className="text-textSecondary">support@anatomylab.ai</div>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 bg-pageBg rounded-xl border border-borderLight">
                <ShieldCheck className="w-4 h-4 text-brandTeal shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-textPrimary">Medical Review Desk</div>
                  <div className="text-textSecondary">review@anatomylab.ai</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-softTeal p-4 rounded-2xl border border-brandTeal/30 text-xs text-brandTeal font-medium">
            💡 <strong>Quick Tip:</strong> For anatomical inaccuracy corrections, you can also use the inline "Report Issue" button on any flashcard.
          </div>
        </div>
      </div>
    </div>
  );
};
