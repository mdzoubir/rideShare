import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ShieldCheck, Scale } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const Terms: React.FC = () => {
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
              <Scale className="h-8 w-8" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Terms of Service</h1>
          </div>
          
          <div className="prose prose-slate max-w-none space-y-6 text-slate-600">
            <p className="text-sm text-slate-500 italic">Last Updated: June 15, 2026</p>
            
            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">1. Acceptance of Terms</h2>
              <p>
                By accessing or using the RideShare platform, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">2. User Responsibilities</h2>
              <p>
                Users are responsible for maintaining the confidentiality of their account information and for all activities that occur under their account. You must be at least 21 years old and possess a valid driver's license to rent a vehicle.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">3. Listing and Booking</h2>
              <p>
                Hosts must provide accurate information about their vehicles. Guests must return vehicles in the same condition they were received, with the same level of fuel, and at the agreed-upon time and location.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">4. Fees and Payments</h2>
              <p>
                RideShare charges a service fee for each booking. Payouts to hosts are processed after the successful completion of a trip. All payments are handled securely through our payment partners.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">5. Insurance and Liability</h2>
              <p>
                Every trip is covered by our insurance policy. However, users are encouraged to maintain their own personal insurance. RideShare is not liable for indirect or consequential damages arising from the use of the platform.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Terms;
