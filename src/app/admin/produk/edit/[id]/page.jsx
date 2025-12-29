'use client';
import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/axios';

export default function EditProduk({ params }) {
    const router = useRouter();
    const { id } = use(params);
    const [loading, setLoading] = useState(false);

    // State Form
    const [formData, setFormData] = useState({
        nama_produk: '',
        id_kategori: '',
        id_satuan: '',
        harga_jual: '',
        stok: ''
    });

    // 1. Ambil Data Lama
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get(`/produk/${id}`);
                setFormData(response.data);
            } catch (error) {
                alert('Sistem: Gagal memuat data referensi produk.');
                router.push('/admin/produk');
            }
        };
        fetchData();
    }, [id, router]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // 2. Handle Update
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await api.put(`/produk/${id}`, formData);
            alert('Sistem: Data produk berhasil diperbarui.');
            router.push('/admin/produk');
        } catch (error) {
            console.error('Error:', error);
            alert('Sistem: Terjadi kesalahan saat sinkronisasi data.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#fafafa] flex items-center justify-center p-6 font-sans selection:bg-orange-100">
            <div className="bg-white border border-slate-100 p-12 shadow-xl shadow-slate-200/50 w-full max-w-2xl">

                {/* HEADER SECTION */}
                <div className="mb-12 border-b border-slate-100 pb-8 text-center md:text-left">
                    <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
                        <div className="h-1 w-8 bg-orange-500 rounded-full"></div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-orange-600">
                            Inventory Management
                        </span>
                    </div>
                    <h1 className="text-4xl font-extralight tracking-tighter text-slate-900 uppercase leading-none">
                        Modify <span className="font-bold text-orange-600">Inventory Item</span>
                    </h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-10">

                    {/* Nama Produk */}
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Nomenclature Update</label>
                        <input
                            type="text"
                            name="nama_produk"
                            value={formData.nama_produk}
                            required
                            className="w-full border-b-2 border-slate-100 py-3 focus:border-orange-500 outline-none transition-all text-lg font-light tracking-tight text-slate-800"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {/* Kategori */}
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Classification</label>
                            <select
                                name="id_kategori"
                                value={formData.id_kategori}
                                className="w-full border-b-2 border-slate-100 py-3 focus:border-orange-500 outline-none transition-all text-sm font-bold text-slate-600 bg-transparent uppercase tracking-wider cursor-pointer"
                                onChange={handleChange}
                            >
                                <option value="1">Semen</option>
                                <option value="2">Cat</option>
                                <option value="3">Paku</option>
                            </select>
                        </div>

                        {/* Satuan */}
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Measurement Unit</label>
                            <select
                                name="id_satuan"
                                value={formData.id_satuan}
                                className="w-full border-b-2 border-slate-100 py-3 focus:border-orange-500 outline-none transition-all text-sm font-bold text-slate-600 bg-transparent uppercase tracking-wider cursor-pointer"
                                onChange={handleChange}
                            >
                                <option value="1">Sak</option>
                                <option value="2">Kaleng</option>
                                <option value="3">Dus</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {/* Harga */}
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Retail Price (IDR)</label>
                            <input
                                type="number"
                                name="harga_jual"
                                value={formData.harga_jual}
                                required
                                className="w-full border-b-2 border-slate-100 py-3 focus:border-orange-500 outline-none transition-all text-xl font-bold tracking-tight text-slate-900"
                                onChange={handleChange}
                            />
                        </div>

                        {/* Stok */}
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Adjust Inventory Count</label>
                            <input
                                type="number"
                                name="stok"
                                value={formData.stok}
                                required
                                className="w-full border-b-2 border-slate-100 py-3 focus:border-orange-500 outline-none transition-all text-xl font-bold tracking-tight text-slate-900"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    {/* Tombol Aksi */}
                    <div className="flex flex-col md:flex-row gap-4 mt-12 pt-8 border-t border-slate-50">
                        <button
                            type="button"
                            onClick={() => router.back()}
                            className="w-full md:w-1/3 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-black transition-colors"
                        >
                            Abort Changes
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full md:w-2/3 py-4 bg-slate-900 text-white text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-orange-600 transition-all duration-300 shadow-xl shadow-slate-200 active:scale-[0.98] disabled:opacity-50"
                        >
                            {loading ? 'Synchronizing...' : 'Commit Updates'}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}