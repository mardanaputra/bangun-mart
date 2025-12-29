'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function KelolaSupplier() {
    const router = useRouter();
    const [suppliers, setSuppliers] = useState([]);
    const [loading, setLoading] = useState(true);

    // State untuk Form Tambah
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        nama_supplier: '',
        no_hp: '',
        kota: ''
    });

    // 1. AMBIL DATA DARI LARAVEL
    async function fetchSuppliers() {
        try {
            const res = await fetch('http://localhost:8000/api/supplier');
            const data = await res.json();
            setSuppliers(data);
            setLoading(false);
        } catch (err) {
            console.error("Gagal ambil data", err);
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchSuppliers();
    }, []);

    // 2. FUNGSI TAMBAH DATA
    async function handleSimpan(e) {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:8000/api/supplier', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                setShowModal(false);
                setFormData({ nama_supplier: '', no_hp: '', kota: '' });
                fetchSuppliers();
            } else {
                alert("Sistem: Gagal memproses data supplier.");
            }
        } catch (err) {
            alert("Sistem: Error koneksi database.");
        }
    }

    // 3. FUNGSI HAPUS DATA
    async function handleDelete(id) {
        if (!confirm("Sistem: Konfirmasi penghapusan mitra supplier secara permanen?")) return;

        try {
            await fetch(`http://localhost:8000/api/supplier/${id}`, { method: 'DELETE' });
            fetchSuppliers();
        } catch (err) {
            alert("Sistem: Gagal menghapus record.");
        }
    }

    return (
        <div className="min-h-screen bg-[#fafafa] p-8 md:p-16 text-slate-900 font-sans selection:bg-orange-100 selection:text-orange-900 tracking-tight">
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
                            Vendor <span className="font-bold text-orange-600">Database</span>
                        </h1>
                    </div>
                    <button
                        onClick={() => setShowModal(true)}
                        className="bg-slate-900 text-white px-10 py-4 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-orange-600 transition-all duration-300 shadow-xl shadow-slate-200 active:scale-95"
                    >
                        Register New Vendor
                    </button>
                </div>

                {/* TABLE SECTION */}
                <div className="bg-white border border-slate-100 shadow-sm overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b-2 border-slate-900 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">
                                <th className="p-8">Identification</th>
                                <th className="p-8">Company / Store Name</th>
                                <th className="p-8">Contact Channel</th>
                                <th className="p-8">Origin City</th>
                                <th className="p-8 text-right">Operations</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 text-sm">
                            {loading ? (
                                <tr><td colSpan="5" className="p-32 text-center text-[10px] font-bold uppercase tracking-[0.5em] text-orange-300 animate-pulse">Accessing Server...</td></tr>
                            ) : (
                                suppliers.map((item) => (
                                    <tr key={item.id_supplier} className="group hover:bg-slate-50 transition-colors">
                                        <td className="p-8 text-[11px] font-bold text-slate-300 uppercase tracking-widest">#{item.id_supplier}</td>
                                        <td className="p-8 font-bold text-slate-900 uppercase tracking-tight group-hover:text-orange-600 transition-colors">
                                            {item.nama_supplier}
                                        </td>
                                        <td className="p-8 font-medium text-slate-500">{item.no_hp}</td>
                                        <td className="p-8">
                                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest border border-slate-100 px-3 py-1 rounded-full">
                                                {item.kota}
                                            </span>
                                        </td>
                                        <td className="p-8 text-right">
                                            <button
                                                onClick={() => handleDelete(item.id_supplier)}
                                                className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300 hover:text-orange-600 transition-colors"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* FOOTER SYSTEM STATUS */}
                <div className="mt-12 flex justify-between items-center text-[9px] font-bold uppercase tracking-[0.3em] text-slate-300">
                    <div>Authorized Supply Chain Record — {suppliers.length} Entries</div>
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-ping"></div>
                        Live Database Connected
                    </div>
                </div>
            </div>

            {/* MODAL TAMBAH (Minimalist Styles) */}
            {showModal && (
                <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex justify-center items-center p-6">
                    <div className="bg-white p-12 border border-slate-100 shadow-2xl w-full max-w-md">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="h-1 w-8 bg-orange-500 rounded-full"></div>
                            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-orange-600">Entry System</span>
                        </div>
                        <h2 className="text-3xl font-light tracking-tighter text-slate-900 uppercase mb-10">Add <span className="font-bold">Vendor</span></h2>

                        <form onSubmit={handleSimpan} className="space-y-8">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Company Name</label>
                                <input required type="text" className="w-full border-b-2 border-slate-100 py-2 focus:border-orange-500 outline-none transition-all text-sm font-medium"
                                    value={formData.nama_supplier}
                                    onChange={e => setFormData({ ...formData, nama_supplier: e.target.value })}
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Contact (WA/HP)</label>
                                <input required type="text" className="w-full border-b-2 border-slate-100 py-2 focus:border-orange-500 outline-none transition-all text-sm font-medium"
                                    value={formData.no_hp}
                                    onChange={e => setFormData({ ...formData, no_hp: e.target.value })}
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">City of Origin</label>
                                <input required type="text" className="w-full border-b-2 border-slate-100 py-2 focus:border-orange-500 outline-none transition-all text-sm font-medium"
                                    value={formData.kota}
                                    onChange={e => setFormData({ ...formData, kota: e.target.value })}
                                />
                            </div>

                            <div className="flex gap-4 pt-6">
                                <button type="submit" className="flex-1 bg-slate-900 text-white py-4 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-orange-600 transition-all duration-300 shadow-xl">Confirm</button>
                                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-black transition-colors">Abort</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}