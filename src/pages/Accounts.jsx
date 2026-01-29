import React from 'react';
import Header from '../components/Header';

const AccountCard = ({ type, balance, accNumber, transactions, color }) => (
    <div className="glass-card rounded-[2.5rem] overflow-hidden flex flex-col h-full border-white/10 hover:border-primary/50 transition-all duration-500 group">
        <div className="p-8 pb-4">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <p className="text-fg-dim text-[10px] uppercase font-bold tracking-[0.2em] mb-1">{type}</p>
                    <p className="text-fg-main font-mono text-xs opacity-40">{accNumber}</p>
                </div>
                <div className={`size-10 rounded-xl ${color} flex items-center justify-center text-white`}>
                    <span className="material-symbols-outlined text-xl">
                        {type === 'Checking' ? 'account_balance_wallet' : type === 'Savings' ? 'savings' : 'show_chart'}
                    </span>
                </div>
            </div>
            <h3 className="text-3xl font-bold text-fg-main mb-6">
                {balance}
            </h3>

            <p className="text-fg-dim text-[10px] uppercase font-bold tracking-widest mb-4">Recent Transactions</p>
            <div className="space-y-3">
                {transactions.map((tx, i) => (
                    <div key={i} className="flex justify-between items-center text-xs text-fg-main">
                        <span className="text-fg-dim truncate mr-4">{tx.title}</span>
                        <span className={`font-bold ${tx.amount.startsWith('+') ? 'text-emerald-500' : 'text-fg-main'}`}>
                            {tx.amount}
                        </span>
                    </div>
                ))}
            </div>
        </div>

        <div className="mt-auto p-4 bg-black/5 dark:bg-white/5 border-t border-white/5 flex gap-2">
            <button className="flex-1 py-2 rounded-xl bg-primary text-white text-[10px] font-bold uppercase tracking-wider hover:bg-primary/80 transition-all">
                Transfer
            </button>
            <button className="px-4 py-2 rounded-xl bg-black/10 dark:bg-white/5 text-fg-dim hover:text-fg-main transition-all">
                <span className="material-symbols-outlined text-sm">more_horiz</span>
            </button>
        </div>
    </div>
);

const Accounts = () => {
    const accounts = [
        {
            type: 'Checking',
            balance: '$24,560.00',
            accNumber: '**** 4492',
            color: 'bg-primary',
            transactions: [
                { title: 'Global Coffee Co.', amount: '-$12.50' },
                { title: 'Salary Deposit', amount: '+$4,500.00' },
                { title: 'Amazon Services', amount: '-$89.99' }
            ]
        },
        {
            type: 'Savings',
            balance: '$12,200.50',
            accNumber: '**** 8831',
            color: 'bg-purple-500',
            transactions: [
                { title: 'Interest Credit', amount: '+$45.20' },
                { title: 'Auto Transfer', amount: '+$500.00' },
                { title: 'Tax Payment', amount: '-$200.00' }
            ]
        },
        {
            type: 'Wealth',
            balance: '$150,420.00',
            accNumber: '**** 1002',
            color: 'bg-emerald-500',
            transactions: [
                { title: 'Apple Inc Dividends', amount: '+$124.00' },
                { title: 'Stock Buy: TSLA', amount: '-$1,200.00' },
                { title: 'Market Gain', amount: '+$3,450.00' }
            ]
        }
    ];

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Header title="Your Accounts" subtitle="Manage and monitor all your assets in one place." />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
                {accounts.map((acc, i) => (
                    <AccountCard key={i} {...acc} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass-card rounded-[2.5rem] p-8 border-white/10 text-fg-main">
                    <div className="flex justify-between items-center mb-10">
                        <h3 className="text-xl font-bold">Consolidated Analytics</h3>
                        <div className="flex gap-2">
                            <button className="px-4 py-1.5 rounded-xl bg-primary text-white text-xs font-bold">7D</button>
                            <button className="px-4 py-1.5 rounded-xl text-fg-dim hover:text-fg-main text-xs font-bold">1M</button>
                        </div>
                    </div>

                    <div className="h-64 flex items-end gap-2 px-2">
                        {[40, 65, 45, 90, 55, 75, 85, 45, 60, 95, 70, 80].map((h, i) => (
                            <div key={i} className="flex-1 group relative">
                                <div
                                    className="w-full bg-primary/20 group-hover:bg-primary transition-all duration-500 rounded-t-lg"
                                    style={{ height: `${h}%` }}
                                ></div>
                                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-fg-main text-[var(--bg-main)] text-[10px] font-bold p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                    ${h}k
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-6 text-[10px] text-fg-dim font-bold uppercase tracking-widest px-2">
                        <span>Jan</span>
                        <span>Feb</span>
                        <span>Mar</span>
                        <span>Apr</span>
                        <span>May</span>
                        <span>Jun</span>
                        <span>Jul</span>
                        <span>Aug</span>
                        <span>Sep</span>
                        <span>Oct</span>
                        <span>Nov</span>
                        <span>Dec</span>
                    </div>
                </div>

                <div className="glass-card rounded-[2.5rem] p-8 border-white/10 flex flex-col items-center text-center justify-center">
                    <div className="size-20 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-6 animate-pulse">
                        <span className="material-symbols-outlined text-4xl">add_moderator</span>
                    </div>
                    <p className="text-fg-main font-bold text-lg mb-2">Portfolio Insights</p>
                    <p className="text-fg-dim text-sm leading-relaxed mb-8">
                        Your current risk profile is Moderately Aggressive. Optimize your tax strategy with our AI wealth tool.
                    </p>
                    <button className="w-full py-4 rounded-2xl bg-primary text-white text-sm font-bold shadow-[0_0_20px_var(--primary-glow)] hover:scale-[1.02] transition-all">
                        View Detailed Analysis
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Accounts;
