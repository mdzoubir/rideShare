import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Eye, Lock } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const Privacy: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="bg-white rounded-3xl shadow-xl overflow-hidden p-8 md:p-12"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-brand-50 p-3 rounded-full text-brand">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Privacy Policy</h1>
          </div>
          
          <div className="prose prose-slate max-w-none space-y-6 text-slate-600">
            <p className="text-sm text-slate-500 italic">Last Updated: June 15, 2026</p>
            
            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">1. Information We Collect</h2>
              <p>
                We collect information you provide directly to us, such as when you create an account, list a vehicle, or communicate with other users. This includes your name, email, phone number, and driver's license details.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">2. How We Use Your Information</h2>
              <p>
                We use your information to facilitate vehicle rentals, process payments, verify identities, and improve our services. We may also use it to communicate with you about your account or our platform.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">3. Sharing of Information</h2>
              <p>
                We share necessary information between hosts and guests to facilitate bookings. We do not sell your personal information to third parties. We may share data with service providers who help us operate our platform.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">4. Data Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your personal information. However, no method of transmission over the Internet is 100% secure.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">5. Your Choices</h2>
              <p>
                You can access, update, or delete your account information at any time through your profile settings. You can also opt-out of marketing communications.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Privacy;
