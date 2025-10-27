import React, { useState } from 'react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage('Please fill out all required fields.');
      setSubmissionStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmissionStatus('idle');
    setErrorMessage('');

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmissionStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset success message after some time
      setTimeout(() => setSubmissionStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <div className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-16 md:py-24">
        <header className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-400">Connect with MiyaziVision</h1>
          <p className="mt-4 text-xl text-gray-300">Let's Discuss Your Project</p>
        </header>

        <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto">
          <div className="bg-gray-800 p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
            <form noValidate onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name" 
                  required
                  className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white p-3"
                />
              </div>
               <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email" 
                  required
                  className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white p-3"
                />
              </div>
               <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help?" 
                  className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white p-3"
                />
              </div>
               <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows={4} 
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project..." 
                  required
                  className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-white p-3"
                ></textarea>
              </div>
              <div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-full transition duration-300 disabled:bg-blue-800 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
              {submissionStatus === 'success' && (
                <p className="text-green-400 text-center">Thank you! Your message has been sent successfully.</p>
              )}
              {submissionStatus === 'error' && (
                <p className="text-red-400 text-center">{errorMessage}</p>
              )}
            </form>
          </div>
          <div>
             <h2 className="text-2xl font-bold mb-6">Other Ways to Reach Us</h2>
             <div className="space-y-6 text-lg">
                <p>
                    <strong className="text-blue-400">Email:</strong><br/>
                    <a href="mailto:contact@miyazivision.com" className="text-gray-300 hover:text-white">contact@miyazivision.com</a>
                </p>
                 <p>
                    <strong className="text-blue-400">Phone:</strong><br/>
                    <span className="text-gray-300">(555) 123-4567</span>
                </p>
                <p>
                    <strong className="text-blue-400">Office Hours:</strong><br/>
                    <span className="text-gray-300">Monday - Friday, 9am - 5pm EST</span>
                </p>
             </div>
             <div className="mt-10">
                <h3 className="text-xl font-bold mb-4">Request a Free Consultation</h3>
                <p className="text-gray-400 mb-4">Let's have a no-obligation chat about your project to see how we can help you achieve your goals.</p>
                <button className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-full transition duration-300">
                  Book a Call
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;