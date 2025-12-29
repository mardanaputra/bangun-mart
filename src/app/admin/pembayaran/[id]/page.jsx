'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';

export default function FormPembayaran() {
    const router = useRouter();
    const params = useParams();
    const [data, setData] = useState(null);
    const [inputBayar, setInputBayar] = useState('');
    const [metode, setMetode] = useState('cash');

    async function fetchInfo() {
        try {
            const res = await fetch(`http://localhost:8000/api/pembayaran/${params.id}`);
            const json = await res.json();
            setData(json);
        } catch (err) {
            console.error(err);
        }
    }

    useEffect(() => { if (params.id) fetchInfo(); }, [params.id]);

    async function handleBayar(e) {
        e.preventDefault();
        if (!inputBayar) return;

        try {
            await fetch('http://localhost:8000/api/pembayaran', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    id_nota: params.id,
                    jumlah_bayar: inputBayar,
                    metode: metode
                })
            });

            setInputBayar('');
            fetchInfo();
            alert('Sistem: Transaksi pembayaran berhasil diverifikasi.');
        } catch (err) {
            alert('Sistem: Gagal memproses pembayaran.');
        }
    }

    if (!data) return (
        <div className="min-h-screen flex items-center justify-center bg-[#fafafa]">
            <div className="text-[10px] font-bold uppercase tracking-[0.5em] text-orange-400 animate-pulse">
                Synchronizing Ledger Data...
            </div>
        </div>
    );

    const { nota, riwayat, ringkasan } = data;

    return (
        <div className="min-h-screen bg-[#fafafa] p-8 md:p-16 text-slate-900 font-sans tracking-tight selection:bg-orange-100">
            <div className="max-w-7xl mx-auto">

                {/* HEADER SECTION */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-slate-200 pb-12">
                    <div>
                        <button
                            onClick={() => router.push('/admin/penjualan')}
                            className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-400 hover:text-orange-600 transition-colors mb-6 block"
                        >
                            Back to Sales Ledger
                        </button>
                        <h1 className="text-6xl font-extralight tracking-tighter text-slate-900 leading-none uppercase">
                            Payment <span className="font-bold text-orange-600">Gateway</span>
                        </h1>
                        <p className="mt-6 text-slate-500 font-medium">
                            Reference: <span className="text-slate-900 font-bold uppercase tracking-widest">#{nota.id_nota}</span> — {nota.nama_pelanggan || 'Guest / Walk-In'}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* KOLOM KIRI: STATUS & INPUT */}
                    <div className="space-y-12">

                        {/* KARTU STATUS BALANCE */}
                        <div className={`p-10 border shadow-sm transition-all duration-500 ${ringkasan.status_lunas ? 'bg-white border-green-200' : 'bg-white border-orange-200 shadow-orange-50'}`}>
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-4">Balance Outstanding</div>
                            <div className={`text-5xl font-black tracking-tighter ${ringkasan.status_lunas ? 'text-green-600' : 'text-slate-900'}`}>
                                Rp {Number(ringkasan.sisa_tagihan).toLocaleString('id-ID')}
                            </div>
                            <div className="mt-8 flex items-center gap-3">
                                <div className={`w-2 h-2 rounded-full ${ringkasan.status_lunas ? 'bg-green-500 animate-pulse' : 'bg-orange-500'}`}></div>
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                                    {ringkasan.status_lunas ? 'Settled / Closed' : 'Pending Verification'}
                                </span>
                            </div>
                        </div>

                        {/* FORM INPUT */}
                        {!ringkasan.status_lunas && (
                            <div className="bg-white p-10 border border-slate-100 shadow-sm space-y-8">
                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] border-b border-slate-50 pb-4">Transaction Input</div>
                                <form onSubmit={handleBayar} className="space-y-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Amount To Pay (IDR)</label>
                                        <input
                                            type="number"
                                            value={inputBayar}
                                            onChange={(e) => setInputBayar(e.target.value)}
                                            className="w-full border-b-2 border-slate-100 py-2 focus:border-orange-500 outline-none transition-all text-2xl font-light"
                                            placeholder="0"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Payment Method</label>
                                        <select
                                            value={metode}
                                            onChange={(e) => setMetode(e.target.value)}
                                            className="w-full border-b-2 border-slate-100 py-2 focus:border-orange-500 outline-none bg-transparent cursor-pointer font-bold text-[11px] uppercase tracking-widest text-slate-600"
                                        >
                                            <option value="cash">Financial / Cash</option>
                                            <option value="transfer">Bank Transfer</option>
                                            <option value="qris">Digital / QRIS</option>
                                        </select>
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full bg-slate-900 text-white py-4 text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-orange-600 transition-all duration-300 shadow-lg shadow-slate-200"
                                    >
                                        Commit Transaction
                                    </button>
                                </form>
                            </div>
                        )}
                    </div>

                    {/* KOLOM KANAN: RIWAYAT */}
                    <div className="bg-white p-10 border border-slate-100 shadow-sm">
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-8 border-b border-slate-50 pb-4">Transaction History</div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100">
                                        <th className="pb-4">Timestamp</th>
                                        <th className="pb-4 text-center">Protocol</th>
                                        <th className="pb-4 text-right">Credit</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {riwayat.map((item) => (
                                        <tr key={item.id_bayar} className="group hover:bg-slate-50 transition-colors">
                                            <td className="py-4 text-[11px] font-medium text-slate-500">{new Date(item.tgl_bayar).toLocaleDateString('id-ID')}</td>
                                            <td className="py-4 text-center">
                                                <span className="text-[8px] font-black border border-slate-200 px-2 py-1 rounded uppercase tracking-[0.1em] text-slate-400">
                                                    {item.metode}
                                                </span>
                                            </td>
                                            <td className="py-4 text-right font-bold text-slate-900 text-sm">
                                                {Number(item.jumlah_bayar).toLocaleString('id-ID')}
                                            </td>
                                        </tr>
                                    ))}
                                    <tr className="bg-slate-50/50 font-black">
                                        <td colSpan="2" className="p-4 text-right text-[10px] uppercase tracking-widest text-slate-400">Cumulative Paid</td>
                                        <td className="p-4 text-right text-orange-600 text-sm border-l-2 border-orange-500">
                                            Rp {Number(ringkasan.total_terbayar).toLocaleString('id-ID')}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* FOOTER SYSTEM STATUS */}
                <div className="mt-20 flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 pt-8 border-t border-slate-100">
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse"></div>
                        Gateway Terminal Active
                    </div>
                    <div>&copy; BangunMart Financial Control</div>
                </div>
            </div>
        </div>
    );
}