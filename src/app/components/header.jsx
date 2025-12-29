'use client';
import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export default function Header() {
    const router = useRouter();
    const pathname = usePathname();
    const [user, setUser] = useState({ name: '', role: '' });

    useEffect(() => {
        // Menggunakan key yang konsisten dengan Dashboard Anda (user_role & user_name)
        const role = localStorage.getItem('user_role');
        const name = localStorage.getItem('user_name') || 'User';

        if (role) {
            setUser({ name, role });
        }
    }, [pathname]); // Refresh info saat pindah halaman

    if (pathname === '/login') return null;

    const handleLogout = () => {
        localStorage.clear();
        router.push('/login');
    };

    // Fungsi mendapatkan Title dengan gaya teks modern
    const renderTitle = () => {
        if (user.role === 'admin') return <><span className="font-light">ADMIN</span> <span className="font-bold text-orange-600">CONSOLE</span></>;
        if (user.role === 'kasir') return <><span className="font-light">KASIR</span> <span className="font-bold text-orange-600">POS</span></>;
        return <><span className="font-light">BANGUN</span> <span className="font-bold text-orange-600">MART</span></>;
    };

    return (
        <header className="bg-white border-b border-slate-200 px-8 py-4 sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto flex justify-between items-center">

                {/* BAGIAN KIRI: LOGO/JUDUL */}
                <div className="flex items-center gap-4">
                    <div className="h-6 w-[3px] bg-orange-500 rounded-full"></div>
                    <h2 className="text-sm tracking-[0.2em] text-slate-900 select-none">
                        {renderTitle()}
                    </h2>
                </div>

                {/* BAGIAN KANAN: USER INFO & LOGOUT */}
                <div className="flex items-center gap-8">
                    {/* User Profile Info */}
                    <div className="hidden md:block text-right">
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">
                            Logged in as
                        </div>
                        <div className="text-xs font-bold text-slate-800 tracking-tight">
                            {user.name}
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="h-4 w-[1px] bg-slate-200 hidden md:block"></div>

                    {/* Minimalist Logout Button */}
                    <button
                        onClick={handleLogout}
                        className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-orange-600 transition-colors duration-300 flex items-center gap-2"
                    >
                        Sign Out
                    </button>
                </div>
            </div>
        </header>
    );
}