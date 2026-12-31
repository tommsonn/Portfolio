import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const API_URL = 'https://portfolio-bkvz.onrender.com/api';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(`${API_URL}/contact/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();

      if (response.ok) {
        setMessage('Thank you for your message! I will get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setMessage(data.message || 'Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('Error sending message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const contactItems = [
    { Icon: Mail, label: 'Email', value: 'thomastes433@gmail.com' },
    { Icon: Phone, label: 'Phone', value: '+251 94 128 7843' },
    { Icon: MapPin, label: 'Location', value: 'Ethiopia, Addis Ababa' }
  ];

  return (
    <section
      className="py-24 bg-gradient-to-b from-slate-50 to-white dark:from-[#061520] dark:to-[#0A1F2E] transition-colors duration-300"
      id="contact"
    >
      <div className="max-w-[1280px] mx-auto px-8">
        <h2 className="text-5xl font-extrabold text-center mb-16 relative text-slate-900 dark:text-white">
          Get In Touch
          <span className="block w-[100px] h-1 bg-gradient-to-r from-[#2DD4BF] to-[#0D9488] mt-4 mx-auto rounded-full"></span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-16 items-start">
          {/* Left Column */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold bg-gradient-to-r from-[#0D9488] to-[#14B8A6] dark:from-[#2DD4BF] dark:to-[#5EEAD4] bg-clip-text text-transparent mb-4">
                Let's work together!
              </h3>
              <p className="text-lg leading-relaxed text-slate-600 dark:text-[#CBD5E1]">
                I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
              </p>
            </div>

            <div className="space-y-6">
              {contactItems.map(({ Icon, label, value }) => (
                <div key={label} className="group flex items-start gap-6 p-4 rounded-2xl hover:bg-white dark:hover:bg-[#0F2533]/50 transition-all duration-300">
                  <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-[#2DD4BF] to-[#0D9488] rounded-xl blur opacity-0 group-hover:opacity-75 transition-opacity duration-300"></div>
                    <div className="relative w-[60px] h-[60px] bg-gradient-to-r from-[#2DD4BF] to-[#0D9488] rounded-2xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#061520]" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">{label}</h4>
                    <p className="text-slate-600 dark:text-[#94A3B8]">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 pt-6">
              <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent via-[#2DD4BF] to-transparent"></div>
              <div className="w-2 h-2 rounded-full bg-[#2DD4BF]"></div>
              <div className="w-2 h-2 rounded-full bg-[#0D9488]"></div>
              <div className="w-2 h-2 rounded-full bg-[#2DD4BF]"></div>
              <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent via-[#0D9488] to-transparent"></div>
            </div>
          </div>

          {/* Right Column - Form */}
          <form className="relative group" onSubmit={handleSubmit}>
            <div className="absolute -inset-1 bg-gradient-to-r from-[#2DD4BF] to-[#0D9488] rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
            <div className="relative bg-white dark:bg-[#0F2533] p-10 rounded-2xl border border-slate-200 dark:border-[#1E3A4A]">
              <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Send me a message</h4>

              <div className="space-y-6">
                {[
                  { id: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                  { id: 'email', label: 'Email', type: 'email', placeholder: 'your.email@example.com' },
                  { id: 'subject', label: 'Subject', type: 'text', placeholder: 'What is this about?' }
                ].map((field) => (
                  <div key={field.id}>
                    <label htmlFor={field.id} className="block mb-2 text-sm font-semibold text-slate-700 dark:text-[#CBD5E1]">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      id={field.id}
                      name={field.id}
                      value={formData[field.id]}
                      onChange={handleChange}
                      required
                      placeholder={field.placeholder}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-[#0A1F2E] border border-slate-200 dark:border-[#1E3A4A] rounded-xl text-slate-900 dark:text-white text-base transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#2DD4BF]/50 focus:border-transparent placeholder:text-slate-400 dark:placeholder:text-[#64748B]"
                    />
                  </div>
                ))}

                <div>
                  <label htmlFor="message" className="block mb-2 text-sm font-semibold text-slate-700 dark:text-[#CBD5E1]">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-[#0A1F2E] border border-slate-200 dark:border-[#1E3A4A] rounded-xl text-slate-900 dark:text-white text-base transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#2DD4BF]/50 focus:border-transparent placeholder:text-slate-400 dark:placeholder:text-[#64748B] resize-y min-h-[120px]"
                  ></textarea>
                </div>

                {message && (
                  <div className={`p-4 rounded-xl text-sm ${
                    message.includes('Thank you') || message.includes('success')
                      ? 'bg-emerald-50 dark:bg-[#10B981]/15 text-emerald-800 dark:text-[#6EE7B7] border border-emerald-200 dark:border-[#10B981]/30'
                      : 'bg-red-50 dark:bg-red-500/15 text-red-800 dark:text-red-300 border border-red-200 dark:border-red-500/30'
                  }`}>
                    {message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="group/btn relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-[#2DD4BF] to-[#0D9488] p-[2px] transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="relative flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2DD4BF] to-[#0D9488] px-8 py-4 text-base font-semibold text-[#061520] transition-all duration-300">
                    <span>{loading ? 'Sending...' : 'Send Message'}</span>
                    <Send className={`w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1 ${loading ? 'animate-pulse' : ''}`} />
                  </div>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;