'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import { Search, Plus, MessageCircle, Edit, Trash2, Eye, ArrowUpDown, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import Swal from 'sweetalert2';

export default function WebsitesPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [websites, setWebsites] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('expiration_asc');

  // 🌟 1. PROTEKSI ROUTE: Cek status login di localStorage
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
      router.replace('/login');
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  const formatWaNumber = (phone: string) => {
    if (!phone) return '';
    let cleanNumber = phone.replace(/\D/g, '');
    if (cleanNumber.startsWith('0')) {
      cleanNumber = '62' + cleanNumber.slice(1);
    }
    return cleanNumber;
  };

  const fetchWebsites = async (searchQuery = '', sort = 'expiration_asc') => {
    try {
      const res = await fetch(`/api/websites?search=${encodeURIComponent(searchQuery)}&sortBy=${sort}`);
      const data = await res.json();
      if (Array.isArray(data)) {
        setWebsites(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string, companyName: string) => {
    const result = await Swal.fire({
      title: 'Apakah kamu yakin?',
      text: `Data website "${companyName}" akan dihapus secara permanen!`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Ya, Hapus!',
      cancelButtonText: 'Batal',
      reverseButtons: true,
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(`/api/websites/${id}`, { method: 'DELETE' });
        if (res.ok) {
          Swal.fire({
            title: 'Berhasil Dihapus!',
            text: 'Data website telah dihapus dari database.',
            icon: 'success',
            timer: 2000,
            showConfirmButton: false,
          });
          fetchWebsites(search, sortBy);
        } else {
          Swal.fire('Error!', 'Gagal menghapus data website.', 'error');
        }
      } catch (err) {
        console.error(err);
        Swal.fire('Error!', 'Terjadi kesalahan koneksi.', 'error');
      }
    }
  };

  // 🌟 2. Ambil data HANYA jika pengguna sudah terverifikasi (isAuthenticated = true)
  useEffect(() => {
    if (isAuthenticated) {
      fetchWebsites(search, sortBy);
    }
  }, [search, sortBy, isAuthenticated]);

  // 🌟 3. Jangan tampilkan komponen UI apapun jika belum login
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />
      <main className="ml-64 flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Manajemen Website</h1>

        <div className="flex justify-between items-center mb-6 gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="relative w-72">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Cari domain / client..."
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-orange-500 bg-white text-sm text-gray-900"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="relative flex items-center">
              <ArrowUpDown className="absolute left-3 text-gray-400 pointer-events-none" size={16} />
              <select
                className="pl-9 pr-4 py-2 border rounded-lg focus:outline-orange-500 bg-white text-sm font-medium text-gray-900 cursor-pointer"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="expiration_asc">Expired Terdekat</option>
                <option value="expiration_desc">Expired Terjauh</option>
                <option value="company_asc">Nama Client (A - Z)</option>
              </select>
            </div>
          </div>

          <Link
            href="/websites/create"
            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium text-sm transition-colors"
          >
            <Plus size={18} /> Tambah Data Website
          </Link>
        </div>

        <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-100 text-gray-700 font-semibold text-sm">
              <tr>
                <th className="p-4 border-b">Perusahaan / Client</th>
                <th className="p-4 border-b">Domain</th>
                <th className="p-4 border-b">Expired</th>
                <th className="p-4 border-b">Status</th>
                <th className="p-4 border-b">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y text-sm text-gray-900">
              {websites.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-4 text-center text-gray-500">
                    Tidak ada data website yang cocok.
                  </td>
                </tr>
              ) : (
                websites.map((item: any) => {
                  const expDate = new Date(item.expiration_date);
                  const today = new Date();
                  
                  expDate.setHours(0, 0, 0, 0);
                  today.setHours(0, 0, 0, 0);

                  const diffTime = expDate.getTime() - today.getTime();
                  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

                  const isCriticalWarning = diffDays <= 7 && diffDays >= 0;
                  const isExpired = diffDays < 0;

                  return (
                    <tr
                      key={item.id}
                      className={`transition-colors ${
                        isCriticalWarning
                          ? 'bg-red-50/60 hover:bg-red-100/60'
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <td className="p-4 font-medium text-gray-900 flex items-center gap-2">
                        {item.company_name}
                        {isCriticalWarning && (
                          <AlertTriangle size={16} className="text-red-500 animate-bounce" />
                        )}
                      </td>
                      <td className="p-4 text-blue-600 hover:underline">
                        <a href={`https://${item.domain_name}`} target="_blank" rel="noreferrer">
                          {item.domain_name}
                        </a>
                      </td>
                      <td className="p-4 font-medium">
                        <div className="flex flex-col items-start gap-1">
                          <span
                            className={`${
                              isCriticalWarning
                                ? 'text-red-600 font-bold'
                                : isExpired
                                ? 'text-gray-400 line-through'
                                : 'text-gray-700'
                            }`}
                          >
                            {expDate.toLocaleDateString('id-ID')}
                          </span>

                          {isCriticalWarning && (
                            <span className="inline-flex items-center gap-1 text-[11px] bg-red-500 text-white font-bold px-2 py-0.5 rounded-md shadow-sm">
                              {diffDays === 0
                                ? '🚨 Expired Hari Ini!'
                                : `🚨 Expired H-${diffDays} (${diffDays} hari lagi)`}
                            </span>
                          )}

                          {isExpired && (
                            <span className="text-[11px] bg-gray-200 text-gray-600 font-medium px-2 py-0.5 rounded-md">
                              Sudah Expired
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                            item.payment_status === 'Lunas'
                              ? 'bg-green-100 text-green-700'
                              : item.payment_status === 'Pending'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {item.payment_status}
                        </span>
                      </td>
                      <td className="p-4 flex items-center gap-3">
                        <Link
                          href={`/websites/${item.id}`}
                          className="text-gray-500 hover:text-gray-800 p-1 rounded hover:bg-gray-100 transition-colors"
                          title="Lihat Detail"
                        >
                          <Eye size={16} />
                        </Link>

                        <a
                          href={`https://wa.me/${formatWaNumber(
                            item.whatsapp_number
                          )}?text=${encodeURIComponent(
                            `Halo Kak dari ${item.company_name}, mau mengingatkan bahwa masa aktif website/domain ${item.domain_name} akan berakhir pada tanggal ${expDate.toLocaleDateString('id-ID')}. Mohon untuk melakukan perpanjangan ya kak 🙏`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-1 font-medium text-sm p-1.5 rounded transition-colors ${
                            isCriticalWarning
                              ? 'bg-green-600 text-white hover:bg-green-700'
                              : 'text-green-600 hover:underline'
                          }`}
                          title="Chat WA Perpanjangan"
                        >
                          <MessageCircle size={16} /> WA
                        </a>

                        <Link
                          href={`/websites/${item.id}/edit`}
                          className="text-blue-600 hover:text-blue-800 p-1 rounded hover:bg-blue-50 transition-colors"
                          title="Edit Data"
                        >
                          <Edit size={16} />
                        </Link>

                        <button
                          onClick={() => handleDelete(item.id, item.company_name)}
                          className="text-red-600 hover:text-red-800 p-1 rounded hover:bg-red-50 transition-colors"
                          title="Hapus"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}