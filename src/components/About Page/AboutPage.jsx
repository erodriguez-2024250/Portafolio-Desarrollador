import { motion as m } from "framer-motion";
import React from "react";
import { Link } from "react-router-dom";
import myCV from "../../CV/Curriculum-André.pdf";
import { useCursorContext } from "../../context/CursorContext";

const AboutPage = () => {
  const { mouseOverEvent, mouseOutEvent } = useCursorContext();

  const skills = [
    { name: "React", percentage: 74 },
    { name: "Node.js", percentage: 85 },
    { name: "C#", percentage: 85 },
    { name: "JavaScript", percentage: 70 },
    { name: "Java", percentage: 65 },
    { name: "HTML", percentage: 87 },
    { name: "CSS", percentage: 80 },
    { name: "MySQL", percentage: 75 },
    { name: ".NET", percentage: 50 },
    { name: "Python", percentage: 85 },
  ];

  const floatingTechs = [
    { name: "React", icon: "⚛️" },
    { name: "Node.js", icon: "🟢" },
    { name: "C#", icon: "💻" },
    { name: "Python", icon: "🐍" },
    { name: "JavaScript", icon: "💛" },
    { name: "MySQL", icon: "🐬" },
    { name: "Figma", icon: "🎨" },
    { name: "Git", icon: "🔀" },
  ];

  return (
    <div className="relative w-full h-auto flex justify-start items-start pt-28 md:pt-0 px-8 md:px-20">
      {/* Main Content Layout with 2 Columns for Large Screens */}
      <div className="w-full xl1100:w-[85%] h-auto flex flex-col xl1100:flex-row justify-between items-start xl1100:ml-20 pb-20 md:pt-20 gap-12">
        
        {/* Left Column: Header, Bio & General Info (Sticky on large screens) */}
        <div className="w-full xl1100:w-[45%] flex flex-col justify-start items-start gap-8 xl1100:sticky xl1100:top-20">
          {/* Animated Header */}
          <div className="overflow-hidden w-full">
            <m.div
              initial={{ transform: "translateY(100%)" }}
              animate={{ transform: "translateY(0%)" }}
              transition={{
                duration: 0.5,
                delay: 0.75,
              }}
              className="Avegas-Royale-Regular text-[20vw] sm500:text-[22vw] xl1100:text-[9vw] leading-none"
            >
              Sobre mí
            </m.div>
          </div>

          {/* Introduction Text */}
          <div className="Avegas-Royale-Regular ml-[5%] text-[5vw] md:text-[2.5vw] xl1100:text-[1.8vw] leading-6 sm350:leading-8 sm500:leading-10 xl:leading-[2.5rem]">
            Soy Eduardo André. Un desarrollador web full-stack, diseñador y solucionador de problemas.
          </div>

          {/* Datos generales Section */}
          <div className="w-[85%] flex flex-col gap-2 text-xs leading-5 sm500:text-sm sm500:leading-7 mt-2 bg-[#2c3e5005] p-5 rounded-xl border border-[#2c3e5010]">
            <div className="font-medium text-sm sm500:text-base mb-1 text-[#2c3e50]">Datos generales:</div>
            <div><span className="font-medium">Nombre:</span> Eduardo André Rodríguez Ochoa</div>
            <div><span className="font-medium">Edad:</span> 18 años</div>
            <div><span className="font-medium">Ubicación:</span> Ciudad de Guatemala</div>
            <div><span className="font-medium">Programando desde:</span> 2024</div>
            <div>
              <span className="font-medium">Correo:</span>{" "}
              <Link
                to="mailto:andrerodriguez8a@gmail.com"
                onMouseOver={mouseOverEvent}
                onMouseOut={mouseOutEvent}
                className="underline underline-offset-2 hover:opacity-50"
              >
                andrerodriguez8a@gmail.com
              </Link>
            </div>
            <div><span className="font-medium">Teléfono:</span>+502 4588-2721</div>
          </div>

          <div className="hidden xl1100:flex flex-col gap-3 w-[85%] mt-2">
            <span className="text-xs uppercase tracking-wider font-semibold text-gray-400">Tech Stack</span>
            <div className="flex flex-wrap gap-2.5">
              {floatingTechs.map((tech, idx) => (
                <m.div
                  key={idx}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="flex items-center gap-2 px-3.5 py-2 bg-white rounded-xl border border-[#2c3e5015] shadow-sm text-xs font-medium text-[#2c3e50]"
                >
                  <span>{tech.icon}</span>
                  <span>{tech.name}</span>
                </m.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Main Content, Background, Skills, Experience & Education */}
        <div className="w-full xl1100:w-[50%] z-40 relative bg-[#f7f9fa] flex flex-col justify-start items-start gap-8">
          
          {/* Personal Background & Professional Passion Box */}
          <div className="w-full bg-white rounded-2xl border border-[#2c3e5020] p-6 shadow-sm flex flex-col gap-4">
            <div className="text-xs leading-5 sm500:text-sm sm500:leading-7">
              El punto de encuentro entre el arte y la tecnología siempre me ha fascinado y nunca he tenido miedo de sumergirme y probar, ya sea con JavaScript, CSS, Firebase o Figma. Llevo desarrollando y diseñando sitios web desde el año 2024.
            </div>
            <div className="text-xs leading-5 sm500:text-sm sm500:leading-7">
              Lo que más me entusiasma de ser desarrollador web es poder crear y diseñar cosas que tengan un propósito y resuelvan problemas reales. Va más allá de diseñar botones y sitios web; implica una pasión por diseñar experiencias y soluciones que ayuden a las personas, ya sea ayudándoles a promocionarse en línea o a realizar una compra. Apoyarse en las perspectivas del cliente, comprender sus necesidades, encontrar los problemas correctos a resolver, entregar soluciones lo más rápido posible, aprender de ellas y luego iterar y mejorar ese valor con el tiempo es la clave de un gran desarrollo web.
            </div>
          </div>

          {/* Section Separator */}
          <div className="w-full h-[1.5px] bg-[#2c3e5030] my-2"></div>

          {/* Skills Section */}
          <div className="w-full flex flex-col gap-6">
            <div className="Avegas-Royale-Regular uppercase text-xl sm500:text-2xl ml-[4%] text-[#2c3e50]">
              Nivel de habilidades:
            </div>
            <div className="w-full bg-white rounded-2xl border border-[#2c3e5020] p-6 shadow-sm flex flex-col gap-6">
              <div className="w-full text-xs sm500:text-sm flex flex-col gap-4">
                {skills.map((skill, index) => (
                  <div key={index} className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-center font-medium">
                      <span>{skill.name}</span>
                      <span>{skill.percentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-[#2c3e5020] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#2c3e50] rounded-full duration-1000 ease-out"
                        style={{ width: `${skill.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CV Download Button */}
              <div className="pt-2">
                <a
                  onMouseOver={mouseOverEvent}
                  onMouseOut={mouseOutEvent}
                  href={myCV}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="w-auto py-2 px-10 bg-[#2c3e50] text-[#f7f9fa] Avegas-Royale-Regular text-[3vw] md:text-[1.5vw] text-center rounded-full hover:opacity-50 duration-300 ease-in-out inline-block">
                    Mi CV
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Section Separator */}
          <div className="w-full h-[1.5px] bg-[#2c3e5030] my-2"></div>

          {/* Experience Section */}
          <div className="w-full flex flex-col gap-6">
            <div className="Avegas-Royale-Regular uppercase text-xl sm500:text-2xl ml-[4%] text-[#2c3e50]">
              Experiencia
            </div>
            <div className="w-full flex flex-col gap-6 text-xs leading-5 sm500:text-sm sm500:leading-7">
              {/* Card 1: Grupo Monje */}
              <div className="w-full bg-white rounded-2xl border border-[#2c3e5020] p-6 shadow-sm flex flex-col gap-6">
                <div className="flex justify-between items-start flex-wrap gap-2">
                </div>

                <div>
                  <h3 className="font-bold text-lg sm500:text-xl text-[#2c3e50]">Practicante de Desarrollo</h3>
                  <p className="text-xs sm500:text-sm opacity-75 mt-0.5">Grupo Monje (Oficinas administrativas de productos - El Gallo más Gallo)</p>
                </div>

                <p className="text-xs sm500:text-sm text-gray-600 leading-relaxed">
                  Prácticas profesionales orientadas al desarrollo y soporte en oficinas administrativas de productos de parte de El Gallo más Gallo, colaborando en entornos profesionales reales.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-[#f7f9fa] p-3.5 rounded-xl border border-gray-100 flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-gray-400">Inicio</span>
                    <span className="text-xs sm500:text-sm font-medium text-[#2c3e50]">17 de agosto de 2026</span>
                  </div>
                  <div className="bg-[#f7f9fa] p-3.5 rounded-xl border border-gray-100 flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-gray-400">Duración</span>
                    <span className="text-xs sm500:text-sm font-medium text-orange-600">400 horas</span>
                  </div>
                  <div className="bg-[#f7f9fa] p-3.5 rounded-xl border border-gray-100 flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-gray-400">Lugar</span>
                    <span className="text-xs sm500:text-sm font-medium text-[#2c3e50]">Ciudad de Guatemala</span>
                  </div>
                </div>
              </div>

              {/* Card 2: Próximamente */}
              <div className="w-full bg-white rounded-2xl border border-dashed border-gray-300 p-6 shadow-sm flex flex-col gap-4 opacity-75">
                <div className="flex justify-between items-start">
                  <span className="px-3 py-1 bg-gray-100 text-gray-500 text-xs font-semibold rounded-full tracking-wide">
                    FUTURO
                  </span>
                  <span className="px-3 py-1 bg-gray-50 text-gray-400 text-xs font-semibold rounded-full tracking-wide">
                    Próximamente...
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-base sm500:text-lg text-gray-500">Próximamente...</h3>
                  <p className="text-xs sm500:text-sm text-gray-400 mt-1">Nuevos retos profesionales, proyectos y experiencias en el área tecnológica.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Section Separator */}
          <div className="w-full h-[1.5px] bg-[#2c3e5030] my-2"></div>

          {/* Education Section */}
          <div className="w-full flex flex-col gap-6">
            <div className="Avegas-Royale-Regular uppercase text-xl sm500:text-2xl ml-[4%] text-[#2c3e50]">
              Educación
            </div>
            <div className="w-full bg-white rounded-2xl border border-[#2c3e5020] p-6 shadow-sm flex flex-col gap-6">
              <div className="w-full flex flex-col gap-4 text-xs leading-5 sm500:text-sm sm500:leading-7">
                <div className="flex flex-col">
                  <div className="font-medium leading-5 text-sm sm500:text-base text-[#2c3e50]">
                    Centro Educativo Técnico Laboral Kinal
                  </div>
                  <div className="opacity-75">
                    Cursando actualmente 6to Perito en la carrera de Informática (Diversificado)
                  </div>
                  <div className="text-xs text-gray-500 font-medium">2024 - 2026</div>
                </div>
              </div>
            </div>
          </div>

          {/* Section Separator */}
          <div className="w-full h-[1.5px] bg-[#2c3e5030] my-2"></div>

          {/* Contact Link */}
          <div className="w-full flex justify-start pb-4">
            <Link
              to="mailto:andrerodriguez8a@gmail.com"
              onMouseOver={mouseOverEvent}
              onMouseOut={mouseOutEvent}
              className="w-auto py-3 px-12 bg-[#2c3e50] text-[#f7f9fa] Avegas-Royale-Regular text-[3vw] md:text-[1.5vw] text-center rounded-full hover:opacity-50 duration-300 ease-in-out shadow-sm"
            >
              Contáctame
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AboutPage;