import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

const MainLayout = () => {
    return (
        <div className="min-h-screen flex flex-col relative overflow-hidden">
            {/* Background Elements */}
            <div className="fixed inset-0 z-[-1]">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-pulse-slow" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[120px] animate-pulse-slow delay-1000" />
                <div className="absolute top-[40%] left-[50%] transform -translate-x-1/2 w-[30%] h-[30%] bg-accent-purple/10 rounded-full blur-[100px]" />
            </div>

            <Navbar />

            <main className="flex-grow pt-24 relative z-10">
                <Outlet />
            </main>

            <footer className="border-t border-white/5 bg-dark-lighter/50 backdrop-blur-sm py-12 mt-20">
                <div className="container mx-auto px-6 text-center text-white/40 text-sm">
                    <p>© 2025 Learnova. AI-Powered Presentation Makeover System.</p>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;
