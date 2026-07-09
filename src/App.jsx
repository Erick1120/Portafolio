import BackgroundParticles from "./assets/Particles";
import Card from "./assets/Card";
import Navegacion from "./assets/Nav";
import cards from "./assets/cards";
import Formulario from "./assets/Form";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
const svgs = import.meta.glob("/src/svg/*.svg", { eager: true });
const listaImagenes = Object.keys(svgs);
const AOS_DURATION = 1000;

function App() {
  useEffect(() => {
    AOS.init({
      duration: AOS_DURATION, // duración de animación
    });
  }, []);

  return (
    <>
      <header id="Inicio">
        <div className="contenedor">
          <Navegacion />
          <div className="texto_header" data-aos="zoom-in">
            <h1> Erick Robayo</h1>
            <h4>Desarrollador Web/Ingeniero Mecatrónico</h4>
          </div>
        </div>
      </header>
      <section id="About_me">
        <BackgroundParticles />
        <div className="about_me" data-aos="fade-up">
          <h2>Sobre Mi</h2>
          <p className="descripcion">
            Soy un ingeniero mecatrónico apasionado por crear soluciones
            innovadoras que combinan tecnología, diseño y funcionalidad.
            Desarrollo sitios web atractivos y eficientes, me motiva optimizar y
            automatizar procesos, utilizando herramientas modernas para resolver
            problemas de forma creativa y generar resultados de alto impacto.
          </p>
          
          <h2>Mi Stack Tecnológico</h2>
          <div className="tecnologias-grid">
            {listaImagenes.map((imagen) => {
              const nombreOriginal = imagen.split("/").pop().replace(".svg", "");
              let nombre = nombreOriginal;
              
              if (nombreOriginal === "javascript") nombre = "JavaScript";
              else if (nombreOriginal === "mysql") nombre = "MySQL";
              else if (nombreOriginal === "php") nombre = "PHP";
              else if (nombreOriginal === "css") nombre = "CSS";
              else if (nombreOriginal === "html") nombre = "HTML";
              else if (nombreOriginal === "sass") nombre = "Sass";
              else if (nombreOriginal === "react") nombre = "React";
              else if (nombreOriginal === "python") nombre = "Python";
              else if (nombreOriginal === "claude") nombre = "Claude AI";
              else if (nombreOriginal === "express") nombre = "Express.js";
              else if (nombreOriginal === "n8n") nombre = "n8n";
              else if (nombreOriginal === "github") nombre = "GitHub";
              else nombre = nombreOriginal.charAt(0).toUpperCase() + nombreOriginal.slice(1);

              const url = svgs[imagen].default || svgs[imagen];
              return (
                <div
                  key={imagen}
                  className={`tecnologia-badge ${nombreOriginal}-badge`}
                >
                  <div className="icon-wrapper">
                    <img
                      src={url}
                      alt={nombre}
                      className={nombreOriginal === "github" ? "github-icon" : ""}
                    />
                  </div>
                  <span className="tech-name">{nombre}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section id="Projects" className="projects">
        <h3>Portafolio</h3>
        <p>Aca tienes un vistazo de mis proyectos.</p>
        <div className="projects_cards" data-aos="fade-up">
          {cards.map((card, index) => (
            <Card
              key={card.name}
              index={index}
              folder={card.folder}
              title={card.name}
              text={card.text}
              text2={card.text2}
              tools={card.tools}
            />
          ))}
        </div>
      </section>
      <section id="Contact">
        <div className="contact" data-aos="fade-up">
          <h2>Contacto</h2>
          <Formulario />
        </div>
      </section>
      <footer>
        <p>© 2026 Erick Robayo | Todos los derechos reservados.</p>
      </footer>
    </>
  );
}

export default App;
