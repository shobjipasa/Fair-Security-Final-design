import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { lockScroll } from '../lib/smooth';
import { EASE_IN, EASE_OUT } from '../lib/motion';
import { ChevronLeft, ChevronRight, CloseIcon } from './Icons';

/** Native <dialog> that opens as a modal while `open` is true; CSS handles the enter and exit. */
function useModal(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      lockScroll(true);
    }
    if (!open && d.open) {
      d.close();
    }
  }, [open]);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const handle = () => {
      lockScroll(false);
      onClose();
    };
    d.addEventListener('close', handle);
    return () => d.removeEventListener('close', handle);
  }, [onClose]);
  return ref;
}

export function Drawer({ open, onClose, label, children }: { open: boolean; onClose: () => void; label: string; children: ReactNode }) {
  const ref = useModal(open, onClose);
  return (
    <dialog
      ref={ref}
      className="drawer"
      aria-label={label}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <div className="drawer-body">
        <button type="button" className="icon-btn drawer-close" onClick={() => ref.current?.close()} aria-label="Close profile">
          <CloseIcon />
        </button>
        {children}
      </div>
    </dialog>
  );
}

// Slide direction is passed as `custom`, so a leaving photo uses the latest direction, not the one it arrived with.
const slide = {
  enter: (d: number) => ({ opacity: 0, x: d * 40 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.38, ease: EASE_OUT } },
  exit: (d: number) => ({ opacity: 0, x: d * -40, transition: { duration: 0.14, ease: EASE_IN } }),
};

export function Lightbox({ images, open, index, onIndex, onClose }: { images: string[]; open: boolean; index: number | null; onIndex: (i: number) => void; onClose: () => void }) {
  const ref = useModal(open, onClose);
  const [dir, setDir] = useState(1);

  const go = useCallback(
    (step: number) => {
      if (index === null) return;
      setDir(step);
      onIndex((index + step + images.length) % images.length);
    },
    [index, images.length, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, go]);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Photo viewer"
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      {index !== null && (
        <div className="lightbox-inner">
          <div className="lightbox-frame">
            <AnimatePresence mode="wait" initial={false} custom={dir}>
              <motion.img
                key={images[index]}
                src={images[index]}
                alt={`Photo ${index + 1} of ${images.length}`}
                custom={dir}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
              />
            </AnimatePresence>
          </div>
          <div className="lightbox-bar">
            <button type="button" className="icon-btn" onClick={() => go(-1)} aria-label="Previous photo">
              <ChevronLeft />
            </button>
            <span className="num" aria-live="polite">
              {index + 1} of {images.length}
            </span>
            <button type="button" className="icon-btn" onClick={() => go(1)} aria-label="Next photo">
              <ChevronRight />
            </button>
            <button type="button" className="icon-btn lightbox-close" onClick={() => ref.current?.close()} aria-label="Close photo viewer">
              <CloseIcon />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
