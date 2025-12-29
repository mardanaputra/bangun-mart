'use client';
import { usePathname } from 'next/navigation';

export default function Footer() {
    const pathname = usePathname();

    // Sembunyikan footer di halaman login
    if (pathname === '/login') {
        return null;
    }

    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white border-t border-slate-100 py-10 px-8 mt-auto">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

                {/* Bagian Kiri: Branding & Versi */}
                <div className="flex flex-col items-center md:items-start">
                    <div className="text-[10px] font-bold text-slate-900 uppercase tracking-[0.3em] mb-1">
                        BangunMart <span className="text-orange-500">Core</span>
                    </div>
                    <div className="text-[9px] font-medium text-slate-400 uppercase tracking-widest">
                        Internal Management System v1.0.25
                    </div>
                </div>

                {/* Bagian Tengah: Copyright */}
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    &copy; {currentYear} — Handcrafted by <span className="text-slate-900">@mardanaputra</span>
                </div>

                {/* Bagian Kanan: Status System */}
                <div className="flex items-center gap-3 bg-slate-50 px-4 py-2 rounded-full border border-slate-100">
                    <div className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-orange-500"></span>
                    </div>
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">
                        Cloud Sync Active
                    </span>
                </div>

            </div>
        </footer>
    );
}