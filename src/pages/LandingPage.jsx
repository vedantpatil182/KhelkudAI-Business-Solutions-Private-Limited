/* eslint-disable react/no-unescaped-entities */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PixelatedCanvas } from '../components/ui/pixelated-canvas';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="font-display">
            {/* Navigation */}
            <nav className="fixed w-full z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20 items-center">
                        <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => navigate('/')}>
                            <img alt="KhelkudAI Logo" className="h-12 w-auto" src="https://multimodal-storage-prod.sandbox.google.com/b/gtech-mms-test/o/2026-02-19%2F20%3A14%3A08%2F4e8ca6b1-4c28-4444-934c-6f8c7b8971f4?alt=media&token=262243d7-4180-4927-b08e-8a0339d2f2d9" />
                        </div>
                        <div className="hidden md:flex space-x-8 items-center">
                            <a href="#" className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary font-medium">Home</a>
                            <a href="#services" className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary font-medium">Services</a>
                            <a href="#why-us" className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary font-medium">Why Choose Us</a>
                            <a href="#teams" className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary font-medium">Clubs</a>
                            <button className="bg-primary text-white px-6 py-2.5 rounded-full font-semibold hover:opacity-90 transition-all">Get Started</button>
                            <button className="p-2 text-slate-500 dark:text-slate-400" onClick={() => document.documentElement.classList.toggle('dark')}>
                                <span className="material-icons-round">dark_mode</span>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Header */}
            <header className="relative pt-20 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img alt="Sports Stadium Background" className="w-full h-full object-cover opacity-20 dark:opacity-30" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAytKbSe1mHrzTkRFB6bAMH54OPsI1PMPJp3gh4IkapDePy8fshyLhdMnHH18B58xcY8nk7r3U8KP1WQyN7RMUN3tQ9OQTmuf2OyAZgc6ENqElY2DbRDtDe9-ERI1o_odykePjqTioz_iw16ii2a3iOytZoAgL0TCa8sBuO_kjJNL4f8IrB2FLC2uKrcD7H4iQeb4UUMnCZDbsvqrP4zXCCu91ZPjpx4SvisN0WCaXmN9xQDrOBtg0kP6oNAqcTizlXJ5dNrz2u-Ec" />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-light/50 to-background-light dark:via-background-dark/50 dark:to-background-dark"></div>
                </div>
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32 text-center lg:text-left flex flex-col lg:flex-row items-center">
                    <div className="lg:w-1/2 space-y-8">
                        <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary dark:bg-primary/20 font-bold text-sm tracking-wide uppercase">
                            <span className="mr-2">⚡</span> Powered by Artificial Intelligence
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-tight">
                            Elevate Your Game with <span className="text-primary">KhelkudAI</span>
                        </h1>
                        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0">
                            The next generation of sports management. Book venues, manage teams, and organize tournaments with the power of AI-driven insights.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <button onClick={() => navigate('/venues')} className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-primary/30 transition-all flex items-center justify-center">
                                Get Started Now
                                <span className="material-icons-round ml-2">arrow_forward</span>
                            </button>
                            <button onClick={() => navigate('/dashboard')} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
                                View Demo
                            </button>
                        </div>
                        <div className="flex items-center justify-center lg:justify-start space-x-6 text-slate-500">
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold text-slate-900 dark:text-white">500+</span>
                                <span className="text-sm">Venues</span>
                            </div>
                            <div className="w-px h-8 bg-slate-300 dark:bg-slate-700"></div>
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold text-slate-900 dark:text-white">10k+</span>
                                <span className="text-sm">Players</span>
                            </div>
                            <div className="w-px h-8 bg-slate-300 dark:bg-slate-700"></div>
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold text-slate-900 dark:text-white">50+</span>
                                <span className="text-sm">AI Models</span>
                            </div>
                        </div>
                    </div>
                    <div className="lg:w-1/2 mt-16 lg:mt-0 relative">
                        <div className="relative">
                            <div className="relative flex justify-center items-center">
                                <PixelatedCanvas
                                    src="/football-player.jpg"
                                    width={600}
                                    height={600}
                                    cellSize={5}
                                    dotScale={0.75}
                                    shape="square"
                                    backgroundColor="#0D5C4F"
                                    dropoutStrength={0.05}
                                    interactive
                                    distortionStrength={0.4}
                                    distortionRadius={180}
                                    distortionMode="repel"
                                    followSpeed={0.12}
                                    jitterStrength={0}
                                    jitterSpeed={1}
                                    sampleAverage
                                    className="rounded-3xl shadow-2xl relative z-10 border-4 border-white dark:border-slate-800 w-full h-auto max-w-lg mx-auto"
                                />
                            </div>
                            <div className="absolute -top-10 -right-10 w-48 h-48 bg-primary/20 rounded-full blur-3xl"></div>
                            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/30 rounded-full blur-3xl"></div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Services Section */}
            <section id="services" className="py-24 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-3">Our Expertise</h2>
                        <h3 className="text-4xl font-extrabold dark:text-white">Comprehensive Sports Solutions</h3>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="p-8 rounded-3xl bg-background-light dark:bg-slate-800 border border-slate-100 dark:border-slate-700 group hover:border-primary transition-all">
                            <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                                <span className="material-icons-round text-3xl">event_available</span>
                            </div>
                            <h4 className="text-xl font-bold mb-4 dark:text-white">Smart Booking</h4>
                            <p className="text-slate-600 dark:text-slate-400 mb-6">Real-time availability for football pitches, cricket grounds, and tennis courts. Instant confirmation via AI matching.</p>
                            <a href="#" className="text-primary font-bold flex items-center hover:underline">Learn more <span className="material-icons-round text-sm ml-1">chevron_right</span></a>
                        </div>
                        <div className="p-8 rounded-3xl bg-background-light dark:bg-slate-800 border border-slate-100 dark:border-slate-700 group hover:border-primary transition-all">
                            <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                                <span className="material-icons-round text-3xl">groups</span>
                            </div>
                            <h4 className="text-xl font-bold mb-4 dark:text-white">Team Management</h4>
                            <p className="text-slate-600 dark:text-slate-400 mb-6">Manage rosters, player statistics, and performance analytics with our advanced data-driven dashboard.</p>
                            <a href="#" className="text-primary font-bold flex items-center hover:underline">Learn more <span className="material-icons-round text-sm ml-1">chevron_right</span></a>
                        </div>
                        <div className="p-8 rounded-3xl bg-background-light dark:bg-slate-800 border border-slate-100 dark:border-slate-700 group hover:border-primary transition-all">
                            <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                                <span className="material-icons-round text-3xl">sports_score</span>
                            </div>
                            <h4 className="text-xl font-bold mb-4 dark:text-white">Tournament Portal</h4>
                            <p className="text-slate-600 dark:text-slate-400 mb-6">Host and automate league fixtures, live scoring, and bracket management effortlessly.</p>
                            <a href="#" className="text-primary font-bold flex items-center hover:underline">Learn more <span className="material-icons-round text-sm ml-1">chevron_right</span></a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Us Section */}
            <section id="why-us" className="py-24 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2 grid grid-cols-2 gap-4">
                            <img alt="Action Sport 1" className="rounded-2xl h-64 w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEnbObfZX2TeOMfzJv3YLpk9dOknWctkZZJRJ91DCKpSmIeCK9fNFMqd1yLhMQvZfTcgJr3Aklh110OKTOqJ0oQq55Ty2N4UWFcKmp7XqXTRtVGTOVB2LOCxrKqchqw5_S84KzyukoIHmJ8xYwSTMWm_8eWzZzgyu8mbi9v9oFLjUVAVEvrRCrV_Q-3jpiVoZU-po7V0urecOb2RHawDQ5DW5CF-LWZftYvr1gsq7U_NBJA-II7MBFxjbWf0guGJYRXRyAy5m5eiA" />
                            <img alt="Action Sport 2" className="rounded-2xl h-48 w-full object-cover mt-8" src="https://lh3.googleusercontent.com/aida-public/AB6AXuApn-fREAlDhjSWriYG7iD7yuw-1gs5aJbovNPtiQbibutYeDAMNVJVPBcEgNqqiWtRiC4lw5kGKSLm7_6GOVvcB22gOQS3ybaKfmP-n9mp0CEv3nlopMTTUWn1RiKaKRqsdAaLdhLVeSy4ErlktIjfHxNgf6HWqB9rG4327yq6fkGIgC0jErYb1k6SSVeByvaxNwJ9JskXFp2Jko8zpGA4_R6fBBgrhwSR-UNIphUrqjQsgAccrDBKH_0eMVYCPZ08yw7-iNp9Ja0" />
                            <img alt="Action Sport 3" className="rounded-2xl h-48 w-full object-cover -mt-8" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEvMh3WRyJ8EFPJOtkb1oxf534R_fG-MFUVZDbhx4NXNfdmj17WXoj_xDvT8VopLyW2pas3oo86i6M9pr1v-ytpjc2nT0nf2d244FoWViofzWf9aasEone8zN8P3KolCPOu9zPxlLsdJP7PnYGPuNITK7ABltFHy0SBuW08KcObFAgIjn4CAl9m7vCG40eXbEJxSbLYI5gMfEZd950c_Cah1NPVfMds39AsMXF6hA4vc6IRkXCj2rLq6lLomIBU1LUkATU2A-x80g" />
                            <img alt="Action Sport 4" className="rounded-2xl h-64 w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLSnnL8qsSkRwWQq855ybVNCEvGRqtkDquqj3_SKu3zWJ5MP2K340uJdva4U7kchxFKogeKXO168YDd44JoAmBC8NvUdOm7IRDpKQcqCkmJZerYnEDA2dtCNgB2QVpIh5Zq9kg4HyuVNXZzVBKHrUx0SPefUUe5LfnsMqJIXHr9u8zluqkRcUjnRgNUT8n-f5aKnAuQgIh5i1jdax2oVIEghwbXxkIkRju-VYEAcgyk5mH0Gp268BD5chWdq1W6MdgQSN0VFvH7tY" />
                        </div>
                        <div className="lg:w-1/2 space-y-8">
                            <h2 className="text-primary font-bold uppercase tracking-widest text-sm">Why KhelkudAI</h2>
                            <h3 className="text-4xl font-extrabold dark:text-white">Engineered for Sports Excellence</h3>
                            <div className="space-y-6">
                                <div className="flex items-start">
                                    <div className="mt-1 bg-primary text-white p-1 rounded-md">
                                        <span className="material-icons-round text-base">check</span>
                                    </div>
                                    <div className="ml-4">
                                        <h4 className="font-bold dark:text-white">AI-Powered Analytics</h4>
                                        <p className="text-slate-600 dark:text-slate-400">Get deep insights into player performance and heatmaps from your matches.</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="mt-1 bg-primary text-white p-1 rounded-md">
                                        <span className="material-icons-round text-base">check</span>
                                    </div>
                                    <div className="ml-4">
                                        <h4 className="font-bold dark:text-white">Seamless Booking Experience</h4>
                                        <p className="text-slate-600 dark:text-slate-400">Book your favorite turf or court in less than 30 seconds with 0 booking fees.</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="mt-1 bg-primary text-white p-1 rounded-md">
                                        <span className="material-icons-round text-base">check</span>
                                    </div>
                                    <div className="ml-4">
                                        <h4 className="font-bold dark:text-white">Community Driven</h4>
                                        <p className="text-slate-600 dark:text-slate-400">Join a network of over 10,000 sports enthusiasts and find local players.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Teams Section */}
            <section id="teams" className="py-24 bg-slate-50 dark:bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-3">Community</h2>
                            <h3 className="text-4xl font-extrabold dark:text-white">Featured Clubs & Teams</h3>
                        </div>
                        <button className="text-primary font-bold hover:underline flex items-center">
                            View all clubs <span className="material-icons-round ml-1">east</span>
                        </button>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all border border-transparent hover:border-primary">
                            <img alt="United FC" className="w-full h-40 object-cover rounded-2xl mb-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuArkoXr3mk3bm7mqBUVH6a4Q8FVu7zpE-owoAMGeknKneXU3EqKDfkDjtlc_57omAaJMFr7IUDvqo8NlWRnVvQ_7JaNKAiNOCZ7EDnW5aLmpB-sZOj318ekhjg4FhzM097Fe94gKPM85-LFok4xxvSIOM9RiJhIWvXAyRYTRrZMOq7r5E2IXHKqLm0SmxtIDVmfSoO5cnp1fpY6I50HY6nVa-4KhIgGfqHEiUnafTSK3D6anHjvdPJpRfI16MJJFrikYGTNEaq0rio" />
                            <h5 className="text-lg font-bold mb-1 dark:text-white">United Strikers FC</h5>
                            <p className="text-sm text-slate-500 mb-4">London • Football</p>
                            <div className="flex justify-between items-center">
                                <span className="text-xs bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 px-2 py-1 rounded-full font-bold">RECRUITING</span>
                                <button className="p-2 text-primary hover:bg-primary/10 rounded-full transition-colors">
                                    <span className="material-icons-round">add_circle_outline</span>
                                </button>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all border border-transparent hover:border-primary">
                            <img alt="Titans CC" className="w-full h-40 object-cover rounded-2xl mb-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEqDz9CieNLE48HYw2-Ua1IiRsk5RKzth0USb_T6lEusfjzzdooLRC3BNsczdMZV8dA3WaIBeg2Zc-9zXsLkmDUExr3U2D0DpgHixZttjI4HgemVFcNxsCr_EmDUFHjywlvSr142WzREE658bwXCx0w-RLECb7oZPgQmFV28aaHLE9YrgHdcCyLqxidNyYCtfmfv-1Ew5t2lMc51mgS9nuIjqw98ToGYTUgFP_RInxaHTTBrxNK93DJgtv3iCFXkMwjGwBX9hMjoY" />
                            <h5 className="text-lg font-bold mb-1 dark:text-white">Titans Cricket Club</h5>
                            <p className="text-sm text-slate-500 mb-4">Mumbai • Cricket</p>
                            <div className="flex justify-between items-center">
                                <span className="text-xs bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300 px-2 py-1 rounded-full font-bold">FULL ROSTER</span>
                                <button className="p-2 text-primary hover:bg-primary/10 rounded-full transition-colors">
                                    <span className="material-icons-round">add_circle_outline</span>
                                </button>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all border border-transparent hover:border-primary">
                            <img alt="Ace Tennis" className="w-full h-40 object-cover rounded-2xl mb-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBAlc9OT-7XKvlbUmEZ4-BegZ0HqRqGQ6WrJqCpQsWos-wBTZrFEtRtKRX94GR05nWACeyVF5OaSFPe_DD3gsKC6s0k1EFMGgym1NoAsLfSDn_bqvofoXXuRc12v95y7rXdzUIB10jZjAB4yqEd-BR5hE1CzlT51SRJ3svj7tBU_B7vk8g3_Gbr_TlW4GOVUQo6BS8OP0zHV-yem2IPwCaVWK-D1dRGOo3Fh0t46obteoI8x3Bsae_Ru5zClNIY1w26qlxfLuEgRY" />
                            <h5 className="text-lg font-bold mb-1 dark:text-white">Ace Tennis Academy</h5>
                            <p className="text-sm text-slate-500 mb-4">Sydney • Tennis</p>
                            <div className="flex justify-between items-center">
                                <span className="text-xs bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 px-2 py-1 rounded-full font-bold">RECRUITING</span>
                                <button className="p-2 text-primary hover:bg-primary/10 rounded-full transition-colors">
                                    <span className="material-icons-round">add_circle_outline</span>
                                </button>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all border border-transparent hover:border-primary">
                            <img alt="Elite Ballers" className="w-full h-40 object-cover rounded-2xl mb-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyJwyEqe60ntXpL9HYEtoZqHok5oSLj6QRFQgGWL5CYLRtWd2ReqZwhh2FTEWM2JXm6sBsAAPR0jp3Waaz9-SBxt1Nu-BMHkLC7kNHmQNNFrdC9sp-4D5ikzKvbrB5R--x1XHHjn67zN41jS3S6A-33Or-WNw0yRSA_8iIPSdbRMhnSWTWjYHiL27f8FsFk44gMlEho-hIMv6cs1_37NR-sM4fpREGpxNCliZd_0ZuD9t9lgj6WOfabXzAjUJqYR41P_gIzU-nS9o" />
                            <h5 className="text-lg font-bold mb-1 dark:text-white">Elite Ballers</h5>
                            <p className="text-sm text-slate-500 mb-4">New York • Basketball</p>
                            <div className="flex justify-between items-center">
                                <span className="text-xs bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 px-2 py-1 rounded-full font-bold">RECRUITING</span>
                                <button className="p-2 text-primary hover:bg-primary/10 rounded-full transition-colors">
                                    <span className="material-icons-round">add_circle_outline</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-secondary text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-4 gap-12 mb-12">
                        <div className="col-span-1 md:col-span-1">
                            <img alt="KhelkudAI" className="h-10 mb-6 brightness-0 invert" src="https://multimodal-storage-prod.sandbox.google.com/b/gtech-mms-test/o/2026-02-19%2F20%3A14%3A08%2F4e8ca6b1-4c28-4444-934c-6f8c7b8971f4?alt=media&token=262243d7-4180-4927-b08e-8a0339d2f2d9" />
                            <p className="text-slate-400 text-sm">Empowering athletes and sports managers with intelligent tools to organize, track, and improve their game.</p>
                        </div>
                        <div>
                            <h5 className="font-bold mb-6">Platform</h5>
                            <ul className="space-y-4 text-slate-400 text-sm">
                                <li><a href="#" className="hover:text-primary transition-colors">Find a Venue</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Tournament Management</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">AI Performance Lab</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Pricing Plans</a></li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-bold mb-6">Company</h5>
                            <ul className="space-y-4 text-slate-400 text-sm">
                                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Press Kit</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-bold mb-6">Connect With Us</h5>
                            <div className="flex space-x-4 mb-6">
                                <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                                    <img alt="Twitter" className="w-5 h-5 invert" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUrK8o5IYahlkUnMRSpy3iqJ_XcXXlHh-EKtf7zipTqRGuvHBzmlZAp0TNdMY2jTTlzBS1JlkS36pXaaegaU_A4eMen2Y4AR-Lk9Nzh5YiCdnoy6vZEFFM85wB1yj4jdGGNN_66fXAGQl8eA86ZKtR3eleYKH5BdFqWiFrfaAvnLWhCLWib11Ebckz5ZGctbEMkYUVYhatKfNt2UlbHKkKyQw7_YW5baIVMG5tXjbh9qW9arIo5OU4vuyUDeEW7b_ZZQDKH-8HGfM" />
                                </a>
                                <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                                    <img alt="Instagram" className="w-5 h-5 invert" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDA-tVm65RK_-E_B7J8O2ICAB_d_lC0anlAVGsCP22GGs0qxfBPtl6Jv8FFH845PsH4BCccarWOaMK9C7hYOLXxJOJoFGbZCLH8skz2WN9UaB3wfp9TsOG7e-esS-cU6fdAQIRjirdCQ6cw9dRGXZuNBqeGRZNMLUjFynb-dwIlQmPZVUJXoc_KzkMHBroz4dY-wiaCO5WDTq264gzPM3gCOg4LcSz1dDSfhOyK7rVWJ_webIQ825NROU1alyERTSJnVKoqm1bnpds" />
                                </a>
                                <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                                    <img alt="LinkedIn" className="w-5 h-5 invert" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-c9SwikxoURaD2SwlzPFGGCJp2p6QkJrg6n6DYul6qGlFrotUj47WJyx4GdG32LVq6OvjQ3tgkD7j0_K6-5nUULKVLyC28kXQEtz8O_v-VTSqSUTkGBUwQCTMup_9YoDSAmHd_qBVPvZd6JrpeCr2la3QBo0-5CpoWVqCY1ydlN3UUfHAYZ42keF312WLf3j5JhRHyGG_8wKRY8ID3Ky5zqp9jeYlKJUaePbxQg7GI_MiMejUfHywDu6cnt8ojlch6ujrC8DTbiI" />
                                </a>
                            </div>
                            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                                <p className="text-xs font-bold mb-2 uppercase text-slate-500 tracking-wider">Join Newsletter</p>
                                <div className="flex">
                                    <input type="email" placeholder="Email address" className="bg-transparent border-none focus:ring-0 text-sm w-full" />
                                    <button className="text-primary"><span className="material-icons-round">send</span></button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="pt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-slate-500 text-xs">
                        <p>© 2024 KhelkudAI. All rights reserved.</p>
                        <div className="flex space-x-6 mt-4 md:mt-0">
                            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                            <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
