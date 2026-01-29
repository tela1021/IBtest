import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
    const navItems = [
        { icon: 'dashboard', label: 'Dashboard', path: '/' },
        { icon: 'account_balance_wallet', label: 'Accounts', path: '/accounts' },
        { icon: 'swap_horiz', label: 'Transfers', path: '/transfers' },
        { icon: 'trending_up', label: 'Investments', path: '/investments' },
        { icon: 'receipt_long', label: 'Bill Payments', path: '/payments' },
        { icon: 'settings', label: 'Settings', path: '/settings' }
    ];

    return (
        <aside className="hidden lg:flex w-72 flex-col glass-card border-r border-white/10 m-4 rounded-3xl overflow-hidden shrink-0">
            <div className="p-8">
                <div className="flex items-center gap-3 mb-10">
                    <div className="size-10 bg-primary rounded-xl flex items-center justify-center neo-shadow animate-pulse">
                        <span className="material-symbols-outlined text-white">grid_view</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight text-fg-main">Elcoin IB</span>
                </div>

                <nav className="space-y-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.label}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-4 px-4 py-3 rounded-xl transition-all group ${isActive
                                    ? 'bg-primary text-white neo-shadow'
                                    : 'text-fg-dim hover:bg-black/5 dark:hover:bg-white/5 hover:text-fg-main'
                                }`
                            }
                        >
                            <span className="material-symbols-outlined">{item.icon}</span>
                            <span className="font-medium">{item.label}</span>
                        </NavLink>
                    ))}
                </nav>
            </div>

            <div className="mt-auto p-6">
                <div className="glass-card p-4 rounded-2xl border-white/5 bg-gradient-to-br from-primary/10 to-transparent">
                    <p className="text-xs text-primary mb-2 uppercase font-bold tracking-widest">Upgrade to Pro</p>
                    <p className="text-sm text-fg-dim mb-4 font-medium">Get exclusive cashback and lower interest rates.</p>
                    <button className="w-full py-2 bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary/90 transition-all">
                        Upgrade Now
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
