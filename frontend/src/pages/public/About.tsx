import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Headphones, CarFront, Search, Calendar, Key } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const About: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1920&q=80" 
            alt="Scenic drive" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="max-w-2xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
              Driving community forward.
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Making vehicle rental simple, affordable, and community-driven. We connect people who need a ride with those who have one to share.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-brand font-semibold tracking-wide uppercase text-sm mb-3">Our Story</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Born from a simple idea: better utility of the cars we own.</h3>
            <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
              <p>
                RideShare was founded in 2023 when we realized that most vehicles sit idle for 95% of their lifetime. Meanwhile, traditional car rental companies were offering outdated, expensive, and inflexible services.
              </p>
              <p>
                We decided to build a platform that empowers individuals. By allowing vehicle owners to share their cars and motorcycles safely, we're putting money back into the community and making mobility more accessible to everyone.
              </p>
              <p>
                Today, RideShare has grown into a vibrant community of passionate drivers, adventurers, and forward-thinking owners who are reshaping the future of transportation.
              </p>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl h-80 md:h-full min-h-[400px]">
            <img 
              src="https://images.unsplash.com/photo-1529369623266-f5264b696110?auto=format&fit=crop&w=1000&q=80" 
              alt="Community driving" 
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="bg-brand text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {[
              { label: 'Vehicles', value: '500+' },
              { label: 'Happy Users', value: '10,000+' },
              { label: 'Cities', value: '50+' },
              { label: 'Trips Completed', value: '25,000+' },
            ].map((stat, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="flex flex-col">
                <span className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</span>
                <span className="text-brand-100 font-medium">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-brand font-semibold tracking-wide uppercase text-sm mb-3">Simple Process</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How RideShare Works</h3>
            <p className="text-slate-600 text-lg">Hit the road in three simple steps, without the traditional rental counter hassle.</p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-12 relative"
          >
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-slate-200 z-0" />

            <motion.div variants={fadeInUp} className="relative z-10 flex flex-col items-center">
              <div className="h-24 w-24 bg-white rounded-full shadow-lg border border-slate-100 flex items-center justify-center mb-6">
                <Search className="h-10 w-10 text-brand" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">1. Browse</h4>
              <p className="text-slate-600 max-w-xs">Find the perfect car or motorcycle nearby. Filter by make, model, or features.</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="relative z-10 flex flex-col items-center">
              <div className="h-24 w-24 bg-white rounded-full shadow-lg border border-slate-100 flex items-center justify-center mb-6">
                <Calendar className="h-10 w-10 text-brand" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">2. Book</h4>
              <p className="text-slate-600 max-w-xs">Choose your dates and book instantly. Pay securely through our platform.</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="relative z-10 flex flex-col items-center">
              <div className="h-24 w-24 bg-white rounded-full shadow-lg border border-slate-100 flex items-center justify-center mb-6">
                <Key className="h-10 w-10 text-brand" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">3. Drive</h4>
              <p className="text-slate-600 max-w-xs">Meet the owner, grab the keys, and enjoy your trip with full insurance coverage.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Why Choose RideShare?</h2>
          <p className="text-slate-600 text-lg">We provide an unmatched experience for both guests and hosts.</p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {[
            { icon: ShieldCheck, title: 'Verified Owners', desc: 'Every host is vetted and every vehicle is inspected for safety.' },
            { icon: Zap, title: 'Flexible Pricing', desc: 'Find rides for any budget, from economy cars to luxury experiences.' },
            { icon: Headphones, title: '24/7 Support', desc: 'Our dedicated team is always here to help you, day or night.' },
            { icon: CarFront, title: 'Wide Selection', desc: 'From practical sedans to thrilling motorcycles, find exactly what you need.' },
          ].map((feature, idx) => (
            <motion.div key={idx} variants={fadeInUp} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <feature.icon className="h-12 w-12 text-brand mb-6" />
              <h4 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h4>
              <p className="text-slate-600">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Meet the Team</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">The passionate people working behind the scenes to make your journey incredible.</p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { name: 'Sarah Jenkins', role: 'CEO & Founder', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80' },
              { name: 'Michael Chen', role: 'Head of Product', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80' },
              { name: 'Elena Rodriguez', role: 'Community Lead', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80' },
              { name: 'David Smith', role: 'Operations', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80' },
            ].map((member, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="group">
                <div className="relative w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">{member.name}</h4>
                <p className="text-brand">{member.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="bg-slate-900 rounded-3xl p-8 md:p-16 text-center shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-brand rounded-full opacity-20 blur-3xl" />
          <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-brand rounded-full opacity-20 blur-3xl" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to start your journey?</h2>
            <p className="text-xl text-slate-300 mb-10">
              Join thousands of others who are already exploring the world with RideShare. Sign up today and get moving.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/browse">
                <Button size="lg" className="w-full sm:w-auto text-lg px-8">Find a Ride</Button>
              </Link>
              <Link to="/register">
                <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 bg-white/10 text-white border-white/20 hover:bg-white/20">
                  List Your Vehicle
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default About;
