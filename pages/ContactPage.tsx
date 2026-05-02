
import React from 'react';
import ScrollAnimator from '../components/ScrollAnimator';

const ContactPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-12">
      <ScrollAnimator>
        <div className="text-center">
          <h1 className="text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-16">
            Have a question, a proposal, or just want to say hello? We'd love to hear from you.
          </p>
        </div>
      </ScrollAnimator>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        {/* Contact Info */}
        <ScrollAnimator>
            <div className="space-y-8">
                <div>
                    <h3 className="text-xl font-semibold text-blue-400 mb-2">Email Us</h3>
                    <p className="text-gray-300">Our support team will get back to you within 24 hours.</p>
                    <a href="mailto:support@bns.com" className="text-white font-medium hover:underline">support@bns.com</a>
                </div>
                <div>
                    <h3 className="text-xl font-semibold text-blue-400 mb-2">Visit Our Headquarters</h3>
                    <p className="text-gray-300">123 Futura Avenue, Neo-City 54321, Earth</p>
                </div>
                <div>
                    <h3 className="text-xl font-semibold text-blue-400 mb-2">Call Us</h3>
                    <p className="text-gray-300">Mon - Fri, 9am - 5pm (GMT)</p>
                    <a href="tel:+1234567890" className="text-white font-medium hover:underline">(+1) 234-567-890</a>
                </div>
            </div>
        </ScrollAnimator>

        {/* Contact Form */}
        <ScrollAnimator style={{ transitionDelay: '150ms' }}>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 shadow-lg">
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="mb-5">
                  <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-300">Full Name</label>
                  <input type="text" id="name" className="bg-slate-900/50 border border-white/20 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" placeholder="John Doe" required />
                </div>
                <div className="mb-5">
                  <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-300">Email Address</label>
                  <input type="email" id="email" className="bg-slate-900/50 border border-white/20 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" placeholder="name@bns.com" required />
                </div>
                <div className="mb-5">
                  <label htmlFor="message" className="block mb-2 text-sm font-medium text-gray-300">Your Message</label>
                  <textarea id="message" rows={4} className="bg-slate-900/50 border border-white/20 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" placeholder="Let us know how we can help..."></textarea>
                </div>
                <button type="submit" className="w-full text-white bg-blue-500 hover:bg-blue-600 focus:ring-4 focus:outline-none focus:ring-blue-300 font-bold rounded-lg text-sm px-5 py-3 text-center transition-colors duration-300">Send Message</button>
              </form>
            </div>
        </ScrollAnimator>
      </div>
    </div>
  );
};

export default ContactPage;
