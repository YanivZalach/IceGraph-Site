import { useRef, useState } from "react";
import ExpandImage from "../components/ExpandImage";
import ProductImage from "../components/ProductImage";
import { getProductMediaUrl } from "../shared/product";

const steps = [
  {
    name: "Timeline",
    filename: "timeline-hero.webp",
    expandedFilename: "timeline-overview.webp",
    alt: "Timeline highlighting a data overwrite on main with two rows added and two removed.",
  },
  {
    name: "Graph",
    filename: "graph-drilldown.webp",
    expandedFilename: "graph-drilldown.webp",
    alt: "Snapshot lineage through manifests to data files, with a red edge marking the removed file.",
  },
  {
    name: "FileTree",
    filename: "file-tree-stats.webp",
    expandedFilename: "file-tree-view.webp",
    alt: "FileTree with the corrected_purchase Parquet file selected, showing data types and sizes for its four columns.",
  },
] as const;

const Investigation = () => {
  const [index, setIndex] = useState(0);
  const step = steps[index] ?? steps[0];
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const move = (offset: number): void => {
    setIndex((current) => (current + offset + steps.length) % steps.length);
  };
  const play = (): void => {
    dialog.current?.showModal();
    void video.current?.play().catch(() => {
      video.current?.focus();
    });
  };
  return (
    <section className="investigation" aria-label="Guided example">
      <div className="window-bar">
        <span>
          <i /> default.events
        </span>
        <button type="button" onClick={play} aria-haspopup="dialog">
          ▷ Watch walkthrough
        </button>
      </div>
      <div className="steps" role="group" aria-label="Investigation step">
        {steps.map(({ name }, i) => (
          <button
            type="button"
            key={name}
            aria-pressed={index === i}
            onClick={() => {
              setIndex(i);
            }}
          >
            <span>0{i + 1}</span> {name}
          </button>
        ))}
      </div>
      <div
        className={`scene scene-${step.name}`}
        onTouchStart={(event) => {
          if (event.target instanceof Element && event.target.closest("dialog"))
            return;
          const finger = event.touches[0];
          start.current =
            finger && event.touches.length === 1
              ? { x: finger.clientX, y: finger.clientY }
              : null;
        }}
        onTouchEnd={(event) => {
          const finger = event.changedTouches[0];
          if (!start.current || !finger) return;
          const dx = finger.clientX - start.current.x;
          const dy = finger.clientY - start.current.y;
          start.current = null;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5)
            move(dx < 0 ? 1 : -1);
        }}
      >
        {step.name === "Timeline" ? (
          <picture>
            <source
              media="(max-width: 640px)"
              srcSet={getProductMediaUrl("timeline-hero-mobile.webp")}
              width="1665"
              height="900"
            />
            <img
              className="product-image"
              src={getProductMediaUrl(step.filename)}
              alt={step.alt}
              width="2790"
              height="1395"
              fetchPriority="high"
            />
          </picture>
        ) : (
          <ProductImage
            key={step.name}
            filename={step.filename}
            alt={step.alt}
            isPriority
          />
        )}
        <ExpandImage
          name={step.name}
          filename={step.expandedFilename}
          alt={
            step.name === "Timeline"
              ? "Before and after the overwrite, the row count stays at seven while data files increase from six to seven."
              : step.alt
          }
        />
      </div>
      <div className="result">
        <h2>Same row count. What changed?</h2>
        <span className="sr-only" aria-live="polite">
          {step.name}
        </span>
        <button
          type="button"
          onClick={() => {
            move(1);
          }}
          aria-label={
            index === steps.length - 1
              ? "Return to Timeline"
              : "Next investigation step"
          }
        >
          {index === steps.length - 1 ? "↺" : "→"}
        </button>
      </div>
      <dialog
        ref={dialog}
        aria-label="Timeline to Graph walkthrough"
        onClose={() => {
          video.current?.pause();
        }}
      >
        <div className="window-bar">
          <strong>Timeline to Graph</strong>
          <button
            type="button"
            onClick={() => {
              dialog.current?.close();
            }}
          >
            Close ×
          </button>
        </div>
        <video
          ref={video}
          controls
          playsInline
          muted
          preload="none"
          poster={getProductMediaUrl("product-walkthrough-poster.webp")}
          src={getProductMediaUrl("product-walkthrough.mp4")}
          aria-label="Selecting Data overwritten in the Timeline, opening its snapshot in Graph and tracing the removed file"
        />
      </dialog>
    </section>
  );
};
export default Investigation;
