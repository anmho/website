'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { FiMaximize2 } from 'react-icons/fi';
import PhotoSwipe from 'photoswipe';
import PhotoSwipeLightbox from 'photoswipe/lightbox';
import type { GalleryPhoto } from '@/lib/galleryPhotos';
import PhotoPrint from './PhotoPrint';
import 'photoswipe/style.css';
import './viewer.css';
import styles from './gallery.module.css';

const dateFormat = new Intl.DateTimeFormat('en-US', {
  year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
});
const shortDateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', timeZone: 'UTC',
});

function dateLabel(date: string | null, short = false) {
  return date ? (short ? shortDateFormat : dateFormat).format(new Date(date + 'T12:00:00Z')) : 'Undated';
}

function groupByDate(photos: GalleryPhoto[]) {
  const groups = new Map<string, GalleryPhoto[]>();
  for (const photo of photos) {
    const key = photo.takenOn ?? 'undated';
    const group = groups.get(key) ?? [];
    group.push(photo);
    groups.set(key, group);
  }
  return Array.from(groups.entries()).sort(([a], [b]) => {
    if (a === 'undated') return 1;
    if (b === 'undated') return -1;
    return b.localeCompare(a);
  });
}

const collageLeads = ['last-light-on-the-pacific', 'along-the-waterline'];

function subscribeToHash(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

function readTimelineAnchor() {
  const hash = window.location.hash;
  return hash.startsWith('#photos-') ? hash.slice(1) : '';
}

function noTimelineAnchor() {
  return '';
}

function PrintTile({
  photo,
  priority,
  showDate,
}: {
  photo: GalleryPhoto;
  priority: boolean;
  showDate: boolean;
}) {
  return (
    <li className={styles.tile}>
      <figure>
        <a
          className={styles.printLink}
          href={photo.src}
          data-pswp-width={photo.width}
          data-pswp-height={photo.height}
          data-caption={photo.title}
          aria-label={'Enlarge ' + photo.title}
        >
          <PhotoPrint
            photo={photo}
            sizes="(min-width: 1280px) 745px, (min-width: 768px) 54vw, 94vw"
            priority={priority}
          />
          <span className={styles.enlarge} aria-hidden="true"><FiMaximize2 size={17} /></span>
        </a>
        <figcaption className={styles.caption}>
          <span>{photo.title}</span>
          {showDate && photo.takenOn && (
            <time dateTime={photo.takenOn}>{dateLabel(photo.takenOn, true)}</time>
          )}
        </figcaption>
      </figure>
    </li>
  );
}

export default function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  const anchor = useSyncExternalStore(subscribeToHash, readTimelineAnchor, noTimelineAnchor);
  const [viewChoice, setView] = useState<'collage' | 'timeline' | null>(null);
  const view = viewChoice ?? (anchor ? 'timeline' : 'collage');
  const [filter, setFilter] = useState<'all' | 'water'>('all');
  const gallery = useRef<HTMLDivElement>(null);
  const showFilter = photos.some((photo) => photo.water) && photos.some((photo) => !photo.water);
  const visible = useMemo(() => filter === 'water' ? photos.filter((photo) => photo.water) : photos, [filter, photos]);
  const collage = useMemo(() => [
    ...collageLeads.flatMap((id) => visible.filter((photo) => photo.id === id)),
    ...visible.filter((photo) => !collageLeads.includes(photo.id)),
  ], [visible]);
  const groups = useMemo(() => groupByDate(visible), [visible]);

  useEffect(() => {
    if (view === 'timeline' && anchor) document.getElementById(anchor)?.scrollIntoView();
  }, [anchor, filter, view]);

  useEffect(() => {
    const element = gallery.current;
    if (!element) return;

    const viewer = new PhotoSwipeLightbox({
      gallery: element,
      children: 'a[data-pswp-width]',
      pswpModule: PhotoSwipe,
      mainClass: 'film-photo-viewer ' + styles.mat,
      showHideAnimationType: 'zoom',
      showAnimationDuration: 390,
      hideAnimationDuration: 280,
      bgOpacity: 1,
      loop: false,
      counter: false,
      paddingFn: ({ x }) => ({
        top: 56,
        right: x < 640 ? 20 : 56,
        bottom: 96,
        left: x < 640 ? 20 : 56,
      }),
    });

    viewer.addFilter('thumbEl', (thumbnail, itemData) => (
      itemData.element?.querySelector<HTMLElement>('[data-print-window]') ?? thumbnail ?? element
    ));

    let hiddenPrint: HTMLElement | undefined;
    function restorePrint() {
      hiddenPrint?.removeAttribute('data-zoom-source');
      hiddenPrint = undefined;
    }
    function hideCurrentPrint() {
      const print = viewer.pswp?.currSlide?.data.element;
      if (print === hiddenPrint) return;
      restorePrint();
      hiddenPrint = print;
      hiddenPrint?.setAttribute('data-zoom-source', '');
    }

    // Hide the gallery copy only once the viewer is ready to animate from it.
    viewer.on('openingAnimationStart', hideCurrentPrint);
    viewer.on('closingAnimationStart', hideCurrentPrint);
    viewer.on('closingAnimationEnd', restorePrint);
    viewer.on('destroy', restorePrint);

    // The same frame stays in place while PhotoSwipe replaces the thumbnail.
    viewer.on('imageSizeChange', ({ slide, width, height }) => {
      slide.container.classList.add('film-photo-print');
      slide.container.style.setProperty('--film-print-width', width + 'px');
      slide.container.style.setProperty('--film-print-height', height + 'px');
    });
    viewer.on('contentAppendImage', ({ content }) => {
      const image = content.element;
      if (
        !content.slide?.isFirstSlide ||
        !(content.placeholder?.element instanceof HTMLImageElement) ||
        !(image instanceof HTMLImageElement) ||
        typeof image.decode !== 'function'
      ) return;

      // Keep the already visible thumbnail until the large image is decoded.
      image.classList.add('film-photo-detail');
      void image.decode().then(
        () => image.classList.add('film-photo-detail-ready'),
        () => image.classList.remove('film-photo-detail')
      );
    });
    viewer.on('uiRegister', () => {
      viewer.pswp?.ui?.registerElement({
        name: 'film-caption',
        appendTo: 'root',
        order: 9,
        onInit: (caption, instance) => {
          caption.setAttribute('aria-live', 'polite');
          instance.on('change', () => {
            const title = instance.currSlide?.data.element?.dataset.caption;
            caption.textContent = title ? title + ' · ' + (instance.currIndex + 1) + ' / ' + instance.getNumItems() : '';
          });
        },
      });
    });

    viewer.init();
    return () => {
      viewer.destroy();
      restorePrint();
    };
  }, [view, filter]);

  return (
    <>
      <div className={styles.toolbar}>
        <div className={styles.switcher} role="group" aria-label="Gallery view">
          <button type="button" aria-pressed={view === 'collage'} onClick={() => setView('collage')}>Collage</button>
          <button type="button" aria-pressed={view === 'timeline'} onClick={() => setView('timeline')}>Timeline</button>
        </div>
        {showFilter && (
          <div className={styles.switcher} role="group" aria-label="Filter photos">
            <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>All photos</button>
            <button type="button" aria-pressed={filter === 'water'} onClick={() => setFilter('water')}>Water</button>
          </div>
        )}
      </div>
      <p className="sr-only" role="status">Showing {visible.length} photos</p>

      <div ref={gallery} key={view + filter} className={styles.enter}>
        {view === 'collage' ? (
          <ul className={styles.collage} aria-label="Photo collage">
            {collage.map((photo, index) => (
              <PrintTile key={photo.id} photo={photo} priority={index === 0} showDate />
            ))}
          </ul>
        ) : (
          <div>
            {groups.length > 1 && (
              <nav aria-label="Jump to date" className={styles.dateLinks}>
                {groups.map(([date, group]) => (
                  <a key={date} href={'#photos-' + date}>{dateLabel(group[0].takenOn, true)}</a>
                ))}
              </nav>
            )}
            {groups.map(([date, group]) => (
              <section
                id={'photos-' + date}
                key={date}
                className={styles.timelineEntry}
                aria-labelledby={'date-' + date}
              >
                <h2 id={'date-' + date} className={styles.dateHeading}>
                  {date === 'undated' ? 'Undated' : <time dateTime={date}>{dateLabel(date)}</time>}
                  <span>{group.length} {group.length === 1 ? 'photo' : 'photos'}</span>
                </h2>
                <ul className={styles.contactSheet}>
                  {group.map((photo) => (
                    <PrintTile key={photo.id} photo={photo} priority={false} showDate={false} />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
