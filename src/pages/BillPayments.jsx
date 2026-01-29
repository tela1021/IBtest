import React from 'react';
import Header from '../components/Header';

const BillPayments = () => {
    const upcomingBills = [
        { provider: 'City Electricity', amount: '$124.50', due: 'In 3 days', icon: 'bolt', status: 'Pending' },
        { provider: 'Meta Fiber Internet', amount: '$79.00', due: 'In 5 days', icon: 'language', status: 'Pending' },
        { provider: 'Skyline Insurance', amount: '$210.00', due: 'In 8 days', icon: 'shield', status: 'Pending' }
    ];

    const history = [
        { provider: 'Water Utility', amount: '$45.00', date: 'Aug 15, 2024', status: 'Paid', icon: 'water_drop' },
        { provider: 'City Taxes', amount: '$1,200.00', date: 'Aug 12, 2024', status: 'Paid', icon: 'account_balance' },
        { provider: 'Mobile Phone', amount: '$60.00', date: 'Aug 10, 2024', status: 'Failed', icon: 'smartphone' }
    ];

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Header title="Bill Payments" subtitle="Manage your recurring expenses and utility bills." />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Upcoming Bills */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {upcomingBills.map((bill, i) => (
                            <div key={i} className="glass-card p-6 rounded-3xl border-white/10 hover:border-primary/50 transition-all group relative overflow-hidden">
                                <div className="absolute -right-10 -top-10 size-32 bg-primary/5 blur-2xl group-hover:bg-primary/20 transition-all"></div>
                                <div className="flex justify-between items-start mb-6">
                                    <div className="size-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                                        <span className="material-symbols-outlined">{bill.icon}</span>
                                    </div>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full">
                                        {bill.due}
                                    </span>
                                </div>
                                <h4 className="text-lg font-bold text-fg-main mb-1">{bill.provider}</h4>
                                <p className="text-3xl font-black text-fg-main mb-6">{bill.amount}</p>
                                <button className="w-full py-3 rounded-2xl bg-primary text-white font-bold text-sm shadow-[0_4px_15px_var(--primary-glow)] hover:scale-[1.02] transition-all">
                                    Pay Now
                                </button>
                            </div>
                        ))}

                        <div className="glass-card p-6 rounded-3xl border-dashed border-fg-dim/20 flex flex-col items-center justify-center text-fg-dim hover:text-fg-main hover:bg-black/5 dark:hover:bg-white/5 transition-all cursor-pointer group">
                            <span className="material-symbols-outlined text-4xl mb-2 group-hover:scale-110 transition-transform">add_circle</span>
                            <p className="font-bold text-sm">Add New Bill</p>
                        </div>
                    </div>

                    <div className="glass-card rounded-[2.5rem] border-white/10 overflow-hidden">
                        <div className="p-8 border-b border-white/5 flex justify-between items-center">
                            <h3 className="text-xl font-bold text-fg-main">Payment History</h3>
                            <button className="text-fg-dim text-xs font-bold hover:text-fg-main">Export CSV</button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-black/5 dark:bg-white/5 text-[10px] text-fg-dim uppercase font-bold tracking-[0.2em]">
                                    <tr>
                                        <th className="px-8 py-4">Provider</th>
                                        <th className="px-8 py-4">Amount</th>
                                        <th className="px-8 py-4">Date</th>
                                        <th className="px-8 py-4">Status</th>
                                        <th className="px-8 py-4 text-right">Receipt</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {history.map((h, i) => (
                                        <tr key={i} className="hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-4">
                                                    <span className="material-symbols-outlined text-fg-dim">{h.icon}</span>
                                                    <span className="font-bold text-sm text-fg-main">{h.provider}</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className="font-bold text-sm text-fg-main">{h.amount}</span>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className="text-xs text-fg-dim font-medium">{h.date}</span>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${h.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
                                                    }`}>
                                                    {h.status}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <button className="text-fg-dim hover:text-primary transition-colors">
                                                    <span className="material-symbols-outlined">download</span>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-8">
                    <div className="glass-card rounded-[2.5rem] p-8 border-white/10">
                        <h3 className="text-xl font-bold text-fg-main mb-8">Featured Providers</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { name: 'Electricity', icon: 'bolt' },
                                { name: 'Water', icon: 'water_drop' },
                                { name: 'Internet', icon: 'language' },
                                { name: 'Phone', icon: 'smartphone' },
                                { name: 'Insurance', icon: 'shield' },
                                { name: 'Taxes', icon: 'account_balance' }
                            ].map((p, i) => (
                                <button key={i} className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-white/5 hover:border-primary/50 transition-all flex flex-col items-center gap-2 group">
                                    <span className="material-symbols-outlined text-fg-dim group-hover:text-primary transition-colors">{p.icon}</span>
                                    <span className="text-[10px] font-bold text-fg-dim uppercase tracking-widest group-hover:text-fg-main transition-colors">{p.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card rounded-[2.5rem] p-8 bg-emerald-500/10 border-emerald-500/20">
                        <div className="flex items-start gap-4 text-emerald-500 mb-4">
                            <span className="material-symbols-outlined">auto_awesome</span>
                            <p className="font-bold text-sm text-fg-main">Autopay Enabled</p>
                        </div>
                        <p className="text-xs text-fg-dim leading-relaxed mb-6">
                            You saved $12.50 last month by using automated bill payments. Points have been added to your rewards!
                        </p>
                        <button className="w-full py-3 rounded-xl bg-emerald-500 text-white text-xs font-bold hover:bg-emerald-600 transition-all">
                            Manage Autopay
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BillPayments;
