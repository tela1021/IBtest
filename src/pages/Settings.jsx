import React from 'react';
import Header from '../components/Header';
import { useTheme } from '../context/ThemeContext';

const Settings = () => {
    const { isDarkMode, toggleTheme } = useTheme();

    const sections = [
        {
            title: 'Profile Information',
            icon: 'person',
            items: [
                { label: 'Full Name', value: 'Oleg Petrovich', type: 'text' },
                { label: 'Email Address', value: 'oleg@example.com', type: 'email' },
                { label: 'Phone Number', value: '+380 (50) 123 45 67', type: 'tel' }
            ]
        },
        {
            title: 'Security',
            icon: 'security',
            items: [
                { label: 'Two-Factor Authentication', value: 'Enabled', type: 'toggle', active: true },
                { label: 'Face ID / Biometrics', value: 'Enabled', type: 'toggle', active: true },
                { label: 'Last Login', value: 'Today, 22:08 PM', type: 'text', readonly: true }
            ]
        }
    ];

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Header title="Settings" subtitle="Customize your experience and manage security." />

            <div className="max-w-4xl mx-auto space-y-8">
                {/* Theme Toggle Section */}
                <div className="glass-card p-8 rounded-[2.5rem] border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <div className="size-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                            <span className="material-symbols-outlined text-3xl">
                                {isDarkMode ? 'dark_mode' : 'light_mode'}
                            </span>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-fg-main">App Appearance</h3>
                            <p className="text-sm text-fg-dim">Switch between light and dark themes.</p>
                        </div>
                    </div>
                    <button
                        onClick={toggleTheme}
                        className="px-8 py-3 rounded-2xl bg-primary text-white font-bold text-sm shadow-[0_4px_15px_var(--primary-glow)] hover:scale-[1.05] transition-all"
                    >
                        Switch to {isDarkMode ? 'Light' : 'Dark'}
                    </button>
                </div>

                {sections.map((section, idx) => (
                    <div key={idx} className="glass-card rounded-[2.5rem] border-white/10 overflow-hidden">
                        <div className="p-8 border-b border-white/5 flex items-center gap-4">
                            <span className="material-symbols-outlined text-primary">{section.icon}</span>
                            <h3 className="text-xl font-bold text-fg-main">{section.title}</h3>
                        </div>
                        <div className="p-8 space-y-8">
                            {section.items.map((item, i) => (
                                <div key={i} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-fg-dim mb-1">{item.label}</p>
                                        <p className="text-sm font-bold text-fg-main">{item.value}</p>
                                    </div>
                                    {item.type === 'toggle' ? (
                                        <button className={`w-12 h-6 rounded-full relative transition-colors ${item.active ? 'bg-emerald-500' : 'bg-black/10 dark:bg-white/10'}`}>
                                            <div className={`size-4 bg-white rounded-full absolute top-1 transition-all ${item.active ? 'right-1' : 'left-1'}`}></div>
                                        </button>
                                    ) : (
                                        !item.readonly && (
                                            <button className="text-primary font-bold text-xs hover:underline">Edit</button>
                                        )
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}

                <div className="flex justify-end gap-4 pb-10">
                    <button className="px-8 py-4 rounded-2xl text-fg-dim font-bold text-sm hover:text-fg-main transition-all">
                        Reset Defaults
                    </button>
                    <button className="px-12 py-4 rounded-2xl bg-primary text-white font-bold text-sm shadow-[0_4px_15px_var(--primary-glow)] hover:scale-[1.02] transition-all">
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Settings;
