
import type { SpmbTrack } from '../types';
import './SpmbPromo.css';

interface SpmbPromoProps {
  track: SpmbTrack;
}

export default function SpmbPromo({ track }: SpmbPromoProps) {
  const desc = track.desc || '';

  // Mengambil tanggal pendaftaran
  const date = desc.match(
    /^\s*(.*?)\s+(?:diskon|tanpa diskon)/i
  )?.[1]?.trim() || '';

  // Mengambil persentase diskon
  const discount = desc.match(
    /diskon\s+(\d+%)/i
  )?.[1];

  // Mengambil nominal biaya
  const price = desc.match(
    /Rp\.?\s*([\d.]+)/i
  )?.[1];

  return (
    <div className="spmb-promo">

      <div className="spmb-promo-top">
        <span className="spmb-promo-label">
          PERIODE PENDAFTARAN
        </span>

        <span className="spmb-promo-status">
          {discount ? `HEMAT ${discount}` : 'JALUR KHUSUS'}
        </span>
      </div>

      <div className="spmb-promo-date">
        <span>{date}</span>
      </div>

      <div className="spmb-promo-divider" />

      <div className="spmb-promo-offer">

        <div className="spmb-promo-discount">
          <span className="spmb-discount-caption">
            {discount
              ? 'KESEMPATAN SPESIAL'
              : 'PROGRAM PENDAFTARAN'}
          </span>

          <span
            className={
              discount
                ? 'spmb-discount-value'
                : 'spmb-discount-special'
            }
          >
            {discount
              ? `DISKON ${discount}`
              : 'PENDAFTARAN KHUSUS'}
          </span>
        </div>

        <div className="spmb-promo-price">
          <span className="spmb-price-caption">
            BIAYA PENDAFTARAN
          </span>

         <span className="spmb-price-value">
        {price || '-'}
        </span>
        </div>

      </div>
      

    </div>
  );
}
