import { useState, useEffect } from "react";

const links = [
  { id: "Inicio", label: "Inicio" },
  { id: "About_me", label: "Sobre Mi" },
  { id: "Projects", label: "Portafolio" },
  { id: "Contact", label: "Contacto" },
];

export default function Navegacion() {
  const [navFija, setNavFija] = useState(false);
  const [seccionActiva, setSeccionActiva] = useState("");
  const [menuMobile, setMenuMobile] = useState(true);
  const [menuCerrado, setMenuCerrado] = useState(true);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const seccion = document.getElementById(id);
    seccion?.scrollIntoView({ behavior: "smooth" });
    if (menuMobile) {
      setMenuCerrado(true);
    }
  };

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const onScroll = () => {
      let actual = "";
      const alturaHeader = document.getElementById("Inicio")?.offsetHeight || 0;

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop - sectionHeight / 3) {
          actual = section.id;
        }
      });

      setSeccionActiva(actual);
      setNavFija(window.scrollY > alturaHeader - 100);
    };

    const onResize = () => {
      const anchoPantalla = window.innerWidth;

      if (anchoPantalla >= 500) {
        setMenuMobile(false);
        setMenuCerrado(false);
      } else {
        setMenuMobile(true);
      }
    };
    onResize();

    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <div
        id="menu-mobile"
        className={`${menuMobile && menuCerrado ? "mostrar" : "ocultar"} ${navFija ? "fixed" : ""} `}
      >
        <img
          src="/menu.svg"
          alt="menu-mobile"
          style={{ height: "3rem" }}
          onClick={() => setMenuCerrado(false)}
        />
      </div>
      <div
        id="cerrar-menu"
        className={`${menuMobile && !menuCerrado ? "mostrar" : "ocultar"}  `}
      >
        <img
          src="/cerrar.svg"
          alt="cerrar"
          style={{ height: "3rem" }}
          onClick={() => setMenuCerrado(true)}
        />
      </div>

      <nav
        className={`navegacion-principal 
        ${navFija || menuMobile ? "fixed" : ""} 
        ${menuMobile ? "m_columna" : "menu"}  ${menuCerrado ? "ocultar" : ""}`}
      >
        {/* <img src="/language.svg" alt="language" style={{ height: "3rem" }} /> */}

        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={(e) => scrollToSection(e, link.id)}
            className={`links ${seccionActiva === link.id && link.id !== "Inicio" ? "active" : ""}`}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </>
  );
}
