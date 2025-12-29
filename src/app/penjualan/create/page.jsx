'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/axios';

export default function KasirPage() {
  const router = useRouter();
  const barcodeInputRef = useRef(null); // Ref untuk auto-focus input barcode

  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [cart, setCart] = useState([]);

  const [barcodeInput, setBarcodeInput] = useState(''); // State baru untuk barcode
  const [selectedProduct, setSelectedProduct] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [qty, setQty] = useState(1);

  const [bayar, setBayar] = useState('');
  const [metode, setMetode] = useState('cash');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resProduk = await api.get('/produk');
        setProducts(resProduk.data);
        const resPelanggan = await api.get('/pelanggan');
        setCustomers(resPelanggan.data);
      } catch (err) {
        console.error("Gagal ambil data:", err);
      }
    };
    fetchData();
    // Auto-focus ke input barcode saat halaman dimuat
    if (barcodeInputRef.current) barcodeInputRef.current.focus();
  }, []);

  // --- FUNGSI SCAN BARCODE ---
  const handleBarcodeScan = (e) => {
    e.preventDefault();
    if (!barcodeInput) return;

    // Cari produk berdasarkan field 'barcode' atau 'kode_produk' di database
    const foundProduct = products.find(p => p.barcode === barcodeInput || p.kode_produk === barcodeInput);

    if (foundProduct) {
      if (foundProduct.stok <= 0) {
        alert(`Sistem: Produk ${foundProduct.nama_produk} kehabisan stok.`);
      } else {
        // Masukkan ke keranjang dengan qty 1 secara otomatis
        processAddToCart(foundProduct, 1);
      }
    } else {
      alert("Sistem: Barcode tidak terdaftar di database.");
    }
    setBarcodeInput(''); // Reset input agar siap scan barang berikutnya
  };

  const grandTotal = cart.reduce((total, item) => total + item.subtotal, 0);
  const kembalian = bayar ? parseInt(bayar) - grandTotal : 0;

  useEffect(() => {
    if (metode !== 'cash') {
      setBayar(grandTotal);
    } else {
      setBayar('');
    }
  }, [metode, grandTotal]);

  // Fungsi internal untuk memproses tambah ke keranjang
  const processAddToCart = (produkAsli, volume) => {
    const existingItem = cart.find(item => item.id_produk == produkAsli.id_produk);
    const currentQty = existingItem ? existingItem.qty : 0;

    if (produkAsli.stok < (parseInt(volume) + currentQty)) {
      return alert(`Sistem: Defisit stok terpantau. Sisa: ${produkAsli.stok}`);
    }

    const subtotal = produkAsli.harga_jual * volume;

    if (existingItem) {
      const updatedCart = cart.map(item =>
        item.id_produk == produkAsli.id_produk
          ? { ...item, qty: item.qty + parseInt(volume), subtotal: item.subtotal + subtotal }
          : item
      );
      setCart(updatedCart);
    } else {
      const newItem = {
        id_produk: produkAsli.id_produk,
        nama_produk: produkAsli.nama_produk,
        harga: produkAsli.harga_jual,
        qty: parseInt(volume),
        subtotal: subtotal
      };
      setCart([...cart, newItem]);
    }
  };

  const addToCartManual = () => {
    if (!selectedProduct) return alert('Sistem: Silakan pilih entitas produk.');
    const produk = products.find(p => p.id_produk == selectedProduct);
    processAddToCart(produk, qty);
    setSelectedProduct('');
    setQty(1);
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return alert('Sistem: Keranjang verifikasi kosong.');
    if (parseInt(bayar) < grandTotal) return alert('Sistem: Nominal bayar tidak mencukupi.');

    if (!confirm(`Otorisasi transaksi via ${metode.toUpperCase()}?`)) return;

    setLoading(true);
    try {
      const payload = {
        items: cart,
        total_harga: grandTotal,
        bayar: parseInt(bayar),
        kembalian: kembalian,
        id_pelanggan: selectedCustomer ? selectedCustomer : null,
        metode: metode
      };

      const res = await api.post('/penjualan', payload);
      alert(`✅ Otorisasi Berhasil!\nRef Nota: ${res.data.no_nota}`);
      router.push('/admin/penjualan');
    } catch (error) {
      console.error(error);
      alert('❌ Error: Gagal memproses transaksi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] p-8 md:p-12 text-slate-900 font-sans tracking-tight selection:bg-orange-100">
      <div className="max-w-7xl mx-auto">

        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-slate-200 pb-10">
          <div>
            <button onClick={() => router.push('/')} className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-400 hover:text-orange-600 transition-colors mb-4 block">
              Return to Main
            </button>
            <h1 className="text-6xl font-extralight tracking-tighter text-slate-900 leading-none uppercase">
              Checkout <span className="font-bold text-orange-600">Terminal</span>
            </h1>
          </div>
          <div className="text-right space-y-4">
            {/* INPUT BARCODE HIDDEN/MINIMALIST */}
            <form onSubmit={handleBarcodeScan} className="relative">
              <input
                ref={barcodeInputRef}
                type="text"
                value={barcodeInput}
                onChange={(e) => setBarcodeInput(e.target.value)}
                placeholder="READY TO SCAN..."
                className="bg-slate-100 border-none px-6 py-3 rounded-full text-[10px] font-black tracking-[0.3em] uppercase focus:ring-2 focus:ring-orange-500 outline-none w-64 placeholder:text-slate-300"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-20">📡</div>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          <div className="lg:col-span-2 space-y-10">
            {/* MANUAL ENTRY */}
            <div className="bg-white p-10 border border-slate-100 shadow-sm space-y-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">
                  <div className="h-1 w-8 bg-orange-500 rounded-full"></div>
                  Manual Entry Lookup
                </div>
                <div className="text-[9px] font-bold text-slate-300 uppercase tracking-widest italic">Shortcut: Alt+S to focus scanner</div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Client Identification</label>
                  <select
                    value={selectedCustomer}
                    onChange={(e) => setSelectedCustomer(e.target.value)}
                    className="w-full border-b-2 border-slate-100 py-2 focus:border-orange-500 outline-none transition-all text-sm font-bold uppercase tracking-widest bg-transparent cursor-pointer"
                  >
                    <option value="">Guest / Walk-In</option>
                    {customers.map(c => (
                      <option key={c.id_pelanggan} value={c.id_pelanggan}>
                        {c.nama_pelanggan} — {c.tipe}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  <div className="col-span-3 space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Product Search</label>
                    <select
                      value={selectedProduct}
                      onChange={(e) => setSelectedProduct(e.target.value)}
                      className="w-full border-b-2 border-slate-100 py-2 focus:border-orange-500 outline-none transition-all text-sm font-bold uppercase tracking-widest bg-transparent cursor-pointer"
                    >
                      <option value="">Select Item</option>
                      {products.map(p => (
                        <option key={p.id_produk} value={p.id_produk} disabled={p.stok <= 0}>
                          {p.nama_produk} (Avail: {p.stok})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1 text-center">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Vol</label>
                    <input
                      type="number"
                      value={qty}
                      onChange={(e) => setQty(e.target.value)}
                      className="w-full border-b-2 border-slate-100 py-2 focus:border-orange-500 outline-none text-center text-sm font-bold"
                      min="1"
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={addToCartManual}
                className="w-full border-2 border-slate-900 py-3 text-[11px] font-black uppercase tracking-[0.3em] hover:bg-slate-900 hover:text-white transition-all duration-300"
              >
                Insert to Cart
              </button>
            </div>

            {/* Tabel Keranjang */}
            <div className="bg-white border border-slate-100 shadow-sm overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-slate-900 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">
                    <th className="p-8">Description</th>
                    <th className="p-8 text-right">Unit Price</th>
                    <th className="p-8 text-center">Qty</th>
                    <th className="p-8 text-right">Subtotal</th>
                    <th className="p-8 text-center">Ops</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {cart.length === 0 ? (
                    <tr><td colSpan="5" className="p-24 text-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-300">Terminal cart is empty</td></tr>
                  ) : (
                    cart.map((item, idx) => (
                      <tr key={idx} className="group hover:bg-slate-50 transition-colors">
                        <td className="p-8 font-bold text-slate-900 uppercase tracking-tight">{item.nama_produk}</td>
                        <td className="p-8 text-right font-medium text-slate-500">{item.harga.toLocaleString()}</td>
                        <td className="p-8 text-center font-black text-slate-900">{item.qty}</td>
                        <td className="p-8 text-right font-black text-orange-600 text-lg tracking-tighter">Rp {item.subtotal.toLocaleString()}</td>
                        <td className="p-8 text-center">
                          <button onClick={() => setCart(cart.filter((_, i) => i !== idx))} className="text-slate-300 hover:text-red-600 transition-colors">✕</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* KOLOM KANAN: FINANCIAL SUMMARY */}
          <div className="space-y-10">
            <div className="bg-slate-900 p-12 text-white shadow-2xl shadow-slate-200 space-y-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full -mr-16 -mt-16"></div>

              <div>
                <div className="text-[10px] font-bold opacity-40 uppercase tracking-[0.5em] mb-4">Payment Method</div>
                <select
                  value={metode}
                  onChange={(e) => setMetode(e.target.value)}
                  className="w-full bg-slate-800 border-none py-4 px-6 rounded text-[11px] font-black uppercase tracking-[0.3em] text-orange-500 focus:ring-1 focus:ring-orange-500 outline-none cursor-pointer"
                >
                  <option value="cash">Financial / Cash</option>
                  <option value="qris">Digital / QRIS</option>
                  <option value="transfer">Bank Transfer</option>
                  <option value="debit">Card / Debit</option>
                </select>
              </div>

              <div className="border-t border-slate-800 pt-10">
                <div className="text-[10px] font-bold opacity-40 uppercase tracking-[0.5em] mb-2">Grand Total</div>
                <div className="text-5xl font-black tracking-tighter text-orange-500">
                  Rp {grandTotal.toLocaleString()}
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold opacity-40 uppercase tracking-[0.5em] block">Credit Amount</label>
                  <input
                    type="number"
                    value={bayar}
                    readOnly={metode !== 'cash'}
                    onChange={(e) => setBayar(e.target.value)}
                    className={`w-full bg-transparent border-b-2 border-slate-800 py-2 text-2xl font-light outline-none focus:border-orange-500 transition-all ${metode !== 'cash' ? 'text-slate-600' : 'text-white'}`}
                    placeholder="0"
                  />
                </div>

                <div className="flex justify-between items-end border-t border-slate-800 pt-6">
                  <span className="text-[10px] font-bold opacity-40 uppercase tracking-[0.5em]">Change Due</span>
                  <span className={`text-xl font-bold ${kembalian < 0 ? 'text-red-500' : 'text-green-500'}`}>
                    Rp {kembalian.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={loading || cart.length === 0}
                className="w-full bg-orange-600 text-white py-5 text-[11px] font-black uppercase tracking-[0.4em] hover:bg-white hover:text-slate-900 transition-all duration-500 shadow-xl disabled:opacity-20 active:scale-95"
              >
                {loading ? 'Authenticating...' : 'Authorize Transaction'}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}