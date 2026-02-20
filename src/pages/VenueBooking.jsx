/* eslint-disable react/no-unescaped-entities */
import React from 'react';
import { useNavigate } from 'react-router-dom';

const VenueBooking = () => {
    const navigate = useNavigate();

    const toggleDarkMode = () => {
        document.documentElement.classList.toggle('dark');
    };

    return (
        <div className="font-display bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 transition-colors duration-300 min-h-screen">
            <nav className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-3">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigate('/')}>
                        <img alt="KhelkudAI Logo" className="h-10 w-auto" src="https://multimodal-storage-prod.sandbox.google.com/b/gtech-mms-test/o/2026-02-19%2F20%3A14%3A08%2F4e8ca6b1-4c28-4444-934c-6f8c7b8971f4?alt=media&token=262243d7-4180-4927-b08e-8a0339d2f2d9" />
                    </div>
                    <div className="hidden md:flex items-center space-x-8 font-medium">
                        <a href="#" className="text-primary border-b-2 border-primary pb-1">Venues</a>
                        <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors">Tournaments</a>
                        <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors">Coaching</a>
                        <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors">Community</a>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" onClick={toggleDarkMode}>
                            <span className="material-icons-outlined text-slate-600 dark:text-slate-400">dark_mode</span>
                        </button>
                        <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative">
                            <span className="material-icons-outlined text-slate-600 dark:text-slate-400">notifications</span>
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>
                        <button onClick={() => navigate('/dashboard')} className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white font-bold cursor-pointer hover:opacity-90">
                            JD
                        </button>
                    </div>
                </div>
            </nav>

            <section className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-8">
                <div className="max-w-7xl mx-auto px-6">
                    <h1 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Find Your Perfect Play Area</h1>
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <span className="material-icons-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">place</span>
                            <input className="w-full pl-12 pr-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none" placeholder="Location, City or Area" type="text" />
                        </div>
                        <div className="flex-1 relative">
                            <span className="material-icons-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">sports_soccer</span>
                            <select className="w-full pl-12 pr-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none appearance-none">
                                <option>Football Turf</option>
                                <option>Cricket Ground</option>
                                <option>Badminton Court</option>
                                <option>Tennis Court</option>
                                <option>Swimming Pool</option>
                            </select>
                        </div>
                        <div className="flex-1 relative">
                            <span className="material-icons-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">calendar_today</span>
                            <input className="w-full pl-12 pr-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none" type="date" />
                        </div>
                        <button className="bg-primary hover:bg-teal-700 text-white font-semibold py-3 px-8 rounded-lg transition-all flex items-center justify-center space-x-2">
                            <span className="material-icons-outlined">search</span>
                            <span>Search</span>
                        </button>
                    </div>
                </div>
            </section>

            <main className="max-w-7xl mx-auto px-6 py-8 flex gap-8">
                <aside className="hidden lg:block w-72 flex-shrink-0">
                    <div className="sticky top-28 bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-bold">Filters</h2>
                            <button className="text-primary text-sm font-semibold hover:underline">Reset All</button>
                        </div>
                        <div className="mb-8">
                            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400">Price Range (per hr)</h3>
                            <div className="space-y-3">
                                <label className="flex items-center space-x-3 cursor-pointer group">
                                    <input className="w-5 h-5 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary" type="checkbox" />
                                    <span className="text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">Under ₹500</span>
                                </label>
                                <label className="flex items-center space-x-3 cursor-pointer group">
                                    <input defaultChecked className="w-5 h-5 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary" type="checkbox" />
                                    <span className="text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">₹500 - ₹1000</span>
                                </label>
                                <label className="flex items-center space-x-3 cursor-pointer group">
                                    <input className="w-5 h-5 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary" type="checkbox" />
                                    <span className="text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">₹1000 - ₹2000</span>
                                </label>
                                <label className="flex items-center space-x-3 cursor-pointer group">
                                    <input className="w-5 h-5 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary" type="checkbox" />
                                    <span className="text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">Above ₹2000</span>
                                </label>
                            </div>
                        </div>
                        <div className="mb-8">
                            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400">Amenities</h3>
                            <div className="space-y-3">
                                <label className="flex items-center space-x-3 cursor-pointer group">
                                    <input className="w-5 h-5 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary" type="checkbox" />
                                    <span className="text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">Changing Rooms</span>
                                </label>
                                <label className="flex items-center space-x-3 cursor-pointer group">
                                    <input defaultChecked className="w-5 h-5 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary" type="checkbox" />
                                    <span className="text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">Floodlights</span>
                                </label>
                                <label className="flex items-center space-x-3 cursor-pointer group">
                                    <input className="w-5 h-5 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary" type="checkbox" />
                                    <span className="text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">Parking</span>
                                </label>
                                <label className="flex items-center space-x-3 cursor-pointer group">
                                    <input className="w-5 h-5 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary" type="checkbox" />
                                    <span className="text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">First Aid</span>
                                </label>
                                <label className="flex items-center space-x-3 cursor-pointer group">
                                    <input className="w-5 h-5 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary" type="checkbox" />
                                    <span className="text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">Drinking Water</span>
                                </label>
                            </div>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400">Surface Type</h3>
                            <div className="space-y-3">
                                <label className="flex items-center space-x-3 cursor-pointer group">
                                    <input className="w-5 h-5 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary" type="checkbox" />
                                    <span className="text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">Natural Grass</span>
                                </label>
                                <label className="flex items-center space-x-3 cursor-pointer group">
                                    <input defaultChecked className="w-5 h-5 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary" type="checkbox" />
                                    <span className="text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">Artificial Turf</span>
                                </label>
                                <label className="flex items-center space-x-3 cursor-pointer group">
                                    <input className="w-5 h-5 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary" type="checkbox" />
                                    <span className="text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">Hard Court</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </aside>

                <div className="flex-1">
                    <div className="flex items-center justify-between mb-6">
                        <p className="text-slate-600 dark:text-slate-400"><span className="font-bold text-slate-900 dark:text-white">24 venues</span> found in your area</p>
                        <div className="flex items-center space-x-2">
                            <span className="text-sm text-slate-500">Sort by:</span>
                            <select className="bg-transparent border-none focus:ring-0 font-semibold cursor-pointer text-primary">
                                <option>Recommended</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                                <option>Top Rated</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {[
                            { name: "Premium Football Arena", location: "Sector 44, Gurgaon", price: "1,200", rating: "4.8", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBW5-QZIaEmH2spTcy9FO31ocdLBYUz5kkqRg3W77Wo0A_hrjWK6ykrmArRCVkn2g9iqK3PphHev92Rrf8mYa5DOxsmh8Uekk_SrQSllxIyBbGjLAOAVOQx1kWbY1sok97RFq037kIHH0mDGy9ZpJYbIafR_dEfH-Mha13f9kp9iCaJpfdkI9kmGyBHRHa6lNbWPYa-U6TACGVxy8eGluGrMndh_gog6PoYnF6A_IaYBUKcuP-Tvl6YMPe_mMol8MVWS2a8D1xzP0c", featured: true },
                            { name: "Skyline Cricket Hub", location: "Whitefield, Bengaluru", price: "800", rating: "4.5", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuClZM-bgHFqDEcK00X5zx0ff2w0r-te4okC07jo1jfQZJ7CDvPxuzjCho78oNM_jyQQAGFQV1ff-1sRS6h_PzorLnTKO6mosFKCLvuqvMMR2aIYQ6sPdnjXDsWd9AgkeTMTkPx8QY27AUx9l_LAG5WN4RM4Wkb384032RLI7lSwlIuQRnUoxauD0148W_fZRjMLus2ZmbfMfyXbVjSgP2idBLXnjd031FYJ8w9RrfVZWrW_h-Zl6UcrPEfMqrVpUCFlaj5G7NvrODU" },
                            { name: "Champions Badminton Club", location: "Andheri West, Mumbai", price: "450", rating: "4.9", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEaAh6o9GOiaIxa5Jyn5ahloP_hFvDMlVv_6JtqHYKPsJHVGOKK5aMR0Gt0RiLjeorXDaOipiL8Zma0psaqDtGxbRMEoPjAs440b2qESPQn2SWdItPIZG_0LZ8SOL9BQcvvmDVlJhgVBYZ6nkbkLpcs0GZhxnMpYwnqnYm9OHv7Blmsticir36TVBUPHEYYJSR5ZBNY83whZ268VBRKRWv4X90WEOifP9euNZz-WnYd9hLdpYtqfdAv_FMJi-9rQQAYkze1jNno7w" },
                            { name: "The Turf Masters", location: "Salt Lake, Kolkata", price: "1,100", rating: "4.2", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA7b5tyJDbpmGSBbAmRp_WEnRx3AF9x5dtizCrypOj9Onrl-10qIZM-ii5EjT4zbr5mLKgVpssJmGPwhJfTrTHu69gE4ePKEAyn8Wkx5TTmkf9A55UfM9LdSw0yQZLLMLh_VOrGnuDvwIiJC4oU0n30gKsUMwhPr88Ii8lX9E5asO2Z5fFET-Zn-4T9f_zCHm7RhU2hE5QVhnCdz4z8lh6hmjIUNbICAHEKuPKQJVqatUwW37uR7xnby092UIxhLBuN2ZJl89uFXfo" },
                            { name: "Elite Basketball Court", location: "Gachibowli, Hyderabad", price: "950", rating: "4.7", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIwbIMXGK6BBHBSf4X5h2CfjdoTVPfvkR6z3J24LGUOJZ8Jd_N8LwcTFPArlK3OrcFV0FwJkU4pGfcjg9eZBLDt62qK74alljcEMJbLIi1lEaia1h_X1pbEbjwzkV7PWxjXySd9LDzpFEy3SRvmJFmxa1S9f9Nb-ZTJBHo53JcIEHSab47lKTrBQdeKdlgcLtAc1vxuDeIYBhu5wkKWWEultG2JdR84fflz5pn-Xx_oAgPmZChrwSrCBLsl_WdgKIwwEC4Gz3FDTk" },
                            { name: "Olympic Sports Center", location: "Dwarka, Delhi", price: "1,500", rating: "4.4", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAnqISbg3xC086L03GzICr9DMmo74-At49YT_h9t__MswRMzEzWpOJiJwu0T9wRNbkcA0KJxf-AALGG3MOFOHeJfIVXnKUDVY4R550lljFZxu_RM--mTUIITOGcWSDUCbsZZcraTSFXgj4GQ2PX44ZDrzgI8oGrfGxBmE68F5PZtQTlYMcCHBuEA1mTYrOU5Ym2fmj2vgVLwZsrE7tGCP0VIcIxyJakgT9s4knUz_3Yq5sKeakglK9NkHy6f-6qeg_yYLSYFsHU5oc" }
                        ].map((venue, i) => (
                            <div key={i} className="venue-card bg-white dark:bg-slate-900 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all group">
                                <div className="relative h-48 overflow-hidden">
                                    <img alt={venue.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src={venue.img} />
                                    <div className="absolute top-3 right-3 bg-white/90 dark:bg-slate-900/90 px-2 py-1 rounded text-xs font-bold text-primary flex items-center">
                                        <span className="material-icons-outlined text-sm mr-1">star</span> {venue.rating}
                                    </div>
                                    {venue.featured && <div className="absolute bottom-3 left-3 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">Featured</div>}
                                </div>
                                <div className="p-5">
                                    <h3 className="font-bold text-lg mb-1 truncate">{venue.name}</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center mb-4">
                                        <span className="material-icons-outlined text-sm mr-1">place</span> {venue.location}
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <span className="text-xs text-slate-500 dark:text-slate-400 block">Starting from</span>
                                            <span className="text-lg font-bold text-primary">₹{venue.price} <span className="text-xs text-slate-500 font-normal">/ hr</span></span>
                                        </div>
                                        <button className="bg-primary hover:bg-teal-700 text-white px-4 py-2 rounded-lg font-medium transition-all text-sm">Book Now</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 flex items-center justify-center space-x-2">
                        <button className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                            <span className="material-icons-outlined">chevron_left</span>
                        </button>
                        <button className="w-10 h-10 rounded-lg bg-primary text-white font-bold">1</button>
                        <button className="w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">2</button>
                        <button className="w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">3</button>
                        <span className="px-2">...</span>
                        <button className="w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">8</button>
                        <button className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                            <span className="material-icons-outlined">chevron_right</span>
                        </button>
                    </div>
                </div>
            </main>

            <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-20 py-12">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="col-span-1 md:col-span-1">
                        <img alt="KhelkudAI Logo" className="h-12 w-auto mb-6" src="https://multimodal-storage-prod.sandbox.google.com/b/gtech-mms-test/o/2026-02-19%2F20%3A14%3A08%2F4e8ca6b1-4c28-4444-934c-6f8c7b8971f4?alt=media&token=262243d7-4180-4927-b08e-8a0339d2f2d9" />
                        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                            KhelkudAI is your ultimate companion for sports management. Book venues, join tournaments, and connect with fellow enthusiasts effortlessly.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6">Explore</h4>
                        <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
                            <li><a href="#" className="hover:text-primary transition-colors">Find Venues</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Upcoming Tournaments</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Coaching Classes</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Sports Community</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6">Support</h4>
                        <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
                            <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Booking Policy</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6">Contact Us</h4>
                        <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
                            <li className="flex items-center space-x-2">
                                <span className="material-icons-outlined text-primary text-sm">email</span>
                                <span>hello@khelkudai.com</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <span className="material-icons-outlined text-primary text-sm">phone</span>
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex space-x-4 pt-4">
                                <button className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path></svg>
                                </button>
                                <button className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-6 pt-12 mt-12 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500">
                    © 2024 KhelkudAI. All rights reserved. Built for sports lovers.
                </div>
            </footer>
        </div>
    );
};

export default VenueBooking;
