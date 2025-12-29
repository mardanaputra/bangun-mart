'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LaporanPage() {
  const router = useRouter();
  const [laporan, setLaporan] = useState([]);
  const [loading, setLoading] = useState(false);

  // State Tanggal
  const today = new Date().toISOString().split('T')[0];
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);

  const fetchLaporan = async () => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:8000/api/penjualan?start_date=${startDate}&end_date=${endDate}`);
      const data = await response.json();
      setLaporan(data);
    } catch (error) {
      console.error("Gagal ambil laporan:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLaporan();
  }, [startDate, endDate]);

  const totalOmset = laporan.reduce((total, item) => total + parseInt(item.jumlah_tagihan || item.total_harga || 0), 0);

  return (
    <div className="min-h-screen bg-[#fafafa] p-8 md:p-16 text-slate-900 font-sans tracking-tight">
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
              Sales <span className="font-bold text-orange-600">Analytics</span>
            </h1>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => router.push('/admin/laporan/terlaris')}
              className="border border-slate-200 px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:border-orange-500 hover:text-orange-600 transition-all"
            >
              Top Performance
            </button>
            <button
              onClick={() => router.push('/admin/laporan/stok-menipis')}
              className="border border-slate-200 px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:border-red-500 hover:text-red-600 transition-all text-red-400"
            >
              Stock Alert
            </button>
          </div>
        </div>

        {/* FILTER & SUMMARY WIDGET */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Date Filter Card */}
          <div className="md:col-span-3 bg-white p-10 shadow-sm border border-slate-100">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-8 border-b border-slate-50 pb-4">Period Selection</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full border-b-2 border-slate-100 py-2 focus:border-orange-500 outline-none transition-all text-lg font-light"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full border-b-2 border-slate-100 py-2 focus:border-orange-500 outline-none transition-all text-lg font-light"
                />
              </div>
            </div>
          </div>

          {/* Omset Stats */}
          <div className="bg-slate-900 p-10 text-white flex flex-col justify-center shadow-xl shadow-slate-200">
            <div className="text-[10px] font-bold opacity-50 uppercase tracking-[0.3em] mb-4">Cumulative Revenue</div>
            <div className="text-3xl font-black text-orange-500 tracking-tighter mb-2">
              Rp {totalOmset.toLocaleString('id-ID')}
            </div>
            <div className="text-[10px] font-bold uppercase tracking-widest opacity-40">
              {laporan.length} Verified Records
            </div>
          </div>
        </div>

        {/* DATA TABLE */}
        <div className="bg-white shadow-sm border border-slate-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-900 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">
                <th className="p-8">Transaction ID</th>
                <th className="p-8">Timestamp</th>
                <th className="p-8">Customer Entity</th>
                <th className="p-8 text-center">Payment</th>
                <th className="p-8 text-right font-black text-slate-900">Gross Amount</th>
                <th className="p-8 text-right">Ops</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan="6" className="p-32 text-center text-[10px] font-bold uppercase tracking-[0.5em] text-orange-300 animate-pulse">Filtering Records...</td></tr>
              ) : laporan.length === 0 ? (
                <tr><td colSpan="6" className="p-32 text-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-300">No transactions recorded for this period.</td></tr>
              ) : (
                laporan.map((item, index) => (
                  <tr key={index} className="group hover:bg-slate-50 transition-colors text-sm">
                    <td className="p-8">
                      <span className="font-bold text-slate-900 uppercase tracking-tighter">#{item.id_nota}</span>
                    </td>
                    <td className="p-8 text-slate-500 font-medium">{item.tgl_nota}</td>
                    <td className="p-8">
                      <span className={`text-[10px] font-bold uppercase tracking-widest ${item.nama_pelanggan ? 'text-slate-900' : 'text-slate-300'}`}>
                        {item.nama_pelanggan || 'Umum'}
                      </span>
                    </td>
                    <td className="p-8 text-center">
                      <span className="text-[8px] font-black border border-slate-200 px-3 py-1 rounded uppercase tracking-[0.2em] text-slate-400">
                        {item.metode}
                      </span>
                    </td>
                    <td className="p-8 text-right font-bold text-slate-900 text-lg">
                      {Number(item.jumlah_tagihan || item.total_harga).toLocaleString('id-ID')}
                    </td>
                    <td className="p-8 text-right">
                      <button
                        onClick={() => router.push(`/admin/penjualan/${item.id_nota}`)}
                        className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400 hover:text-orange-600 transition-colors"
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* FOOTER SYSTEM INFO */}
        <div className="mt-20 flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 pt-8">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse"></div>
            Analytics Module Ready
          </div>
          <div>&copy; BangunMart Operations Management</div>
        </div>
      </div>
    </div>
  );
}