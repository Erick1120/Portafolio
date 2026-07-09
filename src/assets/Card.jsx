import { useState, useEffect, useCallback } from "react";
import Modal, { getImagenesDelFolder } from "./Modal";

const portadas = import.meta.glob("/src/img/**/portada.webp", { eager: true });

// Caché en memoria para evitar precargar múltiples veces el mismo folder
const preloadedFolders = new Set();

const preloadImagesOfFolder = (folder) => {
  if (preloadedFolders.has(folder)) return;
  preloadedFolders.add(folder);

  const imagenes = getImagenesDelFolder(folder);
  imagenes.forEach((src) => {
    if (src) {
      const img = new Image();
      img.src = src;
    }
  });
};

export default function Card({ index, folder, title, text, text2, tools }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", open);
    return () => document.body.classList.remove("overflow-hidden");
  }, [open]);

  const handleClose = useCallback(() => setOpen(false), []);

  const portadaPath = `/src/img/${folder}/portada.webp`;
  const portadaUrl = portadas[portadaPath]?.default || portadas[portadaPath] || "";

  const handlePreload = useCallback(() => {
    preloadImagesOfFolder(folder);
  }, [folder]);

  const isPriority = index < 2;

  return (
    <>
      <button
        className="card"
        onClick={() => setOpen(true)}
        onMouseEnter={handlePreload}
        onFocus={handlePreload}
        onTouchStart={handlePreload}
      >
        <img
          src={portadaUrl}
          alt={title}
          className="card_bg"
          loading={isPriority ? "eager" : "lazy"}
          fetchPriority={isPriority ? "high" : "low"}
        />
        <div className="card_overlay" />
        <div className="card_content">
          <h4>{title}</h4>
          <span className="card_link">Ver detalles &rarr;</span>
        </div>
      </button>

      {open && (
        <Modal
          folder={folder}
          title={title}
          text={text}
          text2={text2}
          tools={tools}
          onClose={handleClose}
        />
      )}
    </>
  );
}
