'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function TerlarisPage() {
    const router = useRouter();
    const [data, setData] = useState([]);
    const [stats, setStats] = useState({ omset: 0, transaksi: 0, items: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // 1. Ambil Data Terlaris
                const resTerlaris = await fetch('http://localhost:8000/api/laporan/terlaris');
                const jsonTerlaris = await resTerlaris.json();
                setData(jsonTerlaris);

                // 2. Ambil Data Statistik Global
                const resStats = await fetch('http://localhost:8000/api/laporan/statistik');
                const jsonStats = await resStats.json();
                setStats(jsonStats);

                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="min-h-screen bg-[#fafafa] p-8 md:p-16 text-slate-900 font-sans tracking-tight">
            <div className="max-w-7xl mx-auto">

                {/* HEADER SECTION */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-slate-200 pb-12">
                    <div>
                        <button
                            onClick={() => router.push('/admin/laporan')}
                            className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-400 hover:text-orange-600 transition-colors mb-6 block"
                        >
                            Return to Analytics
                        </button>
                        <h1 className="text-6xl font-extralight tracking-tighter text-slate-900 leading-none uppercase">
                            Top <span className="font-bold text-orange-600">Performance</span>
                        </h1>
                        <p className="text-slate-400 text-xs font-medium mt-4 tracking-widest uppercase">
                            Product movement leaderboard based on historical data
                        </p>
                    </div>
                </div>

                {/* TABEL TERLARIS SECTION */}
                <div className="bg-white border border-slate-100 shadow-sm overflow-hidden mb-20">
                    <div className="p-8 border-b border-slate-50 bg-slate-50/50">
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">Nomenclature Leaderboard</div>
                    </div>
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b-2 border-slate-900 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                                <th className="p-8 text-center">Rank</th>
                                <th className="p-8">Product Details</th>
                                <th className="p-8 text-center">Volume Sold</th>
                                <th className="p-8 text-right">Revenue Contrib.</th>
                                <th className="p-8 text-center">Current Stock</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {loading ? (
                                <tr><td colSpan="5" className="p-32 text-center text-[10px] font-bold uppercase tracking-[0.5em] text-orange-300 animate-pulse">Analyzing Performance Data...</td></tr>
                            ) : (
                                data.map((item, index) => (
                                    <tr key={index} className="group hover:bg-slate-50 transition-colors">
                                        <td className="p-8 text-center">
                                            <span className={`text-xl font-black tracking-tighter ${index < 3 ? 'text-orange-600' : 'text-slate-200'}`}>
                                                #{index + 1}
                                            </span>
                                        </td>
                                        <td className="p-8 font-bold text-slate-900 uppercase tracking-tight group-hover:text-orange-600 transition-colors">
                                            {item.nama_produk}
                                        </td>
                                        <td className="p-8 text-center font-black text-slate-900 text-lg tracking-tighter">
                                            {item.total_terjual}
                                        </td>
                                        <td className="p-8 text-right font-medium text-slate-900">
                                            Rp {Number(item.total_pendapatan).toLocaleString('id-ID')}
                                        </td>
                                        <td className="p-8 text-center">
                                            <span className="text-[10px] font-bold text-slate-400 border border-slate-100 px-3 py-1 rounded-full uppercase tracking-widest">
                                                {item.stok} Available
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* STATISTIK RINGKAS GLOBAL */}
                <div className="mb-8 flex items-center gap-4">
                    <div className="h-[2px] w-8 bg-orange-500 rounded-full"></div>
                    <h2 className="text-[11px] font-bold uppercase tracking-[0.5em] text-slate-900">System Statistics Overview</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-l border-slate-100">
                    {/* KARTU 1: TRANSAKSI */}
                    <div className="p-10 border-r border-b border-slate-100 bg-white">
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Verified Transactions</div>
                        <div className="text-4xl font-light tracking-tighter text-slate-900 leading-none">
                            {stats.transaksi} <span className="text-sm font-bold text-orange-500 uppercase tracking-widest ml-2">Notes</span>
                        </div>
                    </div>

                    {/* KARTU 2: ITEMS */}
                    <div className="p-10 border-r border-b border-slate-100 bg-white">
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Inventory Outflow</div>
                        <div className="text-4xl font-light tracking-tighter text-slate-900 leading-none">
                            {stats.items} <span className="text-sm font-bold text-orange-500 uppercase tracking-widest ml-2">Units</span>
                        </div>
                    </div>

                    {/* KARTU 3: OMSET */}
                    <div className="p-10 border-r border-b border-slate-100 bg-slate-900 shadow-xl shadow-slate-200">
                        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6">Cumulative Revenue</div>
                        <div className="text-2xl font-black text-orange-500 tracking-tighter">
                            Rp {Number(stats.omset).toLocaleString('id-ID')}
                        </div>
                    </div>
                </div>

                {/* FOOTER SYSTEM STATUS */}
                <div className="mt-20 flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 pt-8">
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                        Connected to Core Analytics Engine
                    </div>
                    <div>&copy; BangunMart Performance Control</div>
                </div>
            </div>
        </div>
    );
}