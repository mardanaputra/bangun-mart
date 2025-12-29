'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function PelangganPage() {
    const router = useRouter();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // State Form disesuaikan dengan database: nama_pelanggan, no_hp, tipe, kota
    const [form, setForm] = useState({ 
        nama_pelanggan: '', 
        no_hp: '',
        tipe: 'umum', // Sesuai data di database: member, proyek, umum
        kota: '' 
    });
    
    const [editId, setEditId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    // 1. AMBIL DATA DARI BACKEND
    async function fetchData() {
        try {
            const res = await fetch('http://localhost:8000/api/pelanggan');
            if (res.ok) {
                const json = await res.json();
                setData(json);
            }
            setLoading(false);
        } catch (err) {
            console.error("Koneksi gagal:", err);
            setLoading(false);
        }
    }

    useEffect(() => { fetchData(); }, []);

    // 2. LOGIKA PENCARIAN (Berdasarkan Nama, Tipe, atau Kota)
    const filteredData = data.filter((item) =>
        item.nama_pelanggan.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.tipe.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.kota.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // 3. FUNGSI SIMPAN (CREATE & UPDATE)
    async function handleSimpan(e) {
        e.preventDefault();
        
        // Mapping tipe_pelanggan ke tipe sesuai controller Laravel terbaru
        const payload = {
            nama_pelanggan: form.nama_pelanggan,
            no_hp: form.no_hp,
            tipe_pelanggan: form.tipe, // Controller menerima 'tipe_pelanggan'
            kota: form.kota
        };

        const url = editId
            ? `http://localhost:8000/api/pelanggan/${editId}`
            : 'http://localhost:8000/api/pelanggan';
        const method = editId ? 'PUT' : 'POST';

        try {
            const res = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                setForm({ nama_pelanggan: '', no_hp: '', tipe: 'umum', kota: '' });
                setEditId(null);
                fetchData();
            }
        } catch (error) {
            alert("Sistem: Gagal memproses data ke server.");
        }
    }

    // 4. FUNGSI EDIT
    function handleEdit(item) {
        setForm({ 
            nama_pelanggan: item.nama_pelanggan, 
            no_hp: item.no_hp,
            tipe: item.tipe || 'umum',
            kota: item.kota || ''
        });
        setEditId(item.id_pelanggan);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // 5. FUNGSI HAPUS
    async function handleHapus(id) {
        if (confirm('Sistem: Konfirmasi penghapusan data pelanggan secara permanen?')) {
            await fetch(`http://localhost:8000/api/pelanggan/${id}`, { method: 'DELETE' });
            fetchData();
        }
    }

    return (
        <div className="min-h-screen bg-[#fafafa] p-8 md:p-16 text-slate-900 font-sans tracking-tight selection:bg-orange-100">
            <div className="max-w-7xl mx-auto">

                {/* HEADER SECTION */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-slate-200 pb-12">
                    <div>
                        <button onClick={() => router.push('/admin/dashboard')} className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-400 hover:text-orange-600 transition-colors mb-6 block">
                            Return to Console
                        </button>
                        <h1 className="text-6xl font-extralight tracking-tighter text-slate-900 leading-none uppercase">
                            Client <span className="font-bold text-orange-600">Database</span>
                        </h1>
                    </div>
                </div>

                {/* REGISTRATION & SEARCH CONTROL */}
                <div className="bg-white p-10 shadow-sm border border-slate-100 mb-16">
                    <div className="flex items-center gap-2 mb-8 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">
                        <div className="h-1 w-8 bg-orange-500 rounded-full"></div>
                        {editId ? 'Modify Identification' : 'Register New Client'}
                    </div>
                    
                    <form onSubmit={handleSimpan} className="grid grid-cols-1 md:grid-cols-5 gap-8 items-end">
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Client Name</label>
                            <input required type="text" placeholder="Full Name" value={form.nama_pelanggan} 
                                onChange={(e) => { setForm({ ...form, nama_pelanggan: e.target.value }); if(!editId) setSearchTerm(e.target.value); }} 
                                className="w-full border-b-2 border-slate-100 py-2 focus:border-orange-500 outline-none transition-all text-sm font-bold uppercase tracking-tight" 
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Contact Channel</label>
                            <input required type="text" placeholder="Mobile/WA" value={form.no_hp} onChange={(e) => setForm({ ...form, no_hp: e.target.value })} className="w-full border-b-2 border-slate-100 py-2 focus:border-orange-500 outline-none text-sm font-medium" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Classification</label>
                            <select value={form.tipe} onChange={(e) => setForm({ ...form, tipe: e.target.value })} 
                                className="w-full border-b-2 border-slate-100 py-2 focus:border-orange-500 outline-none bg-transparent cursor-pointer font-bold text-[10px] uppercase tracking-widest text-slate-600">
                                <option value="umum">Umum</option>
                                <option value="member">Member</option>
                                <option value="proyek">Proyek</option>
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Origin City</label>
                            <input required type="text" placeholder="Location" value={form.kota} onChange={(e) => setForm({ ...form, kota: e.target.value })} className="w-full border-b-2 border-slate-100 py-2 focus:border-orange-500 outline-none text-sm font-medium" />
                        </div>

                        <div className="flex gap-2">
                            <button type="submit" className="flex-1 bg-slate-900 text-white py-4 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-orange-600 transition-all shadow-xl">
                                {editId ? 'Update' : 'Commit'}
                            </button>
                            {editId && (
                                <button type="button" onClick={() => { setForm({ nama_pelanggan: '', no_hp: '', tipe: 'umum', kota: '' }); setEditId(null) }} className="px-4 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-black">Abort</button>
                            )}
                        </div>
                    </form>
                </div>

                {/* TABLE SECTION */}
                <div className="bg-white shadow-sm border border-slate-100 overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b-2 border-slate-900 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">
                                <th className="p-8">UID</th>
                                <th className="p-8">Identity</th>
                                <th className="p-8">Classification</th>
                                <th className="p-8">Contact / Origin</th>
                                <th className="p-8 text-right">Ops</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {loading ? (
                                <tr><td colSpan="5" className="p-24 text-center text-[10px] font-bold uppercase tracking-[0.5em] text-orange-300 animate-pulse">Syncing Database...</td></tr>
                            ) : (
                                filteredData.map((item) => (
                                    <tr key={item.id_pelanggan} className="group hover:bg-slate-50 transition-colors">
                                        <td className="p-8 text-[11px] font-bold text-slate-300 uppercase tracking-widest">#{item.id_pelanggan}</td>
                                        <td className="p-8 font-bold text-lg text-slate-900 uppercase tracking-tighter group-hover:text-orange-600 transition-colors">
                                            {item.nama_pelanggan}
                                        </td>
                                        <td className="p-8">
                                            <span className={`text-[8px] font-black px-3 py-1 rounded uppercase tracking-[0.2em] border 
                                                ${item.tipe === 'proyek' ? 'text-blue-600 border-blue-100 bg-blue-50' : 
                                                  item.tipe === 'member' ? 'text-orange-600 border-orange-100 bg-orange-50' : 
                                                  'text-slate-400 border-slate-100 bg-slate-50'}`}>
                                                {item.tipe}
                                            </span>
                                        </td>
                                        <td className="p-8">
                                            <div className="text-sm font-medium text-slate-500 tracking-tight">{item.no_hp}</div>
                                            <div className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mt-1 italic">{item.kota}</div>
                                        </td>
                                        <td className="p-8 text-right">
                                            <div className="flex justify-end gap-10">
                                                <button onClick={() => handleEdit(item)} className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-black transition-colors">Modify</button>
                                                <button onClick={() => handleHapus(item.id_pelanggan)} className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-200 hover:text-orange-600 transition-colors">Delete</button>
                                            </div>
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
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-ping"></div>
                        Client Data Index — {filteredData.length} Shown
                    </div>
                </div>
            </div>
        </div>
    );
}