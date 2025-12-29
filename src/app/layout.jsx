import './globals.css';
import Header from './components/header';
import Footer from './components/footer';

export const metadata = {
    title: 'Aplikasi Kasir & Admin',
    description: 'Sistem Informasi Penjualan',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body style={{
                margin: 0,
                padding: 0,
                fontFamily: 'sans-serif',
                background: '#f3f4f6',
                display: 'flex',             // <--- Tambahkan ini
                flexDirection: 'column',    // <--- Tambahkan ini
                minHeight: '100vh'          // <--- Tambahkan ini agar tinggi minimal se-layar
            }}>

                <Header />

                {/* Tambahkan flex: 1 pada main agar dia 'mendorong' footer ke bawah */}
                <main style={{ flex: 1, paddingBottom: '2rem' }}>
                    {children}
                </main>

                <Footer /> {/* <--- 2. Pasang Footer di sini */}

            </body>
        </html>
    );
}