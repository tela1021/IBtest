import React from 'react';
import Header from '../components/Header';

const Transfers = () => {
    const recentPayees = [
        { name: 'Sarah Wilson', lastSent: '$1,200.00', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150', bank: 'HSBC' },
        { name: 'Marcus Chen', lastSent: '$420.00', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150', bank: 'Revolut' },
        { name: 'Elena Brooks', lastSent: '$85.50', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150', bank: 'Monzo' },
        { name: 'David Smith', lastSent: '$3,000.00', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150', bank: 'Barclays' }
    ];

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Header title="Transfers & Payments" subtitle="Move money between your accounts or send to someone else." />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-fg-main">
                {/* Main Transfer Form Area */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Source & Destination Bento Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Source Account Card */}
                        <div className="glass-card p-8 rounded-[2.5rem] border-white/10 relative overflow-hidden group">
                            <div className="absolute -right-10 -top-10 size-40 bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-all"></div>
                            <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-fg-dim mb-6 block">From Account</label>

                            <div className="flex items-center gap-4 mb-6">
                                <div className="size-14 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
                                    <span className="material-symbols-outlined text-2xl">account_balance_wallet</span>
                                </div>
                                <div>
                                    <p className="font-bold text-lg">Main Checking</p>
                                    <p className="text-sm text-fg-dim">**** 4492</p>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-white/5 flex justify-between items-end">
                                <div>
                                    <p className="text-[10px] uppercase font-bold tracking-widest text-fg-dim mb-1">Available</p>
                                    <p className="text-2xl font-bold">$24,560.00</p>
                                </div>
                                <button className="size-10 rounded-xl bg-black/5 dark:bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all">
                                    <span className="material-symbols-outlined text-sm">expand_more</span>
                                </button>
                            </div>
                        </div>

                        {/* Quick Recipient Select */}
                        <div className="glass-card p-8 rounded-[2.5rem] border-white/10 bg-gradient-to-br from-purple-500/5 to-transparent">
                            <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-fg-dim mb-6 block">To Recipient</label>

                            <div className="flex items-center gap-4 mb-6">
                                <div className="size-14 rounded-2xl bg-purple-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/20">
                                    <span className="material-symbols-outlined text-2xl">person_add</span>
                                </div>
                                <div>
                                    <p className="font-bold text-lg">New Recipient</p>
                                    <p className="text-sm text-fg-dim">Internal or External IBAN</p>
                                </div>
                            </div>

                            <button className="w-full py-3 rounded-xl bg-black/5 dark:bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest hover:bg-purple-500/20 hover:text-purple-500 transition-all flex items-center justify-center gap-2">
                                <span className="material-symbols-outlined text-sm">contacts</span>
                                Select from Contacts
                            </button>
                        </div>
                    </div>

                    {/* Detailed Transfer Form */}
                    <div className="glass-card rounded-[2.5rem] p-8 md:p-12 border-white/10 relative overflow-hidden">
                        <div className="absolute -left-20 -top-20 size-64 bg-primary/10 blur-[100px]"></div>

                        <div className="relative z-10 space-y-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-fg-dim block">Beneficiary Details</label>
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        className="w-full bg-black/5 dark:bg-white/5 border border-white/10 rounded-2xl p-5 text-sm focus:outline-none focus:border-primary/50 transition-all placeholder:text-fg-dim/40"
                                    />
                                    <input
                                        type="text"
                                        placeholder="IBAN / Account Number"
                                        className="w-full bg-black/5 dark:bg-white/5 border border-white/10 rounded-2xl p-5 text-sm focus:outline-none focus:border-primary/50 transition-all placeholder:text-fg-dim/40"
                                    />
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-fg-dim block">Payment Reference</label>
                                    <textarea
                                        placeholder="e.g., Monthly Rent Payment"
                                        rows="4"
                                        className="w-full bg-black/5 dark:bg-white/5 border border-white/10 rounded-2xl p-5 text-sm focus:outline-none focus:border-primary/50 transition-all placeholder:text-fg-dim/40 resize-none"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col md:flex-row items-end gap-8">
                                <div className="flex-1 w-full">
                                    <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-fg-dim mb-4 block">Amount to Send</label>
                                    <div className="relative group">
                                        <input
                                            type="number"
                                            placeholder="0.00"
                                            className="w-full bg-black/5 dark:bg-white/5 border border-white/10 rounded-3xl p-8 text-5xl font-bold focus:outline-none focus:border-primary transition-all placeholder:text-fg-dim/10 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                        />
                                        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-3 bg-black/10 dark:bg-white/10 px-5 py-3 rounded-2xl border border-white/5">
                                            <span className="font-bold text-lg">USD</span>
                                            <span className="material-symbols-outlined text-sm text-fg-dim">expand_more</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 bg-black/5 dark:bg-white/5 border border-white/10 p-5 rounded-3xl h-[100px] cursor-pointer hover:bg-black/10 dark:hover:bg-white/10 transition-all">
                                    <div className="text-right">
                                        <p className="text-[10px] font-bold text-fg-dim uppercase tracking-widest mb-1">Instant X-Press</p>
                                        <p className="text-sm font-bold text-emerald-500">Free</p>
                                    </div>
                                    <div className="w-14 h-7 bg-emerald-500 rounded-full relative shadow-lg shadow-emerald-500/20">
                                        <div className="size-5 bg-white rounded-full absolute right-1 top-1"></div>
                                    </div>
                                </div>
                            </div>

                            <button className="w-full py-8 rounded-3xl bg-primary text-white font-bold text-xl shadow-[0_10px_30px_var(--primary-glow)] hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-4">
                                <span className="material-symbols-outlined">send</span>
                                Review & Confirm Transfer
                            </button>
                        </div>
                    </div>
                </div>

                {/* Sidebar / Secondary Bento Section */}
                <div className="space-y-8">
                    {/* Recent Payees */}
                    <div className="glass-card rounded-[2.5rem] p-8 border-white/10">
                        <div className="flex justify-between items-center mb-10">
                            <h3 className="text-xl font-bold">Recent Payees</h3>
                            <button className="text-primary text-xs font-bold hover:underline">View All</button>
                        </div>
                        <div className="space-y-3">
                            {recentPayees.map((payee, i) => (
                                <button key={i} className="flex items-center justify-between p-4 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 transition-all w-full group border border-transparent hover:border-white/5">
                                    <div className="flex items-center gap-4 min-w-0">
                                        <div className="relative">
                                            <img src={payee.avatar} alt={payee.name} className="size-12 rounded-2xl object-cover border-2 border-primary/20" />
                                            <div className="absolute -bottom-1 -right-1 size-5 bg-white dark:bg-neutral-900 rounded-lg flex items-center justify-center border border-white/10">
                                                <p className="text-[8px] font-black text-primary">{payee.bank[0]}</p>
                                            </div>
                                        </div>
                                        <div className="text-left">
                                            <p className="font-bold text-sm text-fg-main truncate">{payee.name}</p>
                                            <p className="text-[10px] text-fg-dim uppercase font-bold tracking-widest">{payee.bank}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-xs">{payee.lastSent}</p>
                                        <p className="text-[8px] text-fg-dim uppercase font-bold tracking-widest">Sent 2d ago</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                        <button className="w-full mt-8 py-4 border border-dashed border-fg-dim/20 rounded-2xl text-fg-dim hover:text-fg-main hover:bg-white/5 transition-all text-sm font-bold flex items-center justify-center gap-2">
                            <span className="material-symbols-outlined text-lg">add_circle</span>
                            Add New Payee
                        </button>
                    </div>

                    {/* Security & Limits */}
                    <div className="glass-card rounded-[2.5rem] p-8 bg-black/5 dark:bg-white/5 border-white/10">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="size-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                                <span className="material-symbols-outlined">verified_user</span>
                            </div>
                            <h3 className="text-lg font-bold">Transfer Limits</h3>
                        </div>

                        <div className="space-y-6 mb-8">
                            <div>
                                <div className="flex justify-between text-xs mb-2">
                                    <span className="text-fg-dim font-bold uppercase tracking-widest">Daily Limit</span>
                                    <span className="font-bold">$10,000 / $50,000</span>
                                </div>
                                <div className="h-2 w-full bg-black/5 dark:bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-amber-500 w-[20%] rounded-full"></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs mb-2">
                                    <span className="text-fg-dim font-bold uppercase tracking-widest">Monthly Limit</span>
                                    <span className="font-bold">$25,000 / $250,000</span>
                                </div>
                                <div className="h-2 w-full bg-black/5 dark:bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary w-[10%] rounded-full"></div>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 rounded-3xl bg-primary/10 border border-primary/20 relative overflow-hidden group">
                            <div className="absolute -right-4 -bottom-4 size-24 bg-primary/20 blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                            <p className="text-xs font-bold text-primary mb-2 uppercase tracking-widest flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm">info</span>
                                Pro Tip
                            </p>
                            <p className="text-xs text-fg-main/80 leading-relaxed font-medium">
                                Schedule recurring transfers to save 2 minutes on every payment. [Go to Autopay](file:///Users/oleg/Projects/IB/src/pages/BillPayments.jsx).
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Transfers;
