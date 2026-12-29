import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  title: string;
  videoId: string;
  externalUrl: string;
  closeLabel: string;
  openYoutubeLabel: string;
  onClose: () => void;
}

export function VideoModal({
  isOpen,
  title,
  videoId,
  externalUrl,
  closeLabel,
  openYoutubeLabel,
  onClose,
}: VideoModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[380px] bg-white rounded-xl overflow-hidden border border-[#E4E2DC]"
      >
        <div className="px-4 py-3 border-b border-[#E4E2DC] flex items-center justify-between gap-3">
          <h3 className="font-display text-sm font-semibold text-[#18181B] truncate">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#52525B] hover:bg-[#F2F1ED] hover:text-[#18181B] transition-colors shrink-0"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        <div className="aspect-[9/16] max-h-[70vh] w-full bg-[#18181B]">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>

        <div className="px-4 py-3 border-t border-[#E4E2DC] bg-[#FAFAF8] flex items-center justify-end">
          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1F3A32] hover:underline underline-offset-4"
          >
            {openYoutubeLabel}
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </div>
  );
}
