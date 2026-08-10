'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import { ArrowLeft, Save, Globe, Building, CreditCard, FileText } from 'lucide-react';
import Link from 'next/link';
import Swal from 'sweetalert2';

export default function EditWebsitePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const id = resolvedParams.id; 
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const [formData, setFormData] = useState({
    company_name: '',
    domain_name: '',
    whatsapp_number: '',
    register_domain: '',
    hosting_package: '',
    domain_price: '',
    hosting_price: '',
    expiration_date: '',
    payment_status: 'Pending',
    notes: '',
  });

  useEffect(() => {
    if (id) {
      fetch(`/api/websites/${id}`)
        .then((res) => res.json())
        .then((data) => {
          if (data && !data.error) {
            let formattedDate = '';
            if (data.expiration_date) {
              const dateObj = new Date(data.expiration_date);
              formattedDate = dateObj.toISOString().split('T')[0];
            }

            setFormData({
              company_name: data.company_name || '',
              domain_name: data.domain_name || '',
              whatsapp_number: data.whatsapp_number || '',
              register_domain: data.register_domain || '',
              hosting_package: data.hosting_package || '',
              domain_price: data.domain_price || '',
              hosting_price: data.hosting_price || '',
              expiration_date: formattedDate,
              payment_status: data.payment_status || 'Pending',
              notes: data.notes || '',
            });
          }
        })
        .catch((err) => console.error(err))
        .finally(() => setFetching(false));
    }
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`/api/websites/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        await Swal.fire({
          title: 'Berhasil Diperbarui!',
          text: 'Perubahan data website telah disimpan.',
          icon: 'success',
          confirmButtonColor: '#f97316',
        });
        router.push('/websites');
      } else {
        Swal.fire('Gagal!', 'Gagal memperbarui data website.', 'error');
      }
    } catch (err) {
      console.error(err);
      Swal.fire('Error!', 'Terjadi kesalahan koneksi.', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex bg-gray-50 min-h-screen">
        <Sidebar />
        <main className="ml-64 flex-1 p-8">
          <p className="text-gray-500 font-medium">Memuat data website...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />
      <main className="ml-64 flex-1 p-8 max-w-5xl">
        <Link
          href="/websites"
          className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-orange-600 mb-6 font-medium transition-colors"
        >
          <ArrowLeft size={16} /> Kembali ke Daftar Website
        </Link>

        <div className="bg-white rounded-xl border shadow-sm p-6">
          <div className="border-b pb-4 mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Edit Data Website Client</h1>
            <p className="text-sm text-gray-500">Perbarui rincian domain, hosting, atau status tagihan client.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Section 1: Informasi Utama */}
            <div>
              <h2 className="text-sm font-semibold text-orange-600 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Building size={16} /> Informasi Utama
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nama Perusahaan / Client <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="company_name"
                    required
                    className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none text-sm text-gray-900"
                    value={formData.company_name}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nama Domain <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="domain_name"
                    required
                    className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none text-sm font-mono text-gray-900"
                    value={formData.domain_name}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nomor WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="whatsapp_number"
                    required
                    className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none text-sm text-gray-900"
                    value={formData.whatsapp_number}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tanggal Expired <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="expiration_date"
                    required
                    className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none text-sm text-gray-900"
                    value={formData.expiration_date}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Section 2: Detail Server */}
            <div>
              <h2 className="text-sm font-semibold text-orange-600 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Globe size={16} /> Detail Server & Provider
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Registrar Domain</label>
                  <input
                    type="text"
                    name="register_domain"
                    className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none text-sm text-gray-900"
                    value={formData.register_domain}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Paket Hosting</label>
                  <input
                    type="text"
                    name="hosting_package"
                    className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none text-sm text-gray-900"
                    value={formData.hosting_package}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Section 3: Keuangan */}
            <div>
              <h2 className="text-sm font-semibold text-orange-600 uppercase tracking-wider mb-3 flex items-center gap-2">
                <CreditCard size={16} /> Keuangan & Pembayaran
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Harga Domain (Rp)</label>
                  <input
                    type="number"
                    name="domain_price"
                    className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none text-sm text-gray-900"
                    value={formData.domain_price}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Harga Hosting (Rp)</label>
                  <input
                    type="number"
                    name="hosting_price"
                    className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none text-sm text-gray-900"
                    value={formData.hosting_price}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status Pembayaran</label>
                  <select
                    name="payment_status"
                    className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none text-sm bg-white text-gray-900"
                    value={formData.payment_status}
                    onChange={handleChange}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Lunas">Lunas</option>
                    <option value="Expired">Expired</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 4: Catatan */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1.5">
                <FileText size={16} /> Catatan Tambahan
              </label>
              <textarea
                name="notes"
                rows={3}
                className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none text-sm text-gray-900"
                value={formData.notes}
                onChange={handleChange}
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-sm disabled:opacity-50"
              >
                <Save size={18} /> {loading ? 'Menyimpan Perubahan...' : 'Update Data Website'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}