import { motion as m } from "framer-motion";
import React from "react";
import { Link } from "react-router-dom";
import { useCursorContext } from "../../context/CursorContext";

const ContactPage = () => {
  const { mouseOverEvent, mouseOutEvent } = useCursorContext();

  return (
    <div className="bg-[#2c3e50] text-[#f7f9fa] w-full h-screen flex flex-col justify-center items-center px-6 md:px-24 overflow-hidden relative">
      
      {/* Fondo decorativo sutil */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#ffffff03] rounded-full blur-3xl pointer-events-none" />

      {/* Main Content Wrapper - Centrado */}
      <div className="w-full max-w-2xl h-auto flex flex-col items-center text-center gap-6 z-10">
        
        {/* Animated Greeting */}
        <div className="overflow-hidden">
          <m.div
            initial={{ transform: "translateY(100%)", opacity: 0 }}
            animate={{ transform: "translateY(0%)", opacity: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.3,
              ease: [0.25, 1, 0.5, 1],
            }}
            className="text-[16vw] sm:text-[13vw] md:text-[11vw] Avegas-Royale-Regular leading-none tracking-tight text-[#f7f9fa]"
          >
            ¡Hola!
          </m.div>
        </div>

        {/* Subtitle / Rol */}
        <div className="overflow-hidden">
          <m.div
            initial={{ transform: "translateY(50%)", opacity: 0 }}
            animate={{ transform: "translateY(0%)", opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-xs md:text-sm tracking-widest uppercase text-[#f7f9fa80] font-semibold"
          >
            Desarrollador Full-Stack Junior
          </m.div>
        </div>

        {/* Contact Information Box */}
        <div className="overflow-hidden pt-2 w-full">
          <m.div
            initial={{ transform: "translateY(50%)", opacity: 0 }}
            animate={{ transform: "translateY(0%)", opacity: 1 }}
            transition={{
              duration: 0.5,
              delay: 0.7,
            }}
            className="w-full flex flex-col items-center gap-6 bg-[#ffffff05] border border-[#ffffff10] p-6 md:p-8 rounded-2xl backdrop-blur-sm shadow-xl"
          >
            {/* Introduction Text */}
            <div className="text-sm md:text-base leading-relaxed text-[#f7f9fae6] text-center">
              ¿Buscas un desarrollador Full-Stack junior apasionado, creativo y con muchas ganas de aportar valor a un equipo dinámico? Hablemos y construyamos algo increíble juntos.
            </div>

            {/* Divider */}
            <div className="w-full h-[1px] bg-[#ffffff10]" />

            {/* Contact Details */}
            <div className="text-sm md:text-base flex flex-col sm:flex-row sm:gap-12 gap-4 justify-center items-center w-full">
              <div className="flex flex-col items-center gap-1">
                <span className="text-xs uppercase tracking-wider text-[#f7f9fa60]">Correo</span>
                <Link
                  to="mailto:andrerodriguez8a@gmail.com"
                  onMouseOver={mouseOverEvent}
                  onMouseOut={mouseOutEvent}
                  className="font-medium underline underline-offset-4 decoration-[#f7f9fa40] hover:decoration-[#f7f9fa] transition-all"
                >
                  andrerodriguez8a@gmail.com
                </Link>
              </div>

              <div className="flex flex-col items-center gap-1">
                <span className="text-xs uppercase tracking-wider text-[#f7f9fa60]">Teléfono</span>
                <Link
                  to="tel:+50245882721"
                  onMouseOver={mouseOverEvent}
                  onMouseOut={mouseOutEvent}
                  className="font-medium underline underline-offset-4 decoration-[#f7f9fa40] hover:decoration-[#f7f9fa] transition-all"
                >
                  +502 4588-2721
                </Link>
              </div>

              <div className="flex flex-col items-center gap-1">
                <span className="text-xs uppercase tracking-wider text-[#f7f9fa60]">Redes</span>
                <Link
                  to="https://www.linkedin.com/in/eduardo-rodriguez-7812a7425/"
                  target="_blank"
                  onMouseOver={mouseOverEvent}
                  onMouseOut={mouseOutEvent}
                  className="font-medium underline underline-offset-4 decoration-[#f7f9fa40] hover:decoration-[#f7f9fa] transition-all"
                >
                  LinkedIn
                </Link>
              </div>
            </div>
          </m.div>
        </div>

      </div>
    </div>
  );
};

export default ContactPage;