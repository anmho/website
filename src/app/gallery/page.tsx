import Navbar from '@/components/Navbar';
import SectionContainer from '@/components/SectionContainer';
import PhotoGallery from '@/components/gallery/PhotoGallery';
import { galleryPhotos } from '@/lib/galleryPhotos';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata(
  'Gallery',
  'Landscape and shoreline photography by Andrew Ho.',
  '/gallery'
);

export default function GalleryPage() {
  return (
    <main className="w-full text-gray-900 dark:text-gray-100">
      <Navbar />
      <div className="flex flex-col items-center pt-32">
        <SectionContainer>
          <div className="min-w-0 w-full pb-24 pt-8 text-left sm:pt-10">
            <header className="mx-auto mb-8 flex max-w-4xl flex-wrap items-end justify-between gap-x-6 gap-y-2">
              <div>
                <h1 className="text-5xl -tracking-wider sm:text-7xl">Gallery</h1>
                <p className="mt-3 text-gray-600 dark:text-gray-400">Landscapes and water</p>
              </div>
              <a href="#gallery-timeline" className="py-2 text-sm underline decoration-black/25 underline-offset-4 dark:decoration-white/40">
                Browse timeline
              </a>
            </header>
            <PhotoGallery photos={galleryPhotos} />
          </div>
        </SectionContainer>
      </div>
    </main>
  );
}
