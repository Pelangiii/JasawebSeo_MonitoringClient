'use client';

import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import { useRouter } from 'next/navigation';
import { Globe, CheckCircle, Clock, AlertTriangle, ExternalLink, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [data, setData] = useState<any>({
    stats: {
      totalWebsites: 0,
      totalLunas: 0,
      totalPending: 0,
      totalExpired: 0,
    },
    upcomingExpired: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/dashboard')
      .then((res) => res.json())
      .then((resData) => {
        if (resData.stats) {
          setData(resData);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />
      <main className="ml-64 flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Dashboard Ringkasan</h1>
          <p className="text-sm text-gray-500">Pantau status domain, hosting, dan tagihan client kamu secara real-time.</p>
        </div>

        {/* Card Ringkasan Statistik */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {/* Total Website */}
          <div className="bg-white p-5 rounded-xl border shadow-sm flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
              <Globe size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Total Website</p>
              <h3 className="text-2xl font-bold text-gray-800">{loading ? '...' : data.stats.totalWebsites}</h3>
            </div>
          </div>

          {/* Lunas */}
          <div className="bg-white p-5 rounded-xl border shadow-sm flex items-center gap-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-lg">
              <CheckCircle size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Lunas</p>
              <h3 className="text-2xl font-bold text-gray-800">{loading ? '...' : data.stats.totalLunas}</h3>
            </div>
          </div>

          {/* Pending */}
          <div className="bg-white p-5 rounded-xl border shadow-sm flex items-center gap-4">
            <div className="p-3 bg-yellow-100 text-yellow-600 rounded-lg">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Pending</p>
              <h3 className="text-2xl font-bold text-gray-800">{loading ? '...' : data.stats.totalPending}</h3>
            </div>
          </div>

          {/* Expired */}
          <div className="bg-white p-5 rounded-xl border shadow-sm flex items-center gap-4">
            <div className="p-3 bg-red-100 text-red-600 rounded-lg">
              <AlertTriangle size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Expired</p>
              <h3 className="text-2xl font-bold text-gray-800">{loading ? '...' : data.stats.totalExpired}</h3>
            </div>
          </div>
        </div>

        {/* Tabel Website Mendekati Tanggal Expired */}
        <div className="bg-white rounded-xl border shadow-sm p-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-lg font-bold text-gray-800">Segera Masa Tenggang / Expired</h2>
              <p className="text-xs text-gray-500">Daftar website yang masa aktifnya perlu dicek terlebih dahulu.</p>
            </div>
            <Link
              href="/websites"
              className="text-sm font-medium text-orange-600 hover:text-orange-700 flex items-center gap-1"
            >
              Lihat Semua <ExternalLink size={14} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 text-gray-600 text-xs font-semibold uppercase">
                <tr>
                  <th className="p-3 border-b">Client</th>
                  <th className="p-3 border-b">Domain</th>
                  <th className="p-3 border-b">Tgl Expired</th>
                  <th className="p-3 border-b">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y text-sm">
                {loading ? (
                  <tr>
                    <td colSpan={4} className="p-4 text-center text-gray-500">
                      Memuat data...
                    </td>
                  </tr>
                ) : data.upcomingExpired.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-4 text-center text-gray-500">
                      Tidak ada data website.
                    </td>
                  </tr>
                ) : (
                  data.upcomingExpired.map((item: any) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="p-3 font-medium text-gray-800">{item.company_name}</td>
                      <td className="p-3 text-blue-600 font-mono text-xs">{item.domain_name}</td>
                      <td className="p-3 text-gray-600 flex items-center gap-1.5">
                        <Calendar size={14} className="text-gray-400" />
                        {new Date(item.expiration_date).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </td>
                      <td className="p-3">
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
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}