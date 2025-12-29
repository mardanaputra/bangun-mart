'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
    const router = useRouter();
    const [userName, setUserName] = useState('');

    // State baru untuk data dari database
    const [liveStats, setLiveStats] = useState({
        stock_critical: 0,
        today_sales: 0
    });

    useEffect(() => {
        const role = localStorage.getItem('user_role');
        const name = localStorage.getItem('user_name');

        if (!role || role !== 'admin') {
            router.push('/login');
        } else {
            setUserName(name);
            fetchDashboardData(); // Ambil data saat halaman dimuat
        }
    }, [router]);

    // Fungsi mengambil data statistik real-time
    const fetchDashboardData = async () => {
        try {
            const res = await fetch('http://localhost:8000/api/dashboard/quick-stats');
            const data = await res.json();
            setLiveStats(data);
        } catch (err) {
            console.error("Gagal mengambil statistik dashboard:", err);
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        router.push('/login');
    };

    const menuItems = [
        { title: 'Inventaris Produk', path: '/admin/produk', ref: 'PROD-01' },
        { title: 'Manajemen Supplier', path: '/admin/supplier', ref: 'SUPP-02' },
        { title: 'Laporan Penjualan', path: '/admin/laporan', ref: 'REPT-03' },
        { title: 'Kategori Barang', path: '/admin/kategori', ref: 'CATG-04' },
        { title: 'Satuan Ukur', path: '/admin/satuan', ref: 'UNIT-05' },
        { title: 'Database Pelanggan', path: '/admin/pelanggan', ref: 'CUST-06' },
        { title: 'Riwayat Transaksi', path: '/admin/penjualan', ref: 'SALE-07' },
    ];

    return (
        <div className="min-h-screen bg-[#fafafa] p-8 md:p-16 text-slate-800 font-sans tracking-tight">
            <div className="max-w-7xl mx-auto">

                {/* HEADER SECTION */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-slate-200 pb-12">
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <div className="h-1 w-8 bg-orange-500 rounded-full"></div>
                            <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-orange-600">
                                BangunMart System
                            </div>
                        </div>
                        <h1 className="text-6xl font-extralight tracking-tighter text-slate-900 leading-none">
                            Admin <span className="font-bold text-orange-600">Console</span>
                        </h1>
                        <p className="mt-6 text-slate-500 font-medium flex items-center gap-2">
                            Session active for <span className="text-slate-900 underline decoration-orange-300 underline-offset-4">{userName}</span>
                        </p>
                    </div>
                </div>

                {/* QUICK STATS - SEKARANG TERHUBUNG DATABASE */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {/* Widget Stok Menipis - Poin 5 & 14 */}
                    <div
                        onClick={() => router.push('/admin/laporan/stok-menipis')}
                        className="p-6 border-l-4 border-orange-500 bg-white shadow-sm cursor-pointer hover:bg-orange-50 transition-colors"
                    >
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Stock Critical</div>
                        <div className="text-2xl font-bold text-slate-900">
                            {liveStats.stock_critical} <span className="text-sm font-normal text-slate-400">Items</span>
                        </div>
                    </div>

                    {/* Widget Omset Hari Ini - Poin 12 */}
                    <div
                        onClick={() => router.push('/admin/laporan')}
                        className="p-6 border-l-4 border-slate-900 bg-white shadow-sm cursor-pointer hover:bg-slate-50 transition-colors"
                    >
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Today Sales</div>
                        <div className="text-2xl font-bold text-slate-900">
                            Rp {liveStats.today_sales.toLocaleString('id-ID')}
                        </div>
                    </div>
                </div>

                {/* GRID MENU SECTION */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {menuItems.map((item, index) => (
                        <div
                            key={index}
                            onClick={() => router.push(item.path)}
                            className="group relative p-10 bg-white border border-slate-100 cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-orange-100/50 hover:-translate-y-1"
                        >
                            <div className="text-[10px] font-bold text-orange-300 mb-8 tracking-widest group-hover:text-orange-500 transition-colors">
                                {item.ref}
                            </div>
                            <h2 className="text-xl font-light tracking-tight text-slate-600 group-hover:text-slate-900 transition-colors">
                                {item.title.split(' ')[0]} <span className="font-bold">{item.title.split(' ').slice(1).join(' ')}</span>
                            </h2>
                            <div className="mt-6 w-8 h-[2px] bg-slate-100 group-hover:w-16 group-hover:bg-orange-500 transition-all duration-500"></div>
                        </div>
                    ))}

                    <div className="p-10 bg-orange-600 flex flex-col justify-center text-white">
                        <div className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-2">Build Version</div>
                        <div className="text-2xl font-black">v1.0.25</div>
                        <div className="mt-4 text-[9px] uppercase tracking-widest opacity-60">Stable Environment</div>
                    </div>
                </div>

                {/* FOOTER STATS INFO */}
                <div className="mt-20 flex flex-wrap gap-x-12 gap-y-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                    <div className="flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                        </span>
                        Status: <span className="text-slate-900">System Ready</span>
                    </div>
                    <div>Database: <span className="text-slate-900">Connected</span></div>
                    <div>Location: <span className="text-slate-900">Buleleng, Bali</span></div>
                </div>
            </div>
        </div>
    );
}