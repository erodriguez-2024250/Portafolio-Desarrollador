import { motion as m } from "framer-motion";
import React from "react";
import { Link } from "react-router-dom";
import { useCursorContext } from "../../context/CursorContext";

const WorkPage = () => {
  const { mouseOverEvent, mouseOutEvent } = useCursorContext();

  const projects = [
    {
      title: "Sistema Restaurante",
      category: "Sistema de gestión y pedidos",
      description: "Plataforma integral diseñada para la administración de un restaurante, control de mesas, toma de pedidos en tiempo real y gestión de menú.",
      skills: "React, Node.js, MongoDB, .NET, JavaScript, HTML, CSS",
      repoUrl: "https://github.com/Sistema-Bancario-IN6BV/Sistema-Restaurante-Frontend",
      image: "/images/restaurante-usuarios.jpeg",
    },
    {
      title: "Sistema Bancario",
      category: "Aplicación financiera segura",
      description: "Plataforma de banca en línea para simulación de transacciones, consulta de saldos, transferencias entre cuentas y gestión de perfiles de usuario con alta seguridad.",
      skills: "React, Node.js, MongoDB, .NET, JavaScript, HTML, CSS",
      repoUrl: "https://github.com/Sistema-Bancario-IN6BV/Sistema-Bancario-IN6BV-Frontend",
      image: "/images/banco-dashboard.png",
    },
  ];

  return (
    <div className="bg-[#2c3e50] text-[#f7f9fa] w-full min-h-screen flex flex-col xl1100:flex-row pb-28 xl1100:pb-0 pt-28 md:pt-36 xl1100:pt-0 justify-start xl1100:justify-between items-center gap-8 sm500:gap-12 md:gap-12 xl1100:gap-20 px-8 md:px-20 overflow-y-auto">
      {/* Left section with text */}
      <div className="w-full xl1100:w-[35%] h-auto xl1100:h-full flex justify-start md:justify-center xl1100:justify-end items-end xl1100:items-center">
        <div className="w-full sm350:w-3/4 h-auto flex flex-col justify-center items-start gap-4 mt-0 xl1100:mt-[20%]">
          {/* "TRABAJOS" title animation - Tamaño medio-grande */}
          <div className="overflow-hidden mb-2">
            <m.div
              initial={{ transform: "translateY(100%)" }}
              animate={{ transform: "translateY(0%)" }}
              transition={{
                duration: 0.5,
                delay: 0.5,
              }}
              className="uppercase font-semibold tracking-wider text-xl sm500:text-2xl md:text-3xl"
            >
              TRABAJOS
            </m.div>
          </div>

          {/* Description animation - Texto un poco más grande */}
          <div className="overflow-hidden">
            <m.div
              initial={{ transform: "translateY(100%)" }}
              animate={{ transform: "translateY(0%)" }}
              transition={{
                duration: 0.5,
                delay: 0.75,
              }}
              className="text-[14px] leading-6 sm500:text-[16px] sm500:leading-8"
            >
              Esta es una muestra de mis mejores trabajos y proyectos desarrollados, destacando soluciones completas como el Sistema de Restaurante y el Sistema Bancario.
            </m.div>
          </div>

          {/* Skills description animation - Texto un poco más grande */}
          <div className="overflow-hidden">
            <m.div
              initial={{ transform: "translateY(100%)" }}
              animate={{ transform: "translateY(0%)" }}
              transition={{
                duration: 0.5,
                delay: 0.75,
              }}
              className="text-[14px] leading-6 sm500:text-[16px] sm500:leading-8"
            >
              El mundo del desarrollo digital evoluciona constantemente y mis habilidades han crecido a la par durante los últimos 2 años. Sigo aprendiendo y mejorando cada día.
            </m.div>
          </div>
        </div>
      </div>

      {/* Right section with project cards */}
      <m.div
        initial={{ filter: "blur(50px)", opacity: 0 }}
        animate={{ filter: "blur(0px)", opacity: 1 }}
        transition={{
          duration: 1,
          delay: 0.25,
          ease: "easeOut",
        }}
        className="w-full xl1100:w-[55%] h-auto xl1100:h-full flex justify-center items-start xl1100:items-center py-10"
      >
        <div className="w-full md:w-[90%] xl1100:w-full flex flex-col justify-center items-start gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="w-full bg-[#ffffff08] border border-[#ffffff15] rounded-2xl p-6 flex flex-col gap-5 backdrop-blur-sm shadow-xl"
            >
              {/* Project Image Preview */}
              <div className="w-full h-48 rounded-xl overflow-hidden border border-[#ffffff10]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 duration-500 ease-in-out"
                />
              </div>

              {/* Title & Category */}
              <div className="flex flex-col gap-1">
                <div className="uppercase text-[8vw] sm500:text-[6vw] xl1100:text-[3vw] tracking-tighter">
                  <div className="Avegas-Royale-Regular leading-[100%]">
                    {project.title}
                  </div>
                </div>
                <div className="flex justify-start items-center gap-2 md:gap-4">
                  <div className="w-2 h-[1px] bg-[#f7f9fa]"></div>
                  <div className="text-[12px] md:text-sm font-medium uppercase text-[#f7f9fa80]">
                    {project.category}
                  </div>
                </div>
              </div>

              {/* Description - Texto un poco más grande */}
              <p className="text-sm sm500:text-base text-[#f7f9fae6] leading-relaxed">
                {project.description}
              </p>

              {/* Skills Learned */}
              <div className="flex flex-col gap-1.5 bg-[#00000020] p-4 rounded-xl border border-[#ffffff08]">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#f7f9fa60]">
                  Habilidades aplicadas / aprendidas:
                </span>
                <span className="text-sm sm500:text-base font-medium text-[#f7f9fa]">
                  {project.skills}
                </span>
              </div>

              {/* Repository Link Button */}
              <div className="pt-1">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  onMouseOver={mouseOverEvent}
                  onMouseOut={mouseOutEvent}
                  className="inline-block w-auto py-2.5 px-8 bg-[#f7f9fa] text-[#2c3e50] font-semibold text-xs md:text-sm text-center rounded-full hover:opacity-80 duration-300 ease-in-out shadow-sm"
                >
                  Ver Repositorio
                </a>
              </div>
            </div>
          ))}
        </div>
      </m.div>
    </div>
  );
};

export default WorkPage;