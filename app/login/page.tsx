// app/login/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Swal from 'sweetalert2';

export default function LoginPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  // 🌟 SET EMAIL & PASSWORD TETAP DI SINI
  const DUMMY_EMAIL = 'admin@jasawebseo.com'; // Ubah sesuai email kamu
  const DUMMY_PASSWORD = 'admin123';           // Ubah sesuai password kamu

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // Validasi apakah input sesuai dengan akun tetap
    if (email === DUMMY_EMAIL && password === DUMMY_PASSWORD) {
      localStorage.setItem('isLoggedIn', 'true');

      Swal.fire({
        title: 'Login Berhasil!',
        text: 'Selamat datang kembali Admin.',
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
      });

      router.push('/dashboard');
    } else {
      Swal.fire({
        title: 'Login Gagal!',
        text: 'Email atau password salah. Coba lagi ya!',
        icon: 'error',
        confirmButtonColor: '#f97316',
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-400/80 flex items-center justify-center p-4">
      {/* Card Container */}
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-4xl w-full grid grid-cols-1 md:grid-cols-2">
        
        {/* Kolom Kiri - Branding Logo */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-12 flex items-center justify-center">
          <Image
            src="/favicon.png"
            alt="JasaWebSEO Logo"
            width={260}
            height={80}
            className="w-48 md:w-64 h-auto object-contain"
            priority
          />
        </div>

        {/* Kolom Kanan - Form Login */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2">
            Welcome Back !!
          </h2>
          <p className="text-sm text-gray-600 mb-6 italic">
            Pantau status website client dan kelola seluruh data dengan mudah melalui dashboard ini.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs text-gray-600 font-medium mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border rounded-md text-sm text-gray-900 focus:outline-orange-500 bg-white"
                placeholder="admin@jasawebseo.com"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-600 font-medium mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded-md text-sm text-gray-900 focus:outline-orange-500 bg-white"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-2.5 rounded-md shadow transition-colors mt-2"
            >
              Login in
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}