import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
    cart: [],

    // Menambah barang ke keranjang
    addToCart: (produk) => set((state) => {
        // Cek apakah barang sudah ada di keranjang
        const existing = state.cart.find((item) => item.id_produk === produk.id_produk);

        if (existing) {
            // Cek stok (sederhana)
            if (existing.qty + 1 > produk.stok) {
                alert("Stok tidak cukup!");
                return state; // Tidak ada perubahan jika stok habis
            }
            // Jika ada, tambah quantity-nya saja
            return {
                cart: state.cart.map((item) =>
                    item.id_produk === produk.id_produk ? {...item, qty: item.qty + 1 } : item
                ),
            };
        }
        // Jika belum ada, masukkan sebagai item baru
        return { cart: [...state.cart, {...produk, qty: 1 }] };
    }),

    // Menghapus barang dari keranjang
    removeFromCart: (id) => set((state) => ({
        cart: state.cart.filter((item) => item.id_produk !== id)
    })),

    // Kosongkan keranjang (setelah bayar sukses)
    resetCart: () => set({ cart: [] }),

    // Hitung total harga
    total: () => get().cart.reduce((sum, item) => sum + (item.harga_jual * item.qty), 0),
}));