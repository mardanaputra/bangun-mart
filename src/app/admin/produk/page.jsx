'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ProdukPage() {
    const router = useRouter();

    // STATE DATA
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    // STATE FILTER
    const [searchName, setSearchName] = useState('');
    const [filterCategory, setFilterCategory] = useState('');

    useEffect(() => {
        async function fetchAllData() {
            try {
                const resProd = await fetch('http://localhost:8000/api/produk');
                const dataProd = await resProd.json();
                setProducts(dataProd);

                const resCat = await fetch('http://localhost:8000/api/kategori');
                const dataCat = await resCat.json();
                setCategories(dataCat);

                setLoading(false);
            } catch (err) {
                console.error("Gagal ambil data", err);
            }
        }
        fetchAllData();
    }, []);

    const filteredData = products.filter((item) => {
        const matchName = item.nama_produk.toLowerCase().includes(searchName.toLowerCase()) ||
            (item.kode_produk && item.kode_produk.toLowerCase().includes(searchName.toLowerCase()));
        const matchCategory = filterCategory === '' || item.nama_kategori === filterCategory;
        return matchName && matchCategory;
    });

    async function handleHapus(id) {
        if (confirm('Sistem: Konfirmasi penghapusan produk?')) {
            await fetch(`http://localhost:8000/api/produk/${id}`, { method: 'DELETE' });
            const newProducts = products.filter(p => p.id_produk !== id);
            setProducts(newProducts);
        }
    }

    return (
        <div className="min-h-screen bg-[#fafafa] p-8 md:p-16 text-slate-900 font-sans selection:bg-orange-100">
            <div className="max-w-7xl mx-auto">

                {/* HEADER SECTION */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-slate-200 pb-10">
                    <div>
                        <button
                            onClick={() => router.push('/admin/dashboard')}
                            className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 hover:text-orange-600 transition-colors mb-4 block"
                        >
                            Back to Console
                        </button>
                        <h1 className="text-5xl font-light tracking-tighter text-slate-900 uppercase">
                            Product <span className="font-bold text-orange-600">Inventory</span>
                        </h1>
                    </div>
                    <button
                        onClick={() => router.push('/admin/produk/tambah')}
                        className="bg-black text-white px-10 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-orange-600 transition-all duration-300 shadow-lg shadow-slate-200"
                    >
                        Register New Product
                    </button>
                </div>

                {/* FILTER SECTION */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 bg-white p-8 border border-slate-100 shadow-sm">
                    <div className="md:col-span-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-3">Search nomenclature</label>
                        <input
                            type="text"
                            placeholder="Enter product name or code..."
                            value={searchName}
                            onChange={(e) => setSearchName(e.target.value)}
                            className="w-full border-b-2 border-slate-100 py-2 focus:border-orange-500 outline-none transition-all text-sm font-medium tracking-tight"
                        />
                    </div>
                    <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-3">Categorization</label>
                        <select
                            value={filterCategory}
                            onChange={(e) => setFilterCategory(e.target.value)}
                            className="w-full border-b-2 border-slate-100 py-2 focus:border-orange-500 outline-none bg-transparent cursor-pointer text-sm font-medium tracking-tight"
                        >
                            <option value="">All Categories</option>
                            {categories.map((cat) => (
                                <option key={cat.id_kategori} value={cat.nama_kategori}>{cat.nama_kategori}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* TABLE SECTION */}
                <div className="bg-white border border-slate-100 shadow-sm overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-900 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                                <th className="p-6">Product Details</th>
                                <th className="p-6">Classification</th>
                                <th className="p-6 text-right">Price (IDR)</th>
                                <th className="p-6 text-center">Availability</th>
                                <th className="p-6 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {loading ? (
                                <tr><td colSpan="5" className="p-20 text-center text-[10px] font-bold uppercase tracking-widest text-slate-300 animate-pulse">Synchronizing Data...</td></tr>
                            ) : filteredData.length === 0 ? (
                                <tr><td colSpan="5" className="p-20 text-center text-[10px] font-bold uppercase tracking-widest text-slate-400">No matching records found.</td></tr>
                            ) : (
                                filteredData.map((item) => (
                                    <tr key={item.id_produk} className="hover:bg-slate-50 transition-colors group">
                                        <td className="p-6">
                                            <div className="font-bold text-slate-900 uppercase tracking-tight">{item.nama_produk}</div>
                                            <div className="text-[9px] font-bold text-slate-300 mt-1 uppercase tracking-widest group-hover:text-orange-400 transition-colors">ID: {item.id_produk}</div>
                                        </td>
                                        <td className="p-6 text-xs font-bold text-slate-500 uppercase tracking-wider">
                                            {item.nama_kategori || 'UNCATEGORIZED'}
                                        </td>
                                        <td className="p-6 text-right font-medium text-slate-900">
                                            {Number(item.harga_jual).toLocaleString('id-ID')}
                                        </td>
                                        <td className="p-6 text-center">
                                            {item.stok <= 5 ? (
                                                <div className="inline-block border-l-2 border-orange-500 pl-2 text-left">
                                                    <span className="text-sm font-black text-orange-600 leading-none block">{item.stok}</span>
                                                    <span className="text-[8px] font-bold text-orange-400 uppercase tracking-widest">Low Stock</span>
                                                </div>
                                            ) : (
                                                <span className="text-sm font-bold text-slate-900">{item.stok}</span>
                                            )}
                                        </td>
                                        <td className="p-6 text-right">
                                            <div className="flex justify-end gap-6">
                                                <button
                                                    onClick={() => router.push(`/admin/produk/edit/${item.id_produk}`)}
                                                    className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-black transition-colors"
                                                >
                                                    Modify
                                                </button>
                                                <button
                                                    onClick={() => handleHapus(item.id_produk)}
                                                    className="text-[10px] font-bold uppercase tracking-widest text-slate-300 hover:text-orange-600 transition-colors"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* FOOTER STATS */}
                <div className="mt-12 flex justify-between items-center text-[9px] font-bold uppercase tracking-[0.3em] text-slate-300">
                    <div>Showing {filteredData.length} records in database</div>
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                        Inventory Sync Active
                    </div>
                </div>
            </div>
        </div>
    );
}