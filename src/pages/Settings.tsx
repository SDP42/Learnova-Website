import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Settings as SettingsIcon, CreditCard, Bell, Shield, LogOut } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { cn } from '../utils/cn';

const Settings = () => {
    const [activeTab, setActiveTab] = useState('profile');

    const tabs = [
        { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
        { id: 'preferences', label: 'Preferences', icon: <SettingsIcon className="w-4 h-4" /> },
        { id: 'subscription', label: 'Subscription', icon: <CreditCard className="w-4 h-4" /> },
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold">Settings</h1>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar */}
                <div className="w-full md:w-64 space-y-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={cn(
                                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left",
                                activeTab === tab.id
                                    ? "bg-primary text-white shadow-lg shadow-primary/20"
                                    : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
                            )}
                        >
                            {tab.icon}
                            <span className="font-medium">{tab.label}</span>
                        </button>
                    ))}

                    <div className="pt-4 mt-4 border-t border-white/10">
                        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors text-left">
                            <LogOut className="w-4 h-4" />
                            <span className="font-medium">Sign Out</span>
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                    <Card className="p-8">
                        {activeTab === 'profile' && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="space-y-6"
                            >
                                <h2 className="text-xl font-bold mb-6">Profile Information</h2>

                                <div className="flex items-center gap-6 mb-8">
                                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent-purple flex items-center justify-center text-3xl font-bold">
                                        A
                                    </div>
                                    <div>
                                        <Button variant="outline" size="sm">Change Avatar</Button>
                                        <p className="text-xs text-white/40 mt-2">JPG, GIF or PNG. Max 1MB.</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input label="First Name" placeholder="Alex" />
                                    <Input label="Last Name" placeholder="Morgan" />
                                    <Input label="Email Address" placeholder="alex.morgan@example.com" type="email" className="md:col-span-2" />
                                    <Input label="Job Title" placeholder="Marketing Manager" className="md:col-span-2" />
                                </div>

                                <div className="pt-4 flex justify-end">
                                    <Button variant="primary">Save Changes</Button>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'preferences' && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="space-y-6"
                            >
                                <h2 className="text-xl font-bold mb-6">App Preferences</h2>

                                <div className="space-y-6">
                                    <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                                        <div className="flex items-center gap-4">
                                            <div className="p-2 rounded-lg bg-primary/20 text-primary">
                                                <Bell className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h3 className="font-medium">Email Notifications</h3>
                                                <p className="text-sm text-white/40">Receive updates about your projects</p>
                                            </div>
                                        </div>
                                        <div className="w-12 h-6 bg-primary rounded-full p-1 cursor-pointer">
                                            <div className="w-4 h-4 bg-white rounded-full ml-auto" />
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                                        <div className="flex items-center gap-4">
                                            <div className="p-2 rounded-lg bg-accent-purple/20 text-accent-purple">
                                                <Shield className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h3 className="font-medium">Two-Factor Auth</h3>
                                                <p className="text-sm text-white/40">Add an extra layer of security</p>
                                            </div>
                                        </div>
                                        <div className="w-12 h-6 bg-white/10 rounded-full p-1 cursor-pointer">
                                            <div className="w-4 h-4 bg-white/50 rounded-full" />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'subscription' && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="space-y-6"
                            >
                                <h2 className="text-xl font-bold mb-6">Subscription Plan</h2>

                                <div className="p-6 rounded-xl bg-gradient-to-br from-primary/20 to-accent-purple/20 border border-primary/30">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-lg font-bold text-primary">Pro Plan</h3>
                                            <p className="text-sm text-white/60">Billed monthly</p>
                                        </div>
                                        <span className="px-3 py-1 rounded-full bg-primary text-white text-xs font-bold">Active</span>
                                    </div>
                                    <div className="flex items-end gap-1 mb-6">
                                        <span className="text-3xl font-bold">$29</span>
                                        <span className="text-white/60 mb-1">/month</span>
                                    </div>
                                    <Button variant="outline" className="w-full">Manage Subscription</Button>
                                </div>

                                <div className="space-y-2">
                                    <h3 className="font-medium">Usage Limits</h3>
                                    <div className="space-y-4">
                                        <div>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-white/60">Presentations</span>
                                                <span>12 / 50</span>
                                            </div>
                                            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                                <div className="h-full w-[24%] bg-primary rounded-full" />
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-white/60">Storage</span>
                                                <span>4.2GB / 10GB</span>
                                            </div>
                                            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                                <div className="h-full w-[42%] bg-accent-cyan rounded-full" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Settings;
