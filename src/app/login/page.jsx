'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const router = useRouter();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('http://localhost:8000/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            });

            const data = await res.json();

            if (res.ok && data.success) {
                const role = data.user.role;
                localStorage.setItem('user_role', role);
                localStorage.setItem('user_name', data.user.name);

                if (role === 'admin') {
                    router.push('/admin/dashboard');
                } else if (role === 'kasir') {
                    router.push('/penjualan/create');
                } else {
                    router.push('/');
                }
            } else {
                setError(data.message || 'Authentication failed');
            }
        } catch (err) {
            setError('System offline. Please check server connection.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#fafafa] flex items-center justify-center p-6 font-sans selection:bg-orange-100">
            <div className="w-full max-w-[400px]">

                {/* BRANDING SECTION */}
                <div className="text-center mb-12">
                    <div className="flex justify-center items-center gap-2 mb-4">
                        <div className="h-1 w-8 bg-orange-500 rounded-full"></div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-orange-600">
                            BangunMart Core
                        </span>
                    </div>
                    <h1 className="text-4xl font-extralight tracking-tighter text-slate-900 uppercase">
                        System <span className="font-bold">Access</span>
                    </h1>
                    <p className="text-slate-400 text-xs font-medium mt-3 tracking-widest uppercase">
                        Internal Management Environment
                    </p>
                </div>

                {/* LOGIN CARD */}
                <div className="bg-white border border-slate-100 p-10 shadow-xl shadow-slate-200/50">
                    <form onSubmit={handleLogin} className="space-y-6">

                        {error && (
                            <div className="text-[10px] font-bold text-red-600 bg-red-50 p-3 text-center uppercase tracking-widest border border-red-100">
                                {error}
                            </div>
                        )}

                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                                Username
                            </label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full border-b-2 border-slate-100 py-3 focus:border-orange-500 outline-none transition-all text-sm font-medium tracking-tight text-slate-800"
                                placeholder="Enter credentials"
                                required
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                                Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full border-b-2 border-slate-100 py-3 focus:border-orange-500 outline-none transition-all text-sm font-medium tracking-tight text-slate-800"
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-slate-900 text-white py-4 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-orange-600 transition-all duration-300 shadow-lg shadow-slate-200 active:scale-[0.98] disabled:opacity-50"
                        >
                            {loading ? 'Authenticating...' : 'Authorize Access'}
                        </button>
                    </form>
                </div>

                {/* FOOTER INFO */}
                <div className="mt-12 text-center">
                    <div className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">
                        Handcrafted by @mardanaputra &copy; 2025
                    </div>
                </div>

            </div>
        </div>
    );
}