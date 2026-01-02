import { ArrowRight, Truck, MapPin, DollarSign, Smartphone, Layers, Shield, BarChart3, Wifi } from 'lucide-react';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars

// eslint-disable-next-line no-unused-vars
const FeatureCard = ({ icon: Icon, title, description, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.5 }}
        className="card group hover:-translate-y-2 transition-transform duration-300"
    >
        <div className="h-12 w-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
            <Icon className="h-6 w-6 text-accent" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-slate">{description}</p>
    </motion.div>
);

const StepCard = ({ number, title, description, role }) => (
    <div className="relative pl-8 pb-8 border-l-2 border-white/10 last:border-0">
        <div className="absolute left-[-9px] top-0 h-4 w-4 rounded-full bg-accent border-4 border-primary shadow-[0_0_10px_rgba(100,255,218,0.5)]"></div>
        <div className="mb-1 text-xs font-bold text-accent tracking-widest uppercase">{role} Step {number}</div>
        <h4 className="text-lg font-bold text-white mb-1">{title}</h4>
        <p className="text-slate text-sm">{description}</p>
    </div>
);

const Home = () => {
    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
                {/* Background */}
                <div className="absolute inset-0 bg-primary z-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-primary-light/50 to-primary"></div>
                    {/* Abstract map lines could go here */}
                </div>

                <div className="container mx-auto px-4 z-10 relative text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6">
                            <span className="text-accent font-mono text-sm">Now Live in Pan-India</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
                            Turning <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-emerald-400">Empty Miles</span><br />
                            into <span className="text-white">Profitable Miles</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-light mb-10 max-w-2xl mx-auto leading-relaxed">
                            LogiTech is the intelligent backhaul matching platform that connects shippers with empty return trucks, saving fuel and boosting profits.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <button className="w-full sm:w-auto btn-solid text-lg flex items-center justify-center gap-2 group">
                                Post a Load
                                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button className="w-full sm:w-auto btn-primary text-lg">
                                Find Return Loads
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Metrics Banner */}
            <section className="py-12 bg-primary-light/30 border-y border-white/5 backdrop-blur-sm relative z-20 -mt-20 mx-4 md:mx-auto max-w-6xl rounded-xl shadow-2xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/5">
                    <div className="p-4">
                        <div className="text-4xl font-bold text-accent mb-2">35%</div>
                        <div className="text-slate font-mono text-sm">FUEL COSTS SAVED</div>
                    </div>
                    <div className="p-4">
                        <div className="text-4xl font-bold text-white mb-2">15,000+</div>
                        <div className="text-slate font-mono text-sm">TONS CO₂ REDUCED</div>
                    </div>
                    <div className="p-4">
                        <div className="text-4xl font-bold text-accent mb-2">₹70k+</div>
                        <div className="text-slate font-mono text-sm">AVG. EXTRA EARNINGS/MONTH</div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="py-24 bg-primary relative">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">How It Works</h2>
                        <p className="text-slate text-lg max-w-2xl mx-auto">Seamlessly connecting supply and demand through intelligent automation.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                        {/* Shippers Side */}
                        <div className="bg-primary-light p-8 rounded-2xl border border-white/5">
                            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
                                <Layers className="text-accent" /> For Shippers
                            </h3>
                            <div className="space-y-4">
                                <StepCard number="1" role="Shipper" title="Post Load" description="Enter origin, destination, weight, and goods type." />
                                <StepCard number="2" role="Shipper" title="Get Smart Price" description="AI estimates the fair market rate for backhaul routes." />
                                <StepCard number="3" role="Shipper" title="Match & Track" description="Instant match with returning trucks and live GPS tracking." />
                            </div>
                        </div>

                        {/* Drivers Side */}
                        <div className="bg-primary-light p-8 rounded-2xl border border-white/5">
                            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
                                <Truck className="text-accent" /> For Drivers
                            </h3>
                            <div className="space-y-4">
                                <StepCard number="1" role="Driver" title="'Going Home' Mode" description="Enable return mode and set your home destination." />
                                <StepCard number="2" role="Driver" title="View Matches" description="See only loads that align with your return route." />
                                <StepCard number="3" role="Driver" title="Bid & Earn" description="Place a bid, win the load, and get paid instantly upon delivery." />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Features */}
            <section id="features" className="py-24 bg-primary-light/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Platform Features</h2>
                        <p className="text-slate text-lg">Built for speed, reliability, and profitability.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={MapPin}
                            title="Route-based Matching"
                            description="Our algorithm finds loads that minimally deviate from your planned route."
                            delay={0.1}
                        />
                        <FeatureCard
                            icon={DollarSign}
                            title="Instant Estimation"
                            description="Real-time pricing models give you fair rates instantly."
                            delay={0.2}
                        />
                        <FeatureCard
                            icon={Wifi}
                            title="Real-Time Tracking"
                            description="End-to-end visibility for every mile of the journey."
                            delay={0.3}
                        />
                        <FeatureCard
                            icon={Smartphone}
                            title="Driver Companion App"
                            description="Easy-to-use mobile interface for managing trips on the go."
                            delay={0.4}
                        />
                        <FeatureCard
                            icon={Shield}
                            title="Digital POD"
                            description="Paperless proof of delivery with photo and signature capture."
                            delay={0.5}
                        />
                        <FeatureCard
                            icon={BarChart3}
                            title="Earnings Analytics"
                            description="Track fuel savings and extra income per trip."
                            delay={0.6}
                        />
                    </div>
                </div>
            </section>

            {/* Technology Section */}
            <section className="py-24 bg-primary relative overflow-hidden">
                <div className="absolute top-0 right-0 p-32 bg-accent/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 p-32 bg-indigo-500/5 rounded-full blur-3xl"></div>

                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2">
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Powered by Intelligent <br /><span className="text-accent">Geospatial Tech</span></h2>
                            <p className="text-slate text-lg mb-8">
                                We don't just list loads; we solve a complex geometry problem in real-time. Our engine analyzes thousands of active trucks and freight posts to minimize deadhead miles.
                            </p>

                            <ul className="space-y-4">
                                {[
                                    "Geospatial queries with MongoDB",
                                    "Real-time socket updates via Node.js",
                                    "Interactive routing with Mapbox/Leaflet",
                                    "Cross-platform Flutter Driver App"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-slate-light">
                                        <div className="h-2 w-2 bg-accent rounded-full"></div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="lg:w-1/2">
                            <div className="bg-primary-light border border-white/10 rounded-2xl p-8 relative">
                                {/* Abstract Tech Visual */}
                                <div className="grid grid-cols-2 gap-4 opacity-80">
                                    <div className="bg-primary p-4 rounded-lg border border-accent/20">
                                        <div className="text-accent font-mono text-xs mb-2">MATCHING_ALGO</div>
                                        <div className="h-2 w-3/4 bg-white/10 rounded mb-2"></div>
                                        <div className="h-2 w-1/2 bg-white/10 rounded"></div>
                                    </div>
                                    <div className="bg-primary p-4 rounded-lg border border-indigo-500/20">
                                        <div className="text-indigo-400 font-mono text-xs mb-2">ROUTE_OPT</div>
                                        <div className="h-2 w-2/3 bg-white/10 rounded mb-2"></div>
                                        <div className="h-2 w-full bg-white/10 rounded"></div>
                                    </div>
                                    <div className="col-span-2 bg-primary p-4 rounded-lg border border-white/5">
                                        <div className="flex justify-between items-center mb-4">
                                            <span className="text-slate-light text-sm font-mono">LIVE_DATA_STREAM</span>
                                            <div className="h-2 w-2 bg-red-500 rounded-full animate-pulse"></div>
                                        </div>
                                        <div className="flex gap-1 h-8 items-end">
                                            {[40, 70, 45, 90, 60, 75, 50, 80].map((h, i) => (
                                                <div key={i} style={{ height: `${h}%` }} className="flex-1 bg-accent/20 rounded-t"></div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-primary-light border-t border-white/10 pt-16 pb-8">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-start mb-12">
                        <div className="mb-8 md:mb-0">
                            <div className="flex items-center space-x-2 mb-4">
                                <Truck className="h-8 w-8 text-accent" />
                                <span className="text-2xl font-display font-bold text-white">Logi<span className="text-accent">Tech</span></span>
                            </div>
                            <p className="text-slate max-w-xs">Optimizing the supply chain (one truck at a time).</p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            <div>
                                <h4 className="text-white font-bold mb-4">Platform</h4>
                                <ul className="space-y-2 text-slate-light text-sm">
                                    <li><a href="#" className="hover:text-accent">Shippers</a></li>
                                    <li><a href="#" className="hover:text-accent">Drivers</a></li>
                                    <li><a href="#" className="hover:text-accent">Pricing</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="text-white font-bold mb-4">Company</h4>
                                <ul className="space-y-2 text-slate-light text-sm">
                                    <li><a href="#" className="hover:text-accent">About</a></li>
                                    <li><a href="#" className="hover:text-accent">Careers</a></li>
                                    <li><a href="#" className="hover:text-accent">Contact</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-white/5 pt-8 text-center text-slate text-sm">
                        © 2024 LogiTech Solutions. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
