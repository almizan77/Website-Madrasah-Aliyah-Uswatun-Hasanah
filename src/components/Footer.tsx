
import React from 'react';
import { schoolInfo } from '../data/schoolData';

interface FooterProps {
  currentPage?: string;
  onNavigate: (pageId: string) => void;
  onOpenSpmbRegister: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
}) => {
  const quickLinks = [
    { label: 'Beranda', id: 'beranda' },
    { label: 'Profil Madrasah', id: 'profil' },
    { label: 'Dewan Guru & Pendidik', id: 'guru' },
    { label: 'Program Unggulan', id: 'program' },
    { label: 'Sarana Fasilitas', id: 'fasilitas' },
    { label: 'Ekstrakurikuler', id: 'kegiatan' },
    { label: 'Prestasi Siswa', id: 'prestasi' },
    { label: 'Berita & Informasi', id: 'berita' },
    { label: 'Informasi SPMB', id: 'spmb' },
    { label: 'Kontak & Lokasi', id: 'kontak' },
  ];

  return (
    <footer className="bg-on-background text-surface-container-lowest pt-16 pb-12 border-t border-outline-variant/20">
      <div className="max-w-container-max mx-auto px-gutter-desktop">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">

          {/* BRAND & IDENTITY */}
          <div className="lg:col-span-5 space-y-4">

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/10 p-1 flex items-center justify-center shrink-0 border border-white/20 backdrop-blur-xs shadow-md">
                <img
                  src={schoolInfo.logoUrl}
                  alt="Logo MA Uswatun Hasanah Semarang"
                  className="w-full h-full object-contain filter drop-shadow-xs"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://upload.wikimedia.org/wikipedia/id/4/4e/Logo_MA_Uswatun_Hasanah.png';
                  }}
                />
              </div>

              <div>
                <span className="text-[10px] font-bold text-secondary uppercase tracking-wider block">
                  YAYASAN DARUL HUSNA
                </span>

                <h3 className="font-headline-md text-lg font-extrabold text-white tracking-tight leading-none mt-0.5">
                  {schoolInfo.name}
                </h3>

                <span className="text-[11px] text-secondary-fixed font-semibold tracking-wide">
                  NPSN: {schoolInfo.npsn} • NSM: {schoolInfo.nsm}
                </span>
              </div>
            </div>

            <p className="font-body-md text-sm text-outline-variant leading-relaxed max-w-md">
              "{schoolInfo.tagline}"
            </p>

            <p className="font-body-sm text-xs text-outline-variant/80 leading-relaxed max-w-md">
              Madrasah Aliyah di bawah naungan Yayasan Darul Husna yang
              berlandaskan nilai-nilai Islami, keunggulan akademik sains riset,
              kemandirian, dan pembentukan akhlak mulia.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div className="lg:col-span-3 space-y-4">

            <h4 className="font-headline-sm text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-2">
              Tautan Navigasi
            </h4>

            <ul className="space-y-2 text-sm text-outline-variant">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-secondary-fixed transition-colors flex items-center gap-1.5 cursor-pointer text-left"
                  >
                    <span className="material-symbols-outlined text-[14px] text-primary">
                      chevron_right
                    </span>
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* SEKRETARIAT & LAYANAN */}
          <div className="lg:col-span-4 space-y-4">

            <h4 className="font-headline-sm text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-2">
              Sekretariat &amp; Layanan
            </h4>

            <div className="space-y-5 text-xs text-outline-variant">

              {/* ALAMAT */}
              <div className="flex items-start gap-3">

                <span className="material-symbols-outlined text-primary text-[20px] shrink-0 w-5 text-center">
                  location_on
                </span>

                <div className="flex-1 min-w-0 leading-relaxed">
                  {schoolInfo.address}, {schoolInfo.city}, {schoolInfo.province}
                </div>

              </div>

              {/* TELEPON */}
              <div className="flex items-start gap-3">

                <span className="material-symbols-outlined text-primary text-[20px] shrink-0 w-5 text-center">
                  call
                </span>

                <div className="flex-1 min-w-0 leading-relaxed">

                  <strong className="text-white block mb-1">
                    Telepon Kantor
                  </strong>

                  <span>{schoolInfo.phone}</span>

                </div>

              </div>

              {/* WHATSAPP */}
              <div className="flex items-start gap-3">

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-5 h-5 shrink-0 fill-current text-primary"
                  aria-label="WhatsApp"
                >
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.07 0C5.48 0 .12 5.36.12 11.95c0 2.1.55 4.15 1.59 5.95L0 24l6.26-1.64a11.93 11.93 0 0 0 5.81 1.48h.01c6.59 0 11.95-5.36 11.95-11.95a11.86 11.86 0 0 0-3.51-8.41ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.98.99-3.63-.24-.37a9.9 9.9 0 1 1 8.38 4.61Zm5.43-7.42c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.48-1.74-1.65-2.04-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.08 4.5.71.31 1.27.49 1.7.63.71.23 1.35.2 1.86.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                </svg>

                <div className="flex-1 min-w-0 leading-relaxed">

                  <strong className="text-white block mb-2">
                    WhatsApp Layanan
                  </strong>

                  <div className="space-y-2">

                    <div className="flex flex-wrap items-center gap-x-2">
                      <span className="text-white font-semibold">
                        Bu Laily:
                      </span>

                      <a
                        href="https://wa.me/6281542582766"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-secondary-fixed hover:text-white hover:underline"
                      >
                        081542582766
                      </a>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2">
                      <span className="text-white font-semibold">
                        Bu Azizah:
                      </span>

                      <a
                        href="https://wa.me/6281212884194"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-secondary-fixed hover:text-white hover:underline"
                      >
                        081212884194
                      </a>
                    </div>

                  </div>
                </div>
              </div>

              {/* JAM OPERASIONAL */}
              <div className="flex items-start gap-3">

                <span className="material-symbols-outlined text-primary text-[20px] shrink-0 w-5 text-center">
                  schedule
                </span>

                <div className="flex-1 min-w-0 leading-relaxed">

                  <strong className="text-white block mb-1">
                    Jam Operasional Kantor
                  </strong>

                  <span>
                    Senin - Sabtu: 07.30 - 16.00 WIB
                  </span>

                  <span className="text-secondary-fixed block mt-1">
                    Ahad &amp; Libur Nasional Tutup
                  </span>

                </div>
              </div>

            </div>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="pt-8 flex flex-col items-center gap-4 text-center text-xs text-outline-variant/70">

          <p>
            © {new Date().getFullYear()} Yayasan Darul Husna &bull; MA Uswatun
            Hasanah Semarang. All Rights Reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="#beranda"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('beranda');
                window.scrollTo({
                  top: 0,
                  behavior: 'smooth',
                });
              }}
              className="hover:text-white transition cursor-pointer flex items-center gap-1 text-primary-fixed"
            >
              Kembali ke Atas
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
};
