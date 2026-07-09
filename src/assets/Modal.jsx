import { createPortal } from "react-dom";
import { useState, useMemo, useEffect, useCallback } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export const todasLasImagenes = import.meta.glob("/src/img/**/*.{jpeg,jpg,png,webp}", {
  eager: true,
});

export const todasLasTecnologias = import.meta.glob("/src/svg/*.svg", { eager: true });

export const getImagenesDelFolder = (folder) =>
  Object.entries(todasLasImagenes)
    .filter(([path]) => path.includes(`/src/img/${folder}/`))
    .map(([_, mod]) => mod.default);

const getSvgUrl = (svgName) => {
  const path = `/src/svg/${svgName.trim()}.svg`;
  return todasLasTecnologias[path]?.default || todasLasTecnologias[path] || "";
};

export default function Modal({ folder, title, text, text2, tools, onClose }) {
  const [closing, setClosing] = useState(false);

  const modalRoot = useMemo(() => document.getElementById("modal-root"), []);

  const svgs = useMemo(
    () =>
      tools
        .split(",")
        .map((e) => e.trim())
        .filter((e) => e !== ""),
    [tools],
  );

  const imagenes = useMemo(() => getImagenesDelFolder(folder), [folder]);

  const handleClose = useCallback(() => {
    setClosing(true);
    setTimeout(() => onClose(), 300);
  }, [onClose]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleClose]);

  if (imagenes.length === 0) {
    return createPortal(
      <div
        className={`modal ${closing ? "fade-out" : "fade-in"}`}
        onClick={handleClose}
      >
        <div className="modal_contenedor" onClick={(e) => e.stopPropagation()}>
          <div className="modal_placeholder">
            <p>Sin imágenes disponibles</p>
          </div>
          <div className="modal_texto">
            <div className="modal_texto--descripcion">
              <h4>{title}</h4>
              <p>{text}</p>
              <p>{text2}</p>
            </div>
            <b>Herramientas</b>
            <div className="iconos">
              {svgs.map((svg) => (
                <div key={svg} className="modal-icon-badge" title={svg}>
                  <img src={getSvgUrl(svg)} alt={svg} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <button className="btn_cerrar" onClick={handleClose}>
          ✕
        </button>
      </div>,
      modalRoot,
    );
  }

  return createPortal(
    <div
      className={`modal ${closing ? "fade-out" : "fade-in"}`}
      onClick={handleClose}
    >
      <div className="modal_contenedor" onClick={(e) => e.stopPropagation()}>
        <Swiper
          modules={[Navigation, Pagination]}
          navigation
          pagination={{ clickable: true }}
          loop={imagenes.length > 1}
        >
          {imagenes.map((img, index) => (
            <SwiperSlide key={img}>
              <img
                src={img}
                alt={`${title} - imagen ${index + 1}`}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "low"}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="modal_texto">
          <div className="modal_texto--descripcion">
            <h4>{title}</h4>
            <p>{text}</p>
            <p>{text2}</p>
          </div>
          <b>Herramientas</b>
          <div className="iconos">
            {svgs.map((svg) => (
              <div key={svg} className="modal-icon-badge" title={svg}>
                <img src={getSvgUrl(svg)} alt={svg} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <button className="btn_cerrar" onClick={handleClose}>
        ✕
      </button>
    </div>,
    modalRoot,
  );
}
