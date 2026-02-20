/* eslint-disable react/no-unescaped-entities */
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex font-display transition-colors duration-300">
            {/* Sidebar */}
            <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col fixed h-full z-30 transition-colors duration-300">
                <div className="p-6 flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
                    <img alt="KhelkudAI Logo" className="h-10 w-10 object-contain" src="https://multimodal-storage-prod.sandbox.google.com/b/gtech-mms-test/o/2026-02-19%2F20%3A14%3A08%2F4e8ca6b1-4c28-4444-934c-6f8c7b8971f4?alt=media&token=262243d7-4180-4927-b08e-8a0339d2f2d9" />
                    <span className="text-xl font-bold tracking-tight text-primary">KHELKUD<span className="text-slate-800 dark:text-white">AI</span></span>
                </div>
                <nav className="flex-1 px-4 py-4 space-y-1">
                    <a href="#" className="sidebar-item-active flex items-center gap-3 px-4 py-3 rounded-xl transition-all">
                        <span className="material-icons-round text-[20px]">dashboard</span>
                        <span className="font-medium">Dashboard</span>
                    </a>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                        <span className="material-icons-round text-[20px]">event</span>
                        <span className="font-medium">Events</span>
                    </a>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                        <span className="material-icons-round text-[20px]">groups</span>
                        <span className="font-medium">Teams</span>
                    </a>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                        <span className="material-icons-round text-[20px]">confirmation_number</span>
                        <span className="font-medium">Registrations</span>
                    </a>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                        <span className="material-icons-round text-[20px]">leaderboard</span>
                        <span className="font-medium">Analytics</span>
                    </a>
                    <div className="pt-4 pb-2 px-4 uppercase text-[10px] font-bold tracking-widest text-slate-400">Settings</div>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                        <span className="material-icons-round text-[20px]">settings</span>
                        <span className="font-medium">Configuration</span>
                    </a>
                </nav>
                <div className="p-4 border-t border-slate-200 dark:border-slate-800">
                    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
                        <div className="flex items-center gap-3">
                            <img alt="Profile" className="w-10 h-10 rounded-full border-2 border-primary" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrCfaB3Qn3DgQK6P3Z51x0W10xqRPgA6kNE7HpJYJtEQXiEbOxydkR4Ovut0sSsuuEJeoce2dX80C_gTAR_uhyTZGuY2GrXIEbV1wjE5zSBTghNcBe5ueg5KHYAaXQmEEI39JvmjzKNuOT1Ar1nqR6E3Htxe-7UsUrzRE-C76jKvcz5O9cx8zTgnJuJzxo1xP5NaRHDNMi0LAKD2C00FrMt-2tbM_a4R4A2lPXYt2_ipV0gIi3ut6W2wIm2DKF2aanDZGBvNyXvLU" />
                            <div className="overflow-hidden">
                                <p className="text-sm font-semibold truncate">Animesh Sharma</p>
                                <p className="text-xs text-slate-500 truncate">Event Admin</p>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="ml-64 flex-1 flex flex-col min-h-screen">
                <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-20 px-8 flex items-center justify-between transition-colors duration-300">
                    <div className="flex items-center gap-4 flex-1 max-w-xl">
                        <div className="relative w-full">
                            <span className="material-icons-round absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                            <input className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-full pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none transition-colors" placeholder="Search matches, teams or venues..." type="text" />
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors" onClick={() => document.documentElement.classList.toggle('dark')}>
                            <span className="material-icons-round dark:hidden">dark_mode</span>
                            <span className="material-icons-round hidden dark:block">light_mode</span>
                        </button>
                        <button className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors">
                            <span className="material-icons-round">notifications</span>
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
                        </button>
                        <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2"></div>
                        <button className="bg-primary text-white px-5 py-2 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-opacity-90 transition-all shadow-lg shadow-primary/20">
                            <span className="material-icons-round text-[18px]">add</span>
                            Create New Event
                        </button>
                    </div>
                </header>

                <div className="p-8 space-y-8">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: "Active Events", value: "24", icon: "sports_soccer", color: "blue", change: "+12%" },
                            { title: "Total Registered Teams", value: "158", icon: "groups", color: "purple", change: "+24%" },
                            { title: "Monthly Revenue", value: "₹48,250", icon: "payments", color: "amber", change: "-2%", negative: true },
                            { title: "New Players", value: "1,204", icon: "person_add", color: "primary", change: "+42%", customIconColor: true }
                        ].map((stat, i) => (
                            <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-300">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`p-2 rounded-lg ${stat.customIconColor ? 'bg-primary/10 text-primary' : `bg-${stat.color}-50 dark:bg-${stat.color}-900/20 text-${stat.color}-600`}`}>
                                        <span className="material-icons-round">{stat.icon}</span>
                                    </div>
                                    <span className={`text-xs font-bold px-2 py-1 rounded-md ${stat.negative ? 'text-red-500 bg-red-50 dark:bg-red-900/20' : 'text-green-500 bg-green-50 dark:bg-green-900/20'}`}>{stat.change}</span>
                                </div>
                                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{stat.title}</p>
                                <h3 className="text-2xl font-bold mt-1 text-slate-900 dark:text-white">{stat.value}</h3>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-8">
                            {/* Calendar */}
                            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm transition-colors duration-300">
                                <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                                    <h2 className="text-lg font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                                        <span className="material-icons-round text-primary">calendar_today</span>
                                        Event Calendar
                                    </h2>
                                    <div className="flex gap-2">
                                        <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400"><span className="material-icons-round">chevron_left</span></button>
                                        <span className="text-sm font-semibold flex items-center px-2 text-slate-900 dark:text-white">October 2024</span>
                                        <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400"><span className="material-icons-round">chevron_right</span></button>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="grid grid-cols-7 gap-px bg-slate-200 dark:bg-slate-800 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800">
                                        {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(day => (
                                            <div key={day} className="bg-slate-50 dark:bg-slate-900 p-3 text-center text-xs font-bold text-slate-500 transition-colors duration-300">{day}</div>
                                        ))}
                                        {[26, 27, 28, 29, 30].map(d => (
                                            <div key={`prev-${d}`} className="bg-white dark:bg-slate-900 min-h-[100px] p-3 text-sm text-slate-400 transition-colors duration-300">{d}</div>
                                        ))}
                                        {Array.from({ length: 16 }, (_, i) => i + 1).map(d => (
                                            <div key={d} className={`bg-white dark:bg-slate-900 min-h-[100px] p-3 text-sm relative group transition-colors duration-300 ${d === 10 ? 'bg-primary/5' : ''}`}>
                                                <span className="z-10 relative text-slate-900 dark:text-white font-medium">{d}</span>
                                                {d === 5 && (
                                                    <div className="absolute inset-x-1 top-8 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 p-1 rounded text-[10px] font-bold truncate">Inter-City Football</div>
                                                )}
                                                {d === 12 && (
                                                    <div className="space-y-1 mt-1">
                                                        <div className="bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 p-1 rounded text-[10px] font-bold truncate">Badminton Masters</div>
                                                        <div className="bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 p-1 rounded text-[10px] font-bold truncate">Cricket Cup QF</div>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Recent Teams Table */}
                            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors duration-300">
                                <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recently Registered Teams</h2>
                                    <button className="text-primary text-sm font-semibold hover:underline">View All Teams</button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                                            <tr>
                                                <th className="px-6 py-4">Team</th>
                                                <th className="px-6 py-4">Event</th>
                                                <th className="px-6 py-4">Players</th>
                                                <th className="px-6 py-4">Status</th>
                                                <th className="px-6 py-4">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                            {[
                                                { name: "Bengaluru Royals", initials: "BR", color: "red", event: "Karnataka State Cup", players: "15/18", status: "PAID", statusColor: "green" },
                                                { name: "Storm Strikers", initials: "SS", color: "blue", event: "U-19 Regional Cup", players: "11/11", status: "PENDING", statusColor: "amber" },
                                                { name: "Mumbai Aces", initials: "MA", color: "indigo", event: "Summer Open", players: "1/1", status: "PAID", statusColor: "green" }
                                            ].map((team, i) => (
                                                <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className={`w-10 h-10 rounded-lg bg-${team.color}-100 flex items-center justify-center font-bold text-${team.color}-600`}>{team.initials}</div>
                                                            <div>
                                                                <div className="font-semibold text-sm text-slate-900 dark:text-white">{team.name}</div>
                                                                <div className="text-xs text-slate-500">Cricket • Pro League</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{team.event}</td>
                                                    <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">{team.players}</td>
                                                    <td className="px-6 py-4">
                                                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold bg-${team.statusColor}-100 text-${team.statusColor}-700 dark:bg-${team.statusColor}-900/30 dark:text-${team.statusColor}-400`}>{team.status}</span>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors">
                                                            <span className="material-icons-round text-slate-400">more_horiz</span>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-8">
                            {/* Quick Actions */}
                            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm transition-colors duration-300">
                                <h2 className="text-lg font-bold mb-6 text-slate-900 dark:text-white">Quick Actions</h2>
                                <div className="grid grid-cols-2 gap-4">
                                    {[
                                        { icon: "person_add_alt", label: "Add Team\nManually" },
                                        { icon: "campaign", label: "Broadcast\nNotice" },
                                        { icon: "file_download", label: "Export\nReports" },
                                        { icon: "account_balance_wallet", label: "Payout\nSettings" }
                                    ].map((action, i) => (
                                        <button key={i} className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-primary/50 hover:bg-primary/5 transition-all group bg-white dark:bg-slate-800">
                                            <span className="material-icons-round text-primary mb-2 group-hover:scale-110 transition-transform">{action.icon}</span>
                                            <span className="text-xs font-bold text-slate-600 dark:text-slate-400 text-center leading-tight whitespace-pre-line">{action.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Upcomming Matches */}
                            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm transition-colors duration-300">
                                <div className="p-6 border-b border-slate-200 dark:border-slate-800">
                                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">Upcoming Matches</h2>
                                </div>
                                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {[
                                        { day: 12, title: "Delhi Dynamos vs Punjab Kings", loc: "Major Dhyan Chand Stadium • 04:30 PM" },
                                        { day: 14, title: "Titans vs Gladiators", loc: "Turf Park HSR • 07:00 PM" },
                                        { day: 15, title: "Grand Masters Semi-Final", loc: "Koramangala Club • 10:00 AM" }
                                    ].map((match, i) => (
                                        <div key={i} className="p-4 flex items-center gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                                            <div className="text-center min-w-[50px]">
                                                <div className="text-xs font-bold text-slate-400 uppercase">Oct</div>
                                                <div className="text-xl font-black text-primary leading-none">{match.day}</div>
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-bold truncate text-slate-900 dark:text-white">{match.title}</p>
                                                <p className="text-xs text-slate-500">{match.loc}</p>
                                            </div>
                                            <span className="material-icons-round text-slate-300">chevron_right</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 text-center">
                                    <button className="text-sm font-bold text-slate-500 hover:text-primary transition-colors">Show All Fixtures</button>
                                </div>
                            </div>

                            {/* Promo */}
                            <div className="bg-gradient-to-br from-primary to-teal-800 rounded-2xl p-6 text-white relative overflow-hidden group">
                                <div className="relative z-10">
                                    <h3 className="font-bold text-lg leading-tight mb-2">Automate Your<br />Tournaments</h3>
                                    <p className="text-teal-100 text-xs mb-4 opacity-90">Unlock advanced bracket generation and live-scoring features with Pro.</p>
                                    <button className="bg-white text-primary px-4 py-2 rounded-lg text-xs font-black shadow-lg hover:bg-teal-50 transition-colors">UPGRADE NOW</button>
                                </div>
                                <span className="material-icons-round absolute -bottom-4 -right-4 text-white/10 text-[120px] group-hover:scale-110 transition-transform duration-500">emoji_events</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
