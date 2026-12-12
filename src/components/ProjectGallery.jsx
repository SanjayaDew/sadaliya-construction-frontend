import { useEffect, useState } from 'react';

function ProjectGallery({ project, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = project?.images ?? [];
  const hasImages = images.length > 0;

  // Reset gallery when a different project is selected
  useEffect(() => {
    setCurrentIndex(0);
  }, [project?.id]);

  // Keyboard navigation
  useEffect(() => {
    if (!project) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }

      if (event.key === 'ArrowRight' && hasImages) {
        setCurrentIndex((current) => (current + 1) % images.length);
      }

      if (event.key === 'ArrowLeft' && hasImages) {
        setCurrentIndex(
          (current) => (current - 1 + images.length) % images.length
        );
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, images.length, hasImages, onClose]);

  // Mobile swipe navigation
  const [touchStart, setTouchStart] = useState(null);

  function handleTouchStart(event) {
    setTouchStart(event.touches[0].clientX);
  }

  function handleTouchEnd(event) {
    if (touchStart === null || !hasImages) return;

    const touchEnd = event.changedTouches[0].clientX;
    const difference = touchStart - touchEnd;

    if (Math.abs(difference) > 50) {
      if (difference > 0) {
        setCurrentIndex((current) => (current + 1) % images.length);
      } else {
        setCurrentIndex(
          (current) => (current - 1 + images.length) % images.length
        );
      }
    }

    setTouchStart(null);
  }

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="bg-brand-dark relative w-full max-w-5xl rounded-2xl p-4 shadow-2xl sm:p-6"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} image gallery`}
      >
        {/* Header */}
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white sm:text-2xl">
              {project.title}
            </h2>

            <p className="mt-1 text-sm text-white/60">
              {hasImages
                ? `Image ${currentIndex + 1} of ${images.length}`
                : 'No project images available'}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="hover:bg-brand-orange flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition-colors focus-visible:outline-2 focus-visible:outline-white"
          >
            ×
          </button>
        </div>

        {/* Main Image */}
        {hasImages ? (
          <>
            <div
              className="relative flex h-[55vh] min-h-48 items-center justify-center overflow-hidden rounded-lg bg-black sm:h-[65vh]"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <img
                src={images[currentIndex]}
                alt={`${project.title} - Image ${currentIndex + 1}`}
                className="h-full w-full object-contain"
              />

              {/* Previous Button */}
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex(
                      (current) => (current - 1 + images.length) % images.length
                    )
                  }
                  aria-label="Previous image"
                  className="hover:bg-brand-orange absolute left-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-2xl text-white transition-colors"
                >
                  ‹
                </button>
              )}

              {/* Next Button */}
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((current) => (current + 1) % images.length)
                  }
                  aria-label="Next image"
                  className="hover:bg-brand-orange absolute right-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-2xl text-white transition-colors"
                >
                  ›
                </button>
              )}
            </div>

            {/* Thumbnail Navigation */}
            {images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
                {images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Show image ${index + 1}`}
                    aria-current={currentIndex === index ? 'true' : undefined}
                    className={`h-16 w-24 shrink-0 overflow-hidden rounded-md border-2 transition-colors sm:h-20 sm:w-28 ${
                      currentIndex === index
                        ? 'border-brand-orange'
                        : 'border-white/20'
                    }`}
                  >
                    <img
                      src={image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="flex h-[45vh] flex-col items-center justify-center gap-3 rounded-lg bg-white/5 text-white">
            <span className="text-5xl">🏗️</span>
            <p className="font-medium">Project images coming soon</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProjectGallery;
