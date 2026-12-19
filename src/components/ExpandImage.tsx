import { useRef, useState } from "react";
import ProductImage from "./ProductImage";

interface ExpandImageProps {
  name: string;
  filename: string;
  alt: string;
}

const ExpandImage = ({ name, filename, alt }: ExpandImageProps) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [isZoomed, setZoomed] = useState(false);
  return (
    <>
      <button
        type="button"
        className="expand"
        aria-label={`Expand ${name} screenshot`}
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
        }}
      >
        ⤢
      </button>
      <dialog
        ref={dialog}
        aria-label={`${name} screenshot`}
        onClose={() => {
          setZoomed(false);
        }}
      >
        <div className="window-bar">
          <strong>{name}</strong>
          <button
            type="button"
            onClick={() => {
              setZoomed(!isZoomed);
            }}
          >
            {isZoomed ? "Fit image" : "Zoom in"}
          </button>
          <button
            type="button"
            onClick={() => {
              dialog.current?.close();
            }}
          >
            Close ×
          </button>
        </div>
        <div
          className={isZoomed ? "image-view zoomed" : "image-view"}
          tabIndex={isZoomed ? 0 : undefined}
        >
          <ProductImage alt={alt} filename={filename} />
        </div>
      </dialog>
    </>
  );
};
export default ExpandImage;
