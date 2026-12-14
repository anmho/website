import Link from 'next/link';
import Navbar from '@/components/Navbar';
import SectionContainer from '@/components/SectionContainer';
import PhotoGallery from '@/components/gallery/PhotoGallery';
import styles from '@/components/gallery/gallery.module.css';
import { galleryPhotos } from '@/lib/galleryPhotos';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata(
  'Gallery',
  'Landscape and shoreline photography by Andrew Ho.',
  '/gallery'
);

export default function GalleryPage() {
  return (
    <main className="w-full text-gray-900 [--gallery-divider:#00000024] [--gallery-muted:#52525b] dark:text-gray-100 dark:[--gallery-divider:#ffffff2b] dark:[--gallery-muted:#a1a1aa]">
      <Navbar mobileInFlow />
      <div className="flex flex-col items-center sm:pt-32">
        <SectionContainer>
          <div className="min-w-0 w-full pb-24 pt-6 text-left sm:pt-12">
            <header className={styles.header}>
              <h1>Gallery</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 sm:text-base">
                <Link
                  href="/articles/x100vi-film-simulation-loadout"
                  className="underline decoration-current/40 underline-offset-4 transition-colors hover:text-gray-900 dark:hover:text-gray-100"
                >
                  Landscapes and water on the Fujifilm X100VI
                </Link>
              </p>
            </header>
            <PhotoGallery photos={galleryPhotos} />
          </div>
        </SectionContainer>
      </div>
    </main>
  );
}
