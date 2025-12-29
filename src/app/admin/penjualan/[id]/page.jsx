'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';

export default function DetailPenjualan() {
    const router = useRouter();
    const params = useParams();
    const [nota, setNota] = useState(null);
    const [items, setItems] = useState([]);

    useEffect(() => {
        async function fetchDetail() {
            try {
                const res = await fetch(`http://localhost:8000/api/penjualan/${params.id}`);
                const data = await res.json();
                if (data.nota) {
                    setNota(data.nota);
                    setItems(data.items);
                }
            } catch (err) {
                console.error("Gagal ambil data:", err);
            }
        }
        if (params.id) fetchDetail();
    }, [params.id]);

    const handlePrint = () => {
        window.print();
    };

    if (!nota) return (
        <div className="min-h-screen flex items-center justify-center bg-[#fafafa]">
            <div className="text-[10px] font-bold uppercase tracking-[0.5em] text-orange-400 animate-pulse">
                Synchronizing Invoice Data...
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#fafafa] p-8 md:p-16 text-slate-900 font-sans selection:bg-orange-100 tracking-tight">
            <div className="max-w-4xl mx-auto">

                {/* AREA TOMBOL - Sembunyikan saat cetak */}
                <div className="print:hidden flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-slate-200 pb-10">
                    <div>
                        <button
                            onClick={() => router.push('/admin/penjualan')}
                            className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-400 hover:text-orange-600 transition-colors mb-4 block"
                        >
                            Back to History
                        </button>
                        <h1 className="text-5xl font-extralight tracking-tighter text-slate-900 uppercase">
                            Invoice <span className="font-bold text-orange-600">Details</span>
                        </h1>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={() => router.push(`/admin/pembayaran/${nota.id_nota}`)}
                            className="border border-slate-200 px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:border-orange-500 hover:text-orange-600 transition-all"
                        >
                            Manage Payment
                        </button>
                        <button
                            onClick={handlePrint}
                            className="bg-slate-900 text-white px-8 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-orange-600 transition-all shadow-lg shadow-slate-200"
                        >
                            Execute Print
                        </button>
                    </div>
                </div>

                {/* --- AREA NOTA (Ini yang akan dicetak) --- */}
                <div id="nota-print" className="bg-white border border-slate-100 p-12 shadow-sm print:shadow-none print:border-none print:p-0">

                    {/* Header Nota Toko */}
                    <div className="text-center mb-12 border-b border-dashed border-slate-200 pb-8">
                        <h2 className="text-2xl font-bold uppercase tracking-[0.2em] mb-1">Bangun Mart</h2>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Jl. Raya Sangsit No. 6, Buleleng, Bali</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Telp: 0819-4973-0838</p>
                    </div>

                    {/* Info Transaksi */}
                    <div className="flex flex-col md:flex-row justify-between mb-12 gap-8 text-sm">
                        <div className="space-y-1">
                            <div className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Transaction Info</div>
                            <div className="font-bold text-slate-900 uppercase">Ref: #{nota.id_nota}</div>
                            <div className="text-slate-500 font-medium">{new Date(nota.tgl_nota).toLocaleString('id-ID')}</div>
                            <div className="text-slate-500 font-medium lowercase italic text-xs">operator: {nota.nama_pegawai || 'admin'}</div>
                        </div>
                        <div className="md:text-right space-y-1">
                            <div className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Client Entity</div>
                            <div className="font-bold text-slate-900 uppercase">{nota.nama_pelanggan || 'Guest / Walk-In'}</div>
                            <div className="inline-block border-l-2 border-green-500 pl-2 text-left">
                                <span className="text-[10px] font-black text-green-600 uppercase tracking-widest">{nota.status_nota || 'PAID'}</span>
                            </div>
                        </div>
                    </div>

                    {/* Tabel Barang */}
                    <table className="w-full mb-12 text-sm border-t border-slate-900">
                        <thead>
                            <tr className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100">
                                <th className="py-4 text-left">Item Nomenclature</th>
                                <th className="py-4 text-center">Qty</th>
                                <th className="py-4 text-right">Unit Price</th>
                                <th className="py-4 text-right">Subtotal</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {items.map((item, index) => (
                                <tr key={index} className="text-slate-700">
                                    <td className="py-4 font-bold uppercase text-xs tracking-tight">{item.nama_produk}</td>
                                    <td className="py-4 text-center font-medium">{item.qty}</td>
                                    <td className="py-4 text-right font-medium">{Number(item.harga_satuan).toLocaleString('id-ID')}</td>
                                    <td className="py-4 text-right font-bold text-slate-900">{Number(item.subtotal).toLocaleString('id-ID')}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* Rincian Harga */}
                    <div className="flex flex-col items-end gap-2 border-t border-slate-100 pt-8">
                        <div className="flex justify-between w-64 text-sm">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Gross Total</span>
                            <span className="font-black text-xl text-slate-900">Rp {Number(nota.jumlah_tagihan || nota.total_harga).toLocaleString('id-ID')}</span>
                        </div>
                        <div className="flex justify-between w-64 text-sm text-slate-400">
                            <span className="text-[10px] font-bold uppercase tracking-widest">Tendered</span>
                            <span className="font-medium">Rp {Number(nota.jumlah_bayar || nota.bayar).toLocaleString('id-ID')}</span>
                        </div>
                        <div className="flex justify-between w-64 text-sm text-green-600 mt-2">
                            <span className="text-[10px] font-bold uppercase tracking-widest">Change Due</span>
                            <span className="font-bold">Rp {Number(nota.kembalian).toLocaleString('id-ID')}</span>
                        </div>
                    </div>

                    <div className="mt-20 text-center border-t border-slate-50 pt-8">
                        <div className="text-[9px] font-bold text-slate-300 uppercase tracking-[0.3em]">
                            Verification Complete — Thank you for your business <br />
                            Products once sold are not subject to return.
                        </div>
                    </div>
                </div>

                {/* FOOTER SYSTEM STATUS */}
                <div className="print:hidden mt-12 flex justify-between items-center text-[9px] font-bold uppercase tracking-[0.3em] text-slate-300">
                    <div>Authorized Document Reference — BangunMart</div>
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-ping"></div>
                        Secure Invoice Output Ready
                    </div>
                </div>
            </div>
        </div>
    );
}