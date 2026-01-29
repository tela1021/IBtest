import React from 'react';
import Header from '../components/Header';

const Investments = () => {
    const holdings = [
        { name: 'Apple Inc.', symbol: 'AAPL', amount: '24.50 Shares', value: '$4,814.25', price: '$196.50', change: '+2.4%', positive: true, icon: 'apple' },
        { name: 'Bitcoin', symbol: 'BTC', amount: '0.98 BTC', value: '$64,230.00', price: '$65,540.80', change: '+5.8%', positive: true, icon: 'currency_bitcoin' },
        { name: 'Gold Spot', symbol: 'GOLD', amount: '12.00 Oz', value: '$28,086.00', price: '$2,340.50', change: '-0.3%', positive: false, icon: 'hotel_class' }
    ];

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Header title="Investment Portfolio" subtitle="Track your assets and market performance." />

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {/* Total Portfolio Value */}
                <div className="glass-card p-8 rounded-[2.5rem] relative overflow-hidden group col-span-1 md:col-span-2 xl:col-span-1 border-white/10 hover:border-primary/50 transition-all duration-500">
                    <div className="absolute -right-20 -top-20 size-64 bg-primary/20 blur-[100px]"></div>
                    <div className="relative z-10 text-fg-main">
                        <p className="text-fg-dim font-bold uppercase tracking-widest text-[10px] mb-4">Total Portfolio Value</p>
                        <h2 className="text-5xl font-bold mb-4 tracking-tighter">$128,450.00</h2>
                        <div className="flex items-center gap-2 text-emerald-500 font-bold">
                            <span className="material-symbols-outlined text-sm">trending_up</span>
                            <span>+$5,240.50 (4.2%)</span>
                            <span className="text-[10px] text-fg-dim uppercase ml-2 tracking-widest">Today</span>
                        </div>
                    </div>
                </div>

                {/* Asset Allocation */}
                <div className="glass-card p-8 rounded-[2.5rem] border-white/10 md:col-span-2 xl:col-span-2">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-bold text-fg-main">Asset Allocation</h3>
                        <div className="flex gap-2">
                            {['Portfolio', 'Market'].map((t) => (
                                <button key={t} className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${t === 'Portfolio' ? 'bg-primary text-white' : 'text-fg-dim hover:text-fg-main'}`}>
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
                                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#facc15" strokeWidth="12" strokeDasharray="251.2" strokeDashoffset="230.12" />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <p className="text-xs text-fg-dim uppercase font-bold tracking-widest mb-1">Diversification</p>
                                <p className="text-xl font-bold">High</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { label: 'Stocks', value: '45%', color: 'bg-primary' },
                                { label: 'Crypto', value: '35%', color: 'bg-purple-500' },
                                { label: 'Commodities', value: '15%', color: 'bg-yellow-500' },
                                { label: 'Cash', value: '5%', color: 'bg-fg-dim' }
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

                {/* Top Performers */}
                <div className="glass-card p-8 rounded-[2.5rem] border-white/10 xl:row-span-2">
                    <h3 className="text-xl font-bold text-fg-main mb-8">Top Performers</h3>
                    <div className="space-y-6">
                        {[
                            { name: 'Nvidia', symbol: 'NVDA', gain: '+12.5%', color: 'text-emerald-500' },
                            { name: 'Ethereum', symbol: 'ETH', gain: '+8.2%', color: 'text-emerald-500' },
                            { name: 'Tesla', symbol: 'TSLA', gain: '+5.4%', color: 'text-emerald-500' },
                            { name: 'Microsoft', symbol: 'MSFT', gain: '+2.1%', color: 'text-emerald-500' }
                        ].map((asset, i) => (
                            <div key={i} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="size-10 rounded-xl bg-black/5 dark:bg-white/5 flex items-center justify-center font-bold text-xs">
                                        {asset.symbol[0]}
                                    </div>
                                    <div>
                                        <p className="font-bold text-sm text-fg-main">{asset.name}</p>
                                        <p className="text-[10px] text-fg-dim uppercase tracking-widest">{asset.symbol}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className={`font-bold ${asset.color}`}>{asset.gain}</p>
                                    <div className="w-16 h-1 bg-black/5 dark:bg-white/5 rounded-full mt-1 overflow-hidden">
                                        <div className="h-full bg-emerald-500 w-full animate-pulse"></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="w-full mt-12 py-4 rounded-2xl border border-dashed border-fg-dim/20 text-fg-dim hover:text-fg-main hover:bg-black/5 dark:hover:bg-white/5 transition-all text-sm font-bold">
                        View Hot Markets
                    </button>
                </div>

                {/* Current Holdings */}
                <div className="glass-card rounded-[2.5rem] border-white/10 md:col-span-2 xl:col-span-2 overflow-hidden">
                    <div className="p-8 border-b border-white/5 flex justify-between items-center">
                        <h3 className="text-xl font-bold text-fg-main">Current Holdings</h3>
                        <button className="text-primary text-xs font-bold hover:underline">Manage Assets</button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-black/5 dark:bg-white/5 text-[10px] text-fg-dim uppercase font-bold tracking-[0.2em]">
                                <tr>
                                    <th className="px-8 py-4">Asset</th>
                                    <th className="px-8 py-4">Holding</th>
                                    <th className="px-8 py-4">Avg Price</th>
                                    <th className="px-8 py-4">Change</th>
                                    <th className="px-8 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {holdings.map((h, i) => (
                                    <tr key={i} className="hover:bg-black/5 dark:hover:bg-white/5 transition-colors group">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="size-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                                                    <span className="material-symbols-outlined">{h.icon}</span>
                                                </div>
                                                <div>
                                                    <p className="font-bold text-sm text-fg-main">{h.name}</p>
                                                    <p className="text-[10px] text-fg-dim uppercase tracking-widest">{h.symbol}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <p className="font-bold text-sm text-fg-main">{h.amount}</p>
                                            <p className="text-[10px] text-fg-dim uppercase tracking-widest">{h.value}</p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <p className="font-bold text-sm text-fg-main">{h.price}</p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className={`text-sm font-bold ${h.positive ? 'text-emerald-500' : 'text-rose-500'}`}>
                                                {h.change}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex gap-2 justify-end">
                                                <button className="px-6 py-2 rounded-xl text-xs font-bold bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all">Buy</button>
                                                <button className="px-6 py-2 rounded-xl text-xs font-bold bg-black/5 dark:bg-white/5 text-fg-dim hover:text-fg-main transition-all">Sell</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Investments;
