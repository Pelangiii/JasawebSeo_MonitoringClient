'use client';
import { useRouter } from 'next/navigation'; 
import { useState, useEffect, use } from 'react';
import Sidebar from '@/components/Sidebar';
import {
  ArrowLeft,
  Building,
  Globe,
  Phone,
  Calendar,
  CreditCard,
  FileText,
  Edit,
  ExternalLink,
  MessageCircle,
  Server,
} from 'lucide-react';
import Link from 'next/link';

export default function DetailWebsitePage({
  
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  const router = useRouter(); 
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetch(`/api/websites/${id}`)
        .then((res) => res.json())
        .then((result) => {
          if (!result.error) {
            setData(result);
          }
        })
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) {
    return (
      <div className="flex bg-gray-50 min-h-screen">
        <Sidebar />
        <main className="ml-64 flex-1 p-8">
          <p className="text-gray-500 font-medium">Memuat detail website...</p>
        </main>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex bg-gray-50 min-h-screen">
        <Sidebar />
        <main className="ml-64 flex-1 p-8">
          <p className="text-red-500 font-medium">Data website tidak ditemukan.</p>
          <Link href="/websites" className="text-blue-600 underline mt-2 inline-block">
            Kembali ke daftar
          </Link>
        </main>
      </div>
    );
  }

  // Hitung total biaya
  const domainPrice = Number(data.domain_price || 0);
  const hostingPrice = Number(data.hosting_price || 0);
  const totalPrice = domainPrice + hostingPrice;

  // Template Pesan WA Tagihan
  const waMessage = encodeURIComponent(
    `Halo Kak, menginfokan bahwa domain & hosting untuk ${data.company_name} (${data.domain_name}) akan expired pada ${new Date(
      data.expiration_date
    ).toLocaleDateString('id-ID')}. Total tagihan: Rp ${totalPrice.toLocaleString('id-ID')}. Terima kasih!`
  );

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />
      <main className="ml-64 flex-1 p-8 max-w-5xl">
        {/* Header Navigation */}
        <div className="flex justify-between items-center mb-6">
          <Link
            href="/websites"
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-orange-600 font-medium transition-colors"
          >
            <ArrowLeft size={16} /> Kembali ke Daftar Website
          </Link>

          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${data.whatsapp_number}?text=${waMessage}`}
              target="_blank"
              rel="noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2"
            >
              <MessageCircle size={16} /> Kirim Tagihan WA
            </a>
            <Link
              href={`/websites/${id}/edit`}
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2"
            >
              <Edit size={16} /> Edit Data
            </Link>
          </div>
        </div>

        {/* Card Main Detail */}
        <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
          {/* Header Status */}
          <div className="p-6 border-b bg-gray-50 flex justify-between items-start">
            <div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold mb-2 inline-block ${
                  data.payment_status === 'Lunas'
                    ? 'bg-green-100 text-green-700'
                    : data.payment_status === 'Pending'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                Status: {data.payment_status}
              </span>
              <h1 className="text-2xl font-bold text-gray-800">{data.company_name}</h1>
              <a
                href={`https://${data.domain_name}`}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 font-mono text-sm hover:underline inline-flex items-center gap-1 mt-1"
              >
                {data.domain_name} <ExternalLink size={14} />
              </a>
            </div>

            <div className="text-right">
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Total Biaya Renewal</p>
              <h2 className="text-2xl font-extrabold text-orange-600">
                Rp {totalPrice.toLocaleString('id-ID')}
              </h2>
            </div>
          </div>

          {/* Grid Information */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Box 1: Info Kontak & Tanggal */}
            <div className="border rounded-xl p-4 bg-gray-50/50 space-y-3">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                <Building size={14} /> Kontak & Masa Aktif
              </h3>
              <div className="text-sm space-y-2">
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500 flex items-center gap-2">
                    <Phone size={14} /> No. WhatsApp:
                  </span>
                  <span className="font-medium text-gray-800">{data.whatsapp_number}</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-gray-500 flex items-center gap-2">
                    <Calendar size={14} /> Tanggal Expired:
                  </span>
                  <span className="font-semibold text-red-600">
                    {new Date(data.expiration_date).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            </div>

            {/* Box 2: Detail Server & Hosting */}
            <div className="border rounded-xl p-4 bg-gray-50/50 space-y-3">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                <Server size={14} /> Provider & Server
              </h3>
              <div className="text-sm space-y-2">
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">Registrar Domain:</span>
                  <span className="font-medium text-gray-800">{data.register_domain || '-'}</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-gray-500">Paket Hosting:</span>
                  <span className="font-medium text-gray-800">{data.hosting_package || '-'}</span>
                </div>
              </div>
            </div>

            {/* Box 3: Rincian Harga */}
            <div className="border rounded-xl p-4 bg-gray-50/50 space-y-3 md:col-span-2">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                <CreditCard size={14} /> Rincian Tagihan
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs text-gray-500">Harga Domain</p>
                  <p className="font-semibold text-gray-800">
                    Rp {domainPrice.toLocaleString('id-ID')}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Harga Hosting</p>
                  <p className="font-semibold text-gray-800">
                    Rp {hostingPrice.toLocaleString('id-ID')}
                  </p>
                </div>
              </div>
            </div>

            {/* Box 4: Catatan */}
            {data.notes && (
              <div className="border rounded-xl p-4 bg-yellow-50/50 border-yellow-200 space-y-2 md:col-span-2">
                <h3 className="text-xs font-semibold text-yellow-800 uppercase tracking-wider flex items-center gap-2">
                  <FileText size={14} /> Catatan Tambahan
                </h3>
                <p className="text-sm text-yellow-900 whitespace-pre-line">{data.notes}</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}