'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function PenjualanList() {
    const router = useRouter();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:8000/api/penjualan')
            .then(res => res.json())
            .then(json => {
                setData(json);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="min-h-screen bg-[#fafafa] p-8 md:p-16 text-slate-900 font-sans selection:bg-orange-100 tracking-tight">
            <div className="max-w-7xl mx-auto">

                {/* HEADER SECTION */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-slate-200 pb-12">
                    <div>
                        <button
                            onClick={() => router.push('/admin/dashboard')}
                            className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-400 hover:text-orange-600 transition-colors mb-6 block"
                        >
                            Return to Console
                        </button>
                        <h1 className="text-6xl font-extralight tracking-tighter text-slate-900 leading-none uppercase">
                            Sales <span className="font-bold text-orange-600">History</span>
                        </h1>
                    </div>
                    <button
                        onClick={() => router.push('/penjualan/create')}
                        className="bg-slate-900 text-white px-10 py-4 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-orange-600 transition-all duration-300 shadow-xl shadow-slate-200 active:scale-95"
                    >
                        Create New Transaction
                    </button>
                </div>

                {/* TABLE SECTION */}
                <div className="bg-white shadow-sm border border-slate-100 overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b-2 border-slate-900 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">
                                <th className="p-8">Invoice Reference</th>
                                <th className="p-8">Timestamp</th>
                                <th className="p-8">Client Entity</th>
                                <th className="p-8 text-right font-black text-slate-900">Total Revenue</th>
                                <th className="p-8 text-center">Status</th>
                                <th className="p-8 text-right">Operations</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {loading ? (
                                <tr><td colSpan="6" className="p-32 text-center text-[10px] font-bold uppercase tracking-[0.5em] text-orange-300 animate-pulse">Retrieving Ledger Records...</td></tr>
                            ) : data.length === 0 ? (
                                <tr><td colSpan="6" className="p-32 text-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-300">No transaction data available.</td></tr>
                            ) : (
                                data.map((item) => (
                                    <tr key={item.id_nota} className="group hover:bg-slate-50 transition-colors">
                                        <td className="p-8">
                                            <div className="font-bold text-slate-900 tracking-tighter uppercase">#{item.id_nota}</div>
                                        </td>
                                        <td className="p-8 text-sm font-medium text-slate-500">
                                            {item.tgl_nota}
                                        </td>
                                        <td className="p-8">
                                            <div className={`text-[11px] font-bold uppercase tracking-widest ${item.nama_pelanggan ? 'text-slate-800' : 'text-slate-300 italic'}`}>
                                                {item.nama_pelanggan || 'Guest / Walk-In'}
                                            </div>
                                        </td>
                                        <td className="p-8 text-right font-bold text-slate-900 text-lg">
                                            {Number(item.jumlah_tagihan).toLocaleString('id-ID')}
                                        </td>
                                        <td className="p-8 text-center">
                                            <span className={`text-[8px] font-black border px-3 py-1 rounded uppercase tracking-[0.2em] ${item.status_nota === 'LUNAS' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-orange-50 text-orange-600 border-orange-100'}`}>
                                                {item.status_nota || 'PAID'}
                                            </span>
                                        </td>
                                        <td className="p-8 text-right">
                                            <button
                                                onClick={() => router.push(`/admin/penjualan/${item.id_nota}`)}
                                                className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400 hover:text-orange-600 transition-colors"
                                            >
                                                Inspection
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* SYSTEM STATUS FOOTER */}
                <div className="mt-12 flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 pt-8 border-t border-slate-100">
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                        Connected to Core Ledger — {data.length} Transactions
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-ping"></div>
                        Live Stream Sync
                    </div>
                </div>
            </div>
        </div>
    );
}