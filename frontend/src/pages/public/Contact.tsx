import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, MessageCircle, ChevronDown } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import toast from 'react-hot-toast';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { api } from '../../utils/api';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(20, 'Message must be at least 20 characters')
});

type ContactFormData = z.infer<typeof contactSchema>;

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const faqs = [
  {
    question: "How do I list my vehicle?",
    answer: "You can list your vehicle by creating an account, navigating to your Dashboard, and clicking 'Add Listing'. You'll need to provide details like the make, model, year, clear photos, and your daily price."
  },
  {
    question: "What documents do I need to rent?",
    answer: "To rent a vehicle, you must have a valid driver's license, be at least 21 years old (for most vehicles), and have a clean driving record. You'll upload your license during the booking process."
  },
  {
    question: "How does payment work?",
    answer: "Payments are handled securely through our platform. You'll be charged when your booking is confirmed. Owners receive their payouts 24 hours after a successful trip concludes."
  },
  {
    question: "What if the vehicle is damaged?",
    answer: "Every trip on RideShare is covered by our $1M liability insurance policy and comprehensive physical damage protection. If damage occurs, report it immediately through the app, and our claims team will handle it."
  },
  {
    question: "Can I cancel my reservation?",
    answer: "Yes, you can cancel for a full refund up to 24 hours before your trip starts. Cancellations made within 24 hours of the trip start time may be subject to a cancellation fee."
  }
];

const Contact: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      await api.contact.submit(data);
      toast.success("Message sent successfully! We'll get back to you soon.");
      reset();
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to send message. Please try again later.");
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* Header Section */}
      <div className="bg-slate-900 py-20 text-white text-center">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="max-w-3xl mx-auto px-4"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Get in Touch</h1>
          <p className="text-lg text-slate-300">
            Have questions about hosting, renting, or just want to say hi? We'd love to hear from you.
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 -mt-10">
        
        {/* Main Content: Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden mb-24">
          
          {/* Left Column: Form */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="p-8 md:p-12 lg:p-16"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-brand-50 p-3 rounded-full text-brand">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Send us a message</h2>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <Input
                label="Full Name"
                {...register('name')}
                error={errors.name?.message}
                placeholder="John Doe"
              />
              
              <Input
                label="Email Address"
                type="email"
                {...register('email')}
                error={errors.email?.message}
                placeholder="john@example.com"
              />

              <Input
                label="Subject"
                {...register('subject')}
                error={errors.subject?.message}
                placeholder="How can we help?"
              />

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                <textarea
                  {...register('message')}
                  rows={5}
                  className={`block w-full rounded-md border border-slate-300 px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-brand focus:ring-brand outline-none transition-colors ${errors.message ? 'border-red-500 focus:ring-red-500' : ''}`}
                  placeholder="Tell us more about your inquiry..."
                />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
              </div>

              <Button type="submit" size="lg" className="w-full" isLoading={isSubmitting}>
                Send Message
              </Button>
            </form>
          </motion.div>

          {/* Right Column: Info & Map */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="bg-slate-900 text-white p-8 md:p-12 lg:p-16 relative"
          >
            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-brand rounded-full opacity-20 blur-3xl pointer-events-none" />
            
            <h2 className="text-2xl font-bold mb-8 relative z-10">Contact Information</h2>
            
            <div className="space-y-8 relative z-10 mb-12">
              <div className="flex items-start">
                <MapPin className="h-6 w-6 text-brand mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-lg mb-1">Our Office</h4>
                  <p className="text-slate-400 leading-relaxed">
                    123 Market Street, Suite 400<br />
                    San Francisco, CA 94105<br />
                    United States
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Phone className="h-6 w-6 text-brand mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-lg mb-1">Phone</h4>
                  <p className="text-slate-400">
                    +1 (800) 123-4567<br />
                    Mon-Fri from 8am to 6pm
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Mail className="h-6 w-6 text-brand mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-lg mb-1">Email</h4>
                  <p className="text-slate-400">
                    support@rideshare.com<br />
                    press@rideshare.com
                  </p>
                </div>
              </div>
            </div>

            <div className="relative z-10">
              <h4 className="font-semibold text-lg mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="bg-white/10 px-4 py-2 rounded-full hover:bg-brand transition-colors text-sm font-medium">
                  Facebook
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="bg-white/10 px-4 py-2 rounded-full hover:bg-brand transition-colors text-sm font-medium">
                  Twitter
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="bg-white/10 px-4 py-2 rounded-full hover:bg-brand transition-colors text-sm font-medium">
                  Instagram
                </a>
              </div>
            </div>

            {/* Mock Map Placeholder */}
            <div className="absolute bottom-0 left-0 right-0 h-48 opacity-40 mix-blend-luminosity">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80" 
                alt="Map" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
            </div>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="max-w-3xl mx-auto"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-600 text-lg">Quick answers to questions you may have.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="bg-white border border-slate-200 rounded-xl overflow-hidden transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <button
                  className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                >
                  <span className="font-semibold text-slate-900 pr-4">{faq.question}</span>
                  <ChevronDown 
                    className={`h-5 w-5 text-slate-400 flex-shrink-0 transition-transform duration-200 ${activeFaq === index ? 'transform rotate-180' : ''}`} 
                  />
                </button>
                <div 
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${activeFaq === index ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-slate-600">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Contact;
