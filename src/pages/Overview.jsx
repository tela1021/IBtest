import React from 'react';
import Header from '../components/Header';

const Overview = () => {
    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Header />

            {/* Bento Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {/* Total Balance Card */}
                <div className="glass-card p-8 rounded-[2.5rem] relative overflow-hidden group col-span-1 md:col-span-2 xl:col-span-1 border-white/10 hover:border-primary/50 transition-all duration-500">
                    <div className="absolute -right-20 -top-20 size-64 bg-primary/20 blur-[100px] group-hover:bg-primary/30 transition-all duration-700"></div>

                    <div className="relative z-10 text-fg-main">
                        <div className="flex justify-between items-start mb-8">
                            <p className="text-fg-dim font-bold uppercase tracking-widest text-[10px]">Total Balance</p>
                            <span className="material-symbols-outlined text-primary">visibility</span>
                        </div>
                        <h2 className="text-5xl font-bold mb-8 tracking-tighter">$45,200.50</h2>

                        <div className="space-y-4">
                            {[
                                { label: 'Checking Account', amount: '$40,000.00', color: 'bg-primary' },
                                { label: 'Savings Account', amount: '$5,200.50', color: 'bg-purple-500' },
                                { label: 'Credit Card', amount: '-$1,200.00', color: 'bg-rose-500' }
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-3">
                                        <div className={`size-2 rounded-full ${item.color}`}></div>
                                        <span className="text-fg-dim">{item.label}</span>
                                    </div>
                                    <span className="font-bold">{item.amount}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Spending Chart Card */}
                <div className="glass-card p-8 rounded-[2.5rem] border-white/10 md:col-span-2 xl:col-span-2">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-bold text-fg-main">Spending this Month</h3>
                        <div className="flex gap-2">
                            {['Weekly', 'Monthly', 'Yearly'].map((t) => (
                                <button key={t} className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${t === 'Monthly' ? 'bg-primary text-white' : 'text-fg-dim hover:text-fg-main'}`}>
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center text-fg-main">
                        <div className="relative size-56 mx-auto">
                            <svg className="size-full animate-float" viewBox="0 0 100 100">
                                <circle cx="50" cy="50" r="40" fill="transparent" stroke="currentColor" strokeOpacity="0.05" strokeWidth="12" />
                                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#2b8cee" strokeWidth="12" strokeDasharray="251.2" strokeDashoffset="100.48" />
                                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#a855f7" strokeWidth="12" strokeDasharray="251.2" strokeDashoffset="200.96" />
                                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#10b981" strokeWidth="12" strokeDasharray="251.2" strokeDashoffset="230.12" />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <p className="text-3xl font-bold">$12.4k</p>
                                <p className="text-[10px] text-fg-dim uppercase font-bold tracking-widest">Total Spent</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { label: 'Groceries', value: '$3,400', color: 'bg-primary' },
                                { label: 'Entertainment', value: '$1,200', color: 'bg-purple-500' },
                                { label: 'Transport', value: '$850', color: 'bg-emerald-500' },
                                { label: 'Others', value: '$7,000', color: 'bg-orange-500' }
                            ].map((cat, i) => (
                                <div key={i} className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-white/5">
                                    <div className="flex items-center gap-2 mb-1">
                                        <div className={`size-1.5 rounded-full ${cat.color}`}></div>
                                        <span className="text-[10px] text-fg-dim uppercase font-bold tracking-widest">{cat.label}</span>
                                    </div>
                                    <p className="text-lg font-bold">{cat.value}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Savings Goals Card */}
                <div className="glass-card p-8 rounded-[2.5rem] border-white/10 xl:row-span-2">
                    <div className="flex justify-between items-center mb-10 text-fg-main">
                        <h3 className="text-xl font-bold">Savings Goals</h3>
                        <button className="size-8 bg-black/5 dark:bg-white/5 rounded-lg flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all">
                            <span className="material-symbols-outlined text-sm">add</span>
                        </button>
                    </div>

                    <div className="space-y-8">
                        {[
                            { label: 'Europe Trip', target: '$15,000', progress: 75, color: 'text-primary' },
                            { label: 'New Car', target: '$45,000', progress: 40, color: 'text-purple-500' },
                            { label: 'Dream Home', target: '$250,000', progress: 12, color: 'text-emerald-500' }
                        ].map((goal, i) => (
                            <div key={i} className="space-y-4">
                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="font-bold mb-1 text-fg-main">{goal.label}</p>
                                        <p className="text-xs text-fg-dim">Target: {goal.target}</p>
                                    </div>
                                    <p className="text-2xl font-black italic opacity-20 text-fg-main">{goal.progress}%</p>
                                </div>
                                <div className="h-3 w-full bg-black/5 dark:bg-white/5 rounded-full overflow-hidden p-[2px]">
                                    <div
                                        className={`h-full rounded-full bg-gradient-to-r from-primary to-purple-500 shadow-[0_0_10px_var(--primary-glow)]`}
                                        style={{ width: `${goal.progress}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 p-6 rounded-3xl bg-primary/10 border border-primary/20 relative overflow-hidden group">
                        <div className="absolute -right-4 -bottom-4 size-24 bg-primary/20 blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                        <p className="text-xs font-bold text-primary mb-2 uppercase tracking-widest">Savings Tip</p>
                        <p className="text-sm text-fg-main/80 leading-relaxed font-medium">Use automated rounding on every purchase to reach your goals 15% faster.</p>
                    </div>
                </div>

                {/* Transaction History Card */}
                <div className="glass-card p-8 rounded-[2.5rem] border-white/10 md:col-span-2 xl:col-span-2 text-fg-main">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-bold">Transaction History</h3>
                        <button className="text-primary text-xs font-bold hover:underline">View All</button>
                    </div>

                    <div className="space-y-2">
                        {[
                            { icon: 'shopping_bag', title: 'New Car Deposit', date: 'Aug 24, 2024', type: 'Investment', amount: '-$15,200.50', negative: true },
                            { icon: 'shopping_basket', title: 'Amazon Market', date: 'Aug 23, 2024', type: 'Shopping', amount: '-$3,100.50', negative: true },
                            { icon: 'add_card', title: 'Salary Deposit', date: 'Aug 20, 2024', type: 'Income', amount: '+$8,500.00', negative: false },
                            { icon: 'subscriptions', title: 'Netflix Premium', date: 'Aug 18, 2024', type: 'Entertainment', amount: '-$19.99', negative: true }
                        ].map((tx, i) => (
                            <div key={i} className="flex items-center justify-between p-4 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 transition-all cursor-pointer group border border-transparent hover:border-white/5">
                                <div className="flex items-center gap-4">
                                    <div className={`size-12 rounded-xl bg-black/5 dark:bg-white/5 flex items-center justify-center text-fg-dim group-hover:scale-110 transition-transform`}>
                                        <span className="material-symbols-outlined">{tx.icon}</span>
                                    </div>
                                    <div>
                                        <p className="font-bold text-sm tracking-tight">{tx.title}</p>
                                        <p className="text-[10px] text-fg-dim uppercase font-black tracking-widest">{tx.date} • {tx.type}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className={`font-bold text-base ${tx.negative ? 'text-fg-main' : 'text-emerald-500'}`}>{tx.amount}</p>
                                    <p className="text-[10px] text-fg-dim uppercase font-black tracking-widest">Completed</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Overview;
