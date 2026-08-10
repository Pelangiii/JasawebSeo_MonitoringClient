// components/Sidebar.tsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { LayoutDashboard, Globe, LogOut } from 'lucide-react';
import Swal from 'sweetalert2';

export default function Sidebar() {
  const router = useRouter();

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: 'Apakah kamu yakin?',
      text: 'Kamu akan keluar dari akun ini!',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Ya, Logout',
      cancelButtonText: 'Batal',
      reverseButtons: true,
    });

    if (result.isConfirmed) {
      // Hapus status login
      localStorage.removeItem('isLoggedIn');

      Swal.fire({
        title: 'Berhasil Logout',
        text: 'Kamu telah keluar dari sistem.',
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
      });

      // Lempar kembali ke halaman login
      router.replace('/login');
    }
  };

  return (
    <aside className="w-64 bg-white border-r h-screen flex flex-col p-4 fixed left-0 top-0 z-20">
      <div className="mb-6 flex items-center justify-center">
        {/* Logo Diperbesar Maksimal */}
        <Link href="/dashboard" className="block w-full text-center">
          <Image 
            src="/favicon.png" 
            alt="Logo" 
            width={280} 
            height={90} 
            className="h-20 w-full object-contain"
            priority
          />
        </Link>
      </div>
      <nav className="flex-1 space-y-2">
        <Link href="/dashboard" className="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-50 text-gray-700 font-medium transition-colors">
          <LayoutDashboard size={20} /> Dashboard
        </Link>
        <Link href="/websites" className="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-50 text-gray-700 font-medium transition-colors">
          <Globe size={20} /> Manajemen Website
        </Link>
      </nav>
      <button 
        onClick={handleLogout}
        className="flex items-center gap-3 p-3 rounded-lg text-red-600 hover:bg-red-50 font-medium w-full text-left transition-colors cursor-pointer"
      >
        <LogOut size={20} /> Logout
      </button>
    </aside>
  );
}