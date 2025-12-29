'use client';
import Link from 'next/link';

export default function Home() {
  const menuItems = [
    { title: 'Kasir POS', desc: 'Transaksi penjualan baru & potong stok.', path: '/penjualan/create', ref: 'POS-01', highlight: true },
    { title: 'Data Produk', desc: 'Manajemen inventaris, harga, & satuan.', path: '/admin/produk', ref: 'INV-02' },
    { title: 'Laporan Penjualan', desc: 'Analisa omset harian & statistik toko.', path: '/admin/laporan', ref: 'REP-03' },
    { title: 'Manajemen Supplier', desc: 'Database distributor & kontak pemasok.', path: '/admin/supplier', ref: 'SUP-04' },
    { title: 'Kategori Barang', desc: 'Pengelompokan jenis produk toko.', path: '/admin/kategori', ref: 'CAT-05' },
    { title: 'Database Pelanggan', desc: 'Kelola data member & riwayat customer.', path: '/admin/pelanggan', ref: 'CUS-06' },
    { title: 'Satuan Barang', desc: 'Satuan barang produk toko.', path: '/admin/satuan', ref: 'UNT-07' },
    { title: 'Riwayat Transaksi', desc: 'Manajemen transaksi harian toko.', path: '/admin/penjualan', ref: 'HIS-08' },
  ];

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col items-center justify-center p-8 md:p-16 font-sans selection:bg-orange-100 selection:text-orange-900">

      {/* HEADER SECTION */}
      <div className="text-center mb-20 max-w-2xl">
        <div className="flex justify-center items-center gap-2 mb-4">
          <div className="h-1 w-8 bg-orange-500 rounded-full"></div>
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-orange-600">
            Enterprise System
          </span>
        </div>
        <h1 className="text-6xl font-extralight tracking-tighter text-slate-900 uppercase leading-none mb-6">
          Bangun <span className="font-bold text-orange-600">Mart</span>
        </h1>
        <p className="text-slate-500 font-medium tracking-tight text-lg">
          Sistem Informasi Manajemen Supermarket Bahan Bangunan Modern.
        </p>
      </div>

      {/* MENU GRID SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full">
        {menuItems.map((item, index) => (
          <Link href={item.path} key={index} className="group">
            <div className={`p-10 border transition-all duration-300 group-hover:-translate-y-1 group-active:scale-[0.98] h-full flex flex-col shadow-sm
              ${item.highlight
                ? 'bg-orange-600 border-orange-700 shadow-orange-200 group-hover:shadow-orange-300'
                : 'bg-white border-slate-100 group-hover:shadow-xl group-hover:shadow-orange-100/50'
              }`}>

              <div className={`text-[10px] font-bold mb-8 tracking-widest transition-colors
                ${item.highlight ? 'text-orange-200 group-hover:text-white' : 'text-orange-300 group-hover:text-orange-500'}`}>
                {item.ref}
              </div>

              <h2 className={`text-xl font-light tracking-tight mb-3 transition-colors
                ${item.highlight ? 'text-white' : 'text-slate-800 group-hover:text-slate-900'}`}>
                {item.title.split(' ')[0]} <span className="font-bold">{item.title.split(' ').slice(1).join(' ')}</span>
              </h2>

              <p className={`text-sm font-medium leading-relaxed
                ${item.highlight ? 'text-orange-100' : 'text-slate-400'}`}>
                {item.desc}
              </p>

              <div className={`mt-8 h-[2px] transition-all duration-500
                ${item.highlight
                  ? 'w-16 bg-white group-hover:w-24'
                  : 'w-8 bg-slate-100 group-hover:w-16 group-hover:bg-orange-500'}`}>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* FOOTER SECTION */}
      <div className="mt-20 text-center border-t border-slate-200 pt-10 w-full max-w-6xl">
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">
          UAS Pemrograman Basis Data — <span className="text-slate-900">BangunMart Project v1.0.25</span>
        </div>
      </div>

    </div>
  );
}