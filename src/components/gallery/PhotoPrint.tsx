import Image from 'next/image';
import type { GalleryPhoto } from '@/lib/galleryPhotos';
import styles from './gallery.module.css';

export default function PhotoPrint({
  photo,
  sizes,
  priority = false,
}: {
  photo: GalleryPhoto;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <span className={styles.print}>
      <span className={styles.printWindow} data-print-window>
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes={sizes}
          preload={priority}
        />
      </span>
    </span>
  );
}
