import React from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen transition-colors duration-300">
            <div className="fixed inset-0 bg-gradient-mesh -z-10 opacity-50"></div>

            <div className="flex h-screen overflow-hidden">
                <Sidebar />
                <main className="flex-1 overflow-y-auto p-4 lg:p-8 custom-scrollbar">
                    {children}
                </main>
            </div>

            {/* Mobile Navigation */}
            <div className="lg:hidden fixed bottom-6 left-6 right-6 glass-card rounded-2xl border-white/10 p-4 flex justify-between items-center z-50">
                <span className="material-symbols-outlined text-primary">dashboard</span>
                <span className="material-symbols-outlined text-fg-dim">account_balance_wallet</span>
                <div className="size-14 bg-primary rounded-full flex items-center justify-center -translate-y-8 neo-shadow border-4 border-[var(--bg-main)]">
                    <span className="material-symbols-outlined text-white text-3xl">add</span>
                </div>
                <span className="material-symbols-outlined text-fg-dim">trending_up</span>
                <span className="material-symbols-outlined text-fg-dim">person</span>
            </div>
        </div>
    );
};

export default Layout;
