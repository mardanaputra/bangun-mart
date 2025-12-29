'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function StokMenipisPage() {
    const router = useRouter();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:8000/api/laporan/stok-menipis')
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
        <div className="min-h-screen bg-[#fafafa] p-8 md:p-16 text-slate-900 font-sans selection:bg-red-100 tracking-tight">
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
                            Inventory <span className="font-bold text-red-600">Alert</span>
                        </h1>
                        <p className="text-slate-400 text-xs font-medium mt-4 tracking-widest uppercase">
                            Stock levels currently below safety threshold (5 units)
                        </p>
                    </div>
                </div>

                {/* CRITICAL STATUS CARD */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    <div className="bg-white p-10 border-l-4 border-red-600 shadow-sm">
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Total Alerts</div>
                        <div className="text-4xl font-black text-slate-900">{data.length} <span className="text-sm font-normal text-slate-300 uppercase ml-2 tracking-widest">Items</span></div>
                    </div>
                    <div className="md:col-span-2 bg-red-600 p-10 text-white flex flex-col justify-center">
                        <div className="text-[10px] font-bold opacity-60 uppercase tracking-[0.3em] mb-2">Operational Action Required</div>
                        <div className="text-lg font-bold tracking-tight uppercase">Immediate Restock Recommendation</div>
                    </div>
                </div>

                {/* DATA TABLE */}
                <div className="bg-white shadow-sm border border-slate-100 overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b-2 border-slate-900 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">
                                <th className="p-8">Nomenclature ID</th>
                                <th className="p-8">Product Designation</th>
                                <th className="p-8 text-right">Unit Acquisition Cost</th>
                                <th className="p-8 text-center">Remaining Balance</th>
                                <th className="p-8 text-right">Procurement</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {loading ? (
                                <tr><td colSpan="5" className="p-32 text-center text-[10px] font-bold uppercase tracking-[0.5em] text-red-400 animate-pulse">Scanning Inventory Latency...</td></tr>
                            ) : data.length === 0 ? (
                                <tr><td colSpan="5" className="p-32 text-center text-[10px] font-bold uppercase tracking-[0.3em] text-green-500">All inventory levels within safety parameters.</td></tr>
                            ) : (
                                data.map((item) => (
                                    <tr key={item.id_produk} className="group hover:bg-red-50/30 transition-colors">
                                        <td className="p-8 text-[11px] font-bold text-slate-300 uppercase tracking-widest">#{item.id_produk}</td>
                                        <td className="p-8">
                                            <div className="font-bold text-slate-900 uppercase tracking-tight group-hover:text-red-600 transition-colors">{item.nama_produk}</div>
                                        </td>
                                        <td className="p-8 text-right font-medium text-slate-500">
                                            Rp {Number(item.harga_beli).toLocaleString('id-ID')}
                                        </td>
                                        <td className="p-8 text-center">
                                            <div className="inline-block border-l-2 border-red-500 pl-3 text-left">
                                                <span className="text-2xl font-black text-red-600 leading-none block">{item.stok}</span>
                                                <span className="text-[8px] font-bold text-red-400 uppercase tracking-widest leading-none">Units left</span>
                                            </div>
                                        </td>
                                        <td className="p-8 text-right">
                                            <button
                                                onClick={() => router.push(`/admin/produk/edit/${item.id_produk}`)}
                                                className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 border-b border-black pb-1 hover:text-red-600 hover:border-red-600 transition-all"
                                            >
                                                Order / Update
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* SYSTEM STATUS FOOTER */}
                <div className="mt-20 flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 pt-8 border-t border-slate-100">
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-ping"></div>
                        Monitoring Active — Safety Threshold: 5 Units
                    </div>
                    <div>&copy; BangunMart Inventory Control</div>
                </div>
            </div>
        </div>
    );
}