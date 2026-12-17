import { useCallback, useState } from 'react';
import { PageHeader } from '../components/Bits';
import { Lightbox } from '../components/Dialogs';
import { gallery } from '../data/content';
import { useTitle } from '../lib/motion';

export default function Gallery() {
  useTitle('Gallery');
  // The last photo stays rendered after closing, so the viewer fades out with it.
  const [index, setIndex] = useState<number | null>(null);
  const [shown, setShown] = useState(false);
  const close = useCallback(() => setShown(false), []);
  return (
    <>
      <PageHeader title="On post, in uniform" lead={`${gallery.length} photographs of our people at client sites across Bangladesh.`} />
      <section className="section section--tight">
        <div className="container">
          <ul className="masonry">
            {gallery.map((src, i) => (
              <li key={src}>
                <button type="button" className="masonry-item" onClick={() => {
                    setIndex(i);
                    setShown(true);
                  }} aria-label={`Open photo ${i + 1} of ${gallery.length}`}>
                  <img src={src} alt="" width={800} height={600} loading={i < 6 ? 'eager' : 'lazy'} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Lightbox images={gallery} open={shown} index={index} onIndex={setIndex} onClose={close} />
    </>
  );
}
