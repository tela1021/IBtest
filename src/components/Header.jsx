import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Header = ({ title = "Welcome back, Oleg!", subtitle = "Everything is looking good with your accounts today." }) => {
    const { isDarkMode, toggleTheme } = useTheme();

    return (
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
                <h1 className="text-3xl font-bold mb-2 tracking-tight text-fg-main">{title}</h1>
                <p className="text-fg-dim flex items-center gap-2">
                    <span className="size-2 bg-emerald-500 rounded-full animate-pulse"></span>
                    {subtitle}
                </p>
            </div>
            <div className="flex items-center gap-4">
                <button
                    onClick={toggleTheme}
                    className="size-12 glass-card rounded-2xl flex items-center justify-center text-fg-dim hover:text-fg-main transition-all hover:scale-110"
                >
                    <span className="material-symbols-outlined">
                        {isDarkMode ? 'light_mode' : 'dark_mode'}
                    </span>
                </button>
                <button className="size-12 glass-card rounded-2xl flex items-center justify-center text-fg-dim hover:text-fg-main transition-all hover:scale-110">
                    <span className="material-symbols-outlined">notifications</span>
                </button>
                <div className="flex items-center gap-3 glass-card pl-2 pr-4 py-2 rounded-2xl border-white/10">
                    <div className="size-10 rounded-xl bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center font-bold text-sm text-white">
                        OP
                    </div>
                    <div className="hidden md:block">
                        <p className="text-xs font-bold text-fg-main">Oleg P.</p>
                        <p className="text-[10px] text-fg-dim">Premium Member</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
