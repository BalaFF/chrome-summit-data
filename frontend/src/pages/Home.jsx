import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import * as Icons from "lucide-react";
import Header from "../components/Header";

const Footer = lazy(() => import("../components/Footer"));

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Header />
      <main className="pt-16">
        <section className="container mx-auto px-4 md:px-6 py-12 md:py-24 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white to-[#5E6AD2] bg-clip-text text-transparent">
                Gold Price
                <br />
                <span className="text-[#5E6AD2]">Predictions</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
                AI-powered forecasting with real-time data and historical analysis for smarter investment decisions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/login"
                  className="px-8 py-4 bg-gradient-to-r from-[#5E6AD2] to-[#23244a] rounded-2xl text-lg font-semibold hover:shadow-[0_0_30px_rgba(94,106,210,0.5)] active:scale-95 transition-all duration-300"
                >
                  Get Started
                </Link>
                <Link
                  to="/dashboard"
                  className="px-8 py-4 border-2 border-[#5E6AD2] text-[#5E6AD2] rounded-2xl text-lg font-semibold hover:bg-[#5E6AD2] hover:text-white active:scale-95 transition-all duration-300"
                >
                  View Dashboard
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-16"
            >
              <img
                src="https://images.pexels.com/photos/342946/pexels-photo-342946.jpeg"
                alt="Gold Technology"
                className="w-full max-w-3xl mx-auto rounded-2xl shadow-[0_25px_50px_-12px_rgba(94,106,210,0.25)] border border-white/10"
                onError={(e) => (e.target.src = "https://placehold.co/1200x800/1a1a2e/eaeaea?text=Gold+Technology")}
              />
            </motion.div>
          </div>
        </section>

        <section className="container mx-auto px-4 md:px-6 py-16 md:py-24">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12 md:mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Why Choose Us</h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Professional-grade tools for accurate gold price forecasting
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: "TrendingUp", title: "Real-Time Data", desc: "Live market feeds with millisecond updates" },
                { icon: "Brain", title: "AI Predictions", desc: "Machine learning models for accurate forecasting" },
                { icon: "BarChart3", title: "Historical Analysis", desc: "Deep insights from decades of market data" }
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: i * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-[#23244a]/20 rounded-2xl p-8 border border-white/10 hover:border-[#5E6AD2]/50 transition-all duration-300 group"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#5E6AD2]/20 to-[#5E6AD2]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon name={item.icon} className="w-8 h-8 text-[#5E6AD2]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 md:px-6 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center bg-gradient-to-r from-[#5E6AD2]/10 to-[#23244a]/10 rounded-2xl p-8 md:p-12 border border-white/10"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start?</h2>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of investors using our platform to make informed decisions
            </p>
            <Link
              to="/register"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#5E6AD2] to-[#23244a] rounded-2xl text-lg font-semibold hover:shadow-[0_0_30px_rgba(94,106,210,0.5)] active:scale-95 transition-all duration-300"
            >
              <Icon name="Rocket" className="w-5 h-5" />
              Create Free Account
            </Link>
          </motion.div>
        </section>
      </main>
      <Suspense fallback={<div className="flex justify-center p-8">Loading...</div>}>
        <Footer />
      </Suspense>
    </div>
  );
}