'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function SatuanPage() {
    const router = useRouter();
    const [data, setData] = useState([]);
    const [input, setInput] = useState('');
    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(true);

    // AMBIL DATA
    async function fetchData() {
        try {
            const res = await fetch('http://localhost:8000/api/satuan');
            if (res.ok) setData(await res.json());
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    }

    useEffect(() => { fetchData(); }, []);

    // --- LOGIKA SEARCH (PENCARIAN LIVE) ---
    const filteredData = data.filter((item) =>
        item.nama_satuan.toLowerCase().includes(input.toLowerCase())
    );

    // SIMPAN (CREATE / UPDATE)
    async function handleSimpan(e) {
        e.preventDefault();
        if (!input) return;

        const method = editId ? 'PUT' : 'POST';
        const url = editId
            ? `http://localhost:8000/api/satuan/${editId}`
            : 'http://localhost:8000/api/satuan';

        try {
            const res = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nama_satuan: input })
            });

            if (res.ok) {
                setInput('');
                setEditId(null);
                fetchData();
            }
        } catch (error) {
            console.error("Gagal sinkronisasi data:", error);
        }
    }

    // HAPUS
    async function handleHapus(id) {
        if (confirm('Sistem: Konfirmasi penghapusan unit satuan secara permanen?')) {
            try {
                const res = await fetch(`http://localhost:8000/api/satuan/${id}`, { method: 'DELETE' });
                if (res.ok) fetchData();
            } catch (error) {
                console.error("Gagal menghapus record:", error);
            }
        }
    }

    function handleEdit(item) {
        setInput(item.nama_satuan);
        setEditId(item.id_satuan);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function batalEdit() {
        setInput('');
        setEditId(null);
    }

    return (
        <div className="min-h-screen bg-[#fafafa] p-8 md:p-16 text-slate-900 font-sans selection:bg-orange-100 tracking-tight">
            <div className="max-w-4xl mx-auto">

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
                            Measurement <span className="font-bold text-orange-600">Units</span>
                        </h1>
                    </div>
                </div>

                {/* INPUT & SEARCH SECTION */}
                <div className="bg-white p-10 shadow-sm border border-slate-100 mb-16">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="h-1 w-8 bg-orange-500 rounded-full"></div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">
                            {editId ? 'Registry Modification' : 'Live Search & New Entry'}
                        </span>
                    </div>

                    <form onSubmit={handleSimpan} className="flex flex-col md:flex-row gap-6 items-end">
                        <div className="flex-1 w-full space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Unit Nomenclature</label>
                            <input
                                type="text"
                                placeholder="e.g. Pcs, Kilogram, Sak..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                className="w-full border-b-2 border-slate-100 py-2 focus:border-orange-500 outline-none transition-all text-xl font-light placeholder:text-slate-200"
                            />
                        </div>
                        <div className="flex gap-4 w-full md:w-auto">
                            {editId ? (
                                <>
                                    <button type="button" onClick={batalEdit} className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-black transition-colors">Abort</button>
                                    <button type="submit" className="flex-1 md:flex-none bg-slate-900 text-white px-10 py-4 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-orange-600 transition-all shadow-xl">Update</button>
                                </>
                            ) : (
                                <button
                                    type="submit"
                                    disabled={!input}
                                    className="flex-1 md:flex-none bg-slate-900 text-white px-10 py-4 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-orange-600 transition-all duration-300 shadow-xl disabled:opacity-30"
                                >
                                    Execute Save
                                </button>
                            )}
                        </div>
                    </form>
                    {!editId && input && (
                        <p className="mt-4 text-[9px] font-bold text-orange-400 uppercase tracking-widest animate-pulse">
                            Filtering units for: "{input}" — Press Enter to commit new unit.
                        </p>
                    )}
                </div>

                {/* TABLE SECTION */}
                <div className="bg-white shadow-sm border border-slate-100 overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b-2 border-slate-900 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">
                                <th className="p-8">Unit ID</th>
                                <th className="p-8">Unit Designation</th>
                                <th className="p-8 text-right">Operations</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {loading ? (
                                <tr><td colSpan="3" className="p-24 text-center text-[10px] font-bold uppercase tracking-[0.5em] text-orange-300 animate-pulse">Synchronizing Units...</td></tr>
                            ) : filteredData.length === 0 ? (
                                <tr><td colSpan="3" className="p-24 text-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-300">Null result. No units found.</td></tr>
                            ) : (
                                filteredData.map((item) => (
                                    <tr key={item.id_satuan} className="group hover:bg-slate-50 transition-colors">
                                        <td className="p-8 text-[11px] font-bold text-slate-300 uppercase tracking-widest group-hover:text-slate-900 transition-colors">#{item.id_satuan}</td>
                                        <td className="p-8">
                                            <div className="font-bold text-lg text-slate-900 uppercase tracking-tight leading-none group-hover:text-orange-600 transition-colors">
                                                {item.nama_satuan}
                                            </div>
                                        </td>
                                        <td className="p-8 text-right">
                                            <div className="flex justify-end gap-10">
                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-black transition-colors"
                                                >
                                                    Modify
                                                </button>
                                                <button
                                                    onClick={() => handleHapus(item.id_satuan)}
                                                    className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-200 hover:text-orange-600 transition-colors"
                                                >
                                                    Purge
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* FOOTER SYSTEM INFO */}
                <div className="mt-20 flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 pt-8 border-t border-slate-100">
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                        Metric System Online — {filteredData.length} Units Indexed
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-ping"></div>
                        Live Ledger Sync
                    </div>
                </div>
            </div>
        </div>
    );
}