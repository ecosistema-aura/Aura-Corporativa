import React from 'react';
import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { FaqSection } from '../components/FaqSection';
import { 
  ArrowRight,
  Phone
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

import cardTercerizacion from '../assets/card_tercerizacion.jpg';
import intermediacionFormal from '../assets/intermediacion_formal.jpg';
import cardBlogNoticias from '../assets/card_blog_noticias.jpg';
import cardEquipoNosotros from '../assets/card_equipo_nosotros.jpg';
import bannerCorporativo from '../assets/banner_corporativo.jpg';
import logisticaDistribucion from '../assets/logistica_distribucion.jpg';

interface LandingPageProps {
  onOpenPrivacy?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = () => {
  // 1. Servicios Principales en Formato Resumido y Esencial (Preservando Imágenes con Enlace Directo a Servicios)
  const coreServices = [
    {
      id: 'tercerizacion-personal',
      number: '01',
      category: 'Outsourcing Operativo',
      title: 'Tercerización de Personal',
      desc: 'Externalización estratégica y supervisión en sede de personal calificado para almacenes, logística y plantas industriales.',
      image: cardTercerizacion,
      link: '/servicios#tercerizacion-personal'
    },
    {
      id: 'administracion-planillas',
      number: '02',
      category: 'Payroll & Nóminas',
      title: 'Administración de Planillas',
      desc: 'Cálculo confidencial de haberes, beneficios de ley y declaraciones ante Sunat y AFPnet con cero contingencias laborales.',
      image: cardBlogNoticias,
      link: '/servicios#administracion-planillas'
    },
    {
      id: 'gestion-integral-personal',
      number: '03',
      category: 'Capital Humano & Selección',
      title: 'Gestión Integral del Personal',
      desc: 'Atracción ágil de talento calificado, gestión de legajos y acompañamiento continuo en todo el ciclo laboral del colaborador.',
      image: cardEquipoNosotros,
      link: '/servicios#gestion-integral-personal'
    },
    {
      id: 'soporte-administrativo',
      number: '04',
      category: 'Eficiencia Operativa',
      title: 'Soporte Administrativo',
      desc: 'Gestión documentaria rigurosa, archivo de contratos y control de procesos para optimizar los tiempos de su empresa.',
      image: intermediacionFormal,
      link: '/servicios#soporte-administrativo'
    }
  ];

  return (
    <main className="grow font-sans bg-white text-slate-800">
      {/* =========================================================================
          1. HERO PRINCIPAL CINEMATOGRÁFICO (AZUL OSCURO - INTACTO)
         ========================================================================= */}
      <Hero />

      {/* =========================================================================
          2. SOLIDEZ EMPRESARIAL & CIFRAS (INTERCALADO: FONDO BLANCO)
         ========================================================================= */}
      <section className="py-20 lg:py-24 surface-relief-light border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16 text-center md:text-left mx-auto md:mx-0 reveal-up">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <span className="h-0.5 w-10 bg-[#DC2626]" />
              <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-slate-500">
                Solidez Empresarial
              </span>
              <span className="h-0.5 w-10 bg-[#DC2626] md:hidden" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Soluciones integrales en Gestión Humana, Tercerización y Planillas en el Perú
            </h2>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Somos un aliado estratégico que absorbe la complejidad operativa y laboral de su empresa. Diseñamos modelos a la medida para garantizar máxima productividad, continuidad en terreno y estricto cumplimiento del marco legal ante Sunafil y Sunat.
            </p>
          </div>

          {/* Cifras de Respaldo en Cajas Claras y Sobrias */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 reveal-stagger">
            <div className="p-6 rounded-xl card-relief-light border border-slate-200/90 hover:border-slate-300 hover:shadow-md transition-all text-left reveal-up">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#DC2626] tracking-tight">
                100%
              </div>
              <div className="text-sm sm:text-base font-bold text-slate-900 mt-2">
                Cumplimiento Legal
              </div>
              <div className="text-xs text-slate-500 mt-1 font-normal">
                Sunafil & Sunat al día
              </div>
            </div>

            <div className="p-6 rounded-xl card-relief-light border border-slate-200/90 hover:border-slate-300 hover:shadow-md transition-all text-left reveal-up">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#DC2626] tracking-tight">
                24-48h
              </div>
              <div className="text-sm sm:text-base font-bold text-slate-900 mt-2">
                Tiempo de Respuesta
              </div>
              <div className="text-xs text-slate-500 mt-1 font-normal">
                Cobertura y reemplazos ágiles
              </div>
            </div>

            <div className="p-6 rounded-xl card-relief-light border border-slate-200/90 hover:border-slate-300 hover:shadow-md transition-all text-left reveal-up">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
                Nacional
              </div>
              <div className="text-sm sm:text-base font-bold text-slate-900 mt-2">
                Cobertura Operativa
              </div>
              <div className="text-xs text-slate-500 mt-1 font-normal">
                Costa, Sierra y Selva
              </div>
            </div>

            <div className="p-6 rounded-xl card-relief-light border border-slate-200/90 hover:border-slate-300 hover:shadow-md transition-all text-left reveal-up">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#DC2626] tracking-tight">
                0%
              </div>
              <div className="text-sm sm:text-base font-bold text-slate-900 mt-2">
                Contingencias
              </div>
              <div className="text-xs text-slate-500 mt-1 font-normal">
                Blindaje normativo total
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. LÍNEAS DE ESPECIALIDAD (GALERÍA FULL-BLEED ANCHO COMPLETO CON HOVER)
         ========================================================================= */}
      <section id="lineas-especialidad" className="pt-20 lg:pt-24 pb-0 surface-relief-dark text-white border-b border-slate-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Encabezado Principal Centrado */}
          <div className="max-w-3xl mx-auto mb-12 sm:mb-16 text-center reveal-up">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="h-0.5 w-10 bg-[#DC2626]" />
              <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-slate-300">
                Líneas de Especialidad
              </span>
              <span className="h-0.5 w-10 bg-[#DC2626]" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Servicios Diseñados para Impulsar su <span className="text-[#DC2626]">Rentabilidad</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
              Modelos operativos ágiles y flexibles para delegar personal y nóminas con absoluta seguridad jurídica.
            </p>
          </div>

        </div>

        {/* Galería Edge-to-Edge: 4 imágenes abarcando todo el ancho de la sección debajo del subtítulo */}
        <div className="w-full border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 reveal-up">
          {coreServices.map((service) => {
            return (
              <div
                key={service.id}
                tabIndex={0}
                className="group relative h-[340px] sm:h-[420px] lg:h-[520px] overflow-hidden bg-[#071321] border-b border-white/10 last:border-b-0 sm:[&:nth-child(n+3)]:border-b-0 sm:odd:border-r lg:border-b-0 lg:border-r lg:last:border-r-0 focus:outline-none cursor-pointer"
              >
                {/* Imagen Full-Bleed con animación de acercamiento en hover */}
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110 group-focus-within:scale-110"
                  loading="lazy"
                />

                {/* Gradiente inferior por defecto para legibilidad del subtítulo de la imagen */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071321] via-[#071321]/35 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-95 group-focus-within:opacity-95" />

                {/* Velo oscuro atmosférico al pasar el cursor */}
                <div className="absolute inset-0 bg-[#071321]/55 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100" />

                {/* Barra superior roja animada en hover */}
                <div className="absolute top-0 inset-x-0 h-1 bg-[#DC2626] origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-within:scale-x-100" />

                {/* Contenido inferior: en default solo subtítulo; al hacer hover aparece el botón */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col justify-end text-left">
                  <span className="block h-0.5 w-8 bg-[#DC2626] mb-3 transition-all duration-500 ease-out group-hover:w-14 group-focus-within:w-14" />
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug">
                    {service.title}
                  </h3>

                  {/* Contenedor del botón colapsado por defecto y revelado con animación en hover */}
                  <div className="grid grid-rows-[0fr] opacity-0 pointer-events-none transition-all duration-500 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100 group-focus-within:pointer-events-auto">
                    <div className="overflow-hidden">
                      <div className="pt-4">
                        <Link
                          to={service.link}
                          className="inline-flex items-center gap-2 px-5 py-3 bg-[#DC2626] hover:bg-red-700 active:scale-95 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-black/40 cursor-pointer"
                        >
                          <span>Ver Servicio</span>
                          <ArrowRight size={15} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          4. IMPACTO POR INDUSTRIA (BENTO GRID EJECUTIVO ASIMÉTRICO)
         ========================================================================= */}
      <section className="py-20 lg:py-24 surface-relief-light border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 reveal-up">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="h-0.5 w-10 bg-[#DC2626]" />
              <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-slate-500">
                Impacto por Industria
              </span>
              <span className="h-0.5 w-10 bg-[#DC2626]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Sectores que Confían en Nuestro <span className="text-[#DC2626]">Respaldo</span>
            </h2>
            <p className="mt-3 text-base text-slate-600 max-w-2xl mx-auto font-normal">
              Equipos operativos y administrativos bajo gestión integral, cumplimiento normativo y cobertura inmediata.
            </p>
          </div>

          {/* Bento Grid Asimétrico */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            {/* Bloque Izquierdo Destacado (Logística & Centros de Distribución) */}
            <div className="lg:col-span-5 relative overflow-hidden bg-[#071321] border border-slate-800 shadow-xl min-h-[380px] lg:min-h-[450px] p-7 sm:p-9 flex flex-col justify-between text-left reveal-up">
              <img
                src={logisticaDistribucion}
                alt="Logística y Centros de Distribución"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071321]/95 via-[#071321]/35 to-[#071321]/55" />

              {/* Métrica Principal */}
              <div className="relative z-10 drop-shadow-md">
                <div className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-none">
                  <span className="text-[#DC2626]">24–</span>
                  <span className="text-white">48h</span>
                </div>
                <p className="mt-2 text-xs sm:text-sm font-medium text-slate-200">
                  Tiempo de respuesta estándar
                </p>
              </div>

              {/* Contenido Sectorial + Etiquetas */}
              <div className="relative z-10 mt-10">
                <span className="block h-0.5 w-10 bg-[#DC2626] mb-3.5" />
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug mb-2.5">
                  Logística &amp; Centros de Distribución
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal mb-5">
                  Continuidad de turnos operativos, cuadrillas especializadas y cumplimiento SCTR al 100%.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Picking', 'Estiba', 'Montacargas', 'Inventarios'].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-semibold text-white bg-white/10 border border-white/25"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Columna Derecha Bento (1 Tarjeta Ancha + 2 Inferiores) */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
              {/* Tarjeta Superior Ancha: Retail & Consumo Masivo */}
              <div className="md:col-span-2 card-relief-light border border-slate-200/90 border-t-4 border-t-[#DC2626] p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-left reveal-up">
                <div className="max-w-lg">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mb-2">
                    Retail &amp; Consumo Masivo
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                    Control efectivo de alta rotación, reposición en sala y cobertura puntual en temporadas de alta demanda.
                  </p>
                </div>

                <div className="shrink-0 pt-4 sm:pt-0 sm:pl-6 border-t sm:border-t-0 sm:border-l border-slate-200 flex sm:flex-col items-center sm:items-end justify-center text-left sm:text-right">
                  <div>
                    <div className="text-3xl sm:text-4xl font-extrabold text-[#DC2626] tracking-tight leading-none">
                      100%
                    </div>
                    <div className="text-xs font-bold text-slate-800 uppercase tracking-wider mt-1.5">
                      Cobertura
                    </div>
                  </div>
                </div>
              </div>

              {/* Tarjeta Inferior Izquierda: Soporte Corporativo & BPO */}
              <div className="card-relief-light border border-slate-200/90 p-7 flex flex-col justify-between gap-6 text-left reveal-up">
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight mb-3">
                    Soporte Corporativo &amp; BPO
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    Personal administrativo calificado, recepción y back-office validado con filtros rigurosos.
                  </p>
                </div>
                <div>
                  <span className="inline-block px-3.5 py-1.5 bg-[#071321] text-white text-xs font-bold tracking-wide">
                    Blindaje Sunafil
                  </span>
                </div>
              </div>

              {/* Tarjeta Inferior Derecha: Servicios Generales & Planta */}
              <div className="card-relief-light border border-slate-200/90 p-7 flex flex-col justify-between gap-6 text-left reveal-up">
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight mb-3">
                    Servicios Generales &amp; Planta
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    Higiene industrial, limpieza técnica y cuadrillas auxiliares de operación continua en sede.
                  </p>
                </div>
                <div>
                  <span className="inline-block px-3.5 py-1.5 bg-[#DC2626] text-white text-xs font-bold tracking-wide">
                    Supervisión Continua
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. PREGUNTAS FRECUENTES (FAQ DIRECTO EN INICIO)
         ========================================================================= */}
      <FaqSection />

      {/* =========================================================================
          7. BANNER PANORÁMICO FINAL DE CONTACTO (INTERCALADO: FONDO AZUL OSCURO)
         ========================================================================= */}
      <section className="relative text-white py-20 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={bannerCorporativo}
            alt="Aura Corporativa Sedes"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071321]/95 via-[#071321]/90 to-[#071321]/85" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-0.5 w-10 bg-[#DC2626]" />
            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-red-400">
              Atención Inmediata a Empresas
            </span>
            <span className="h-0.5 w-10 bg-[#DC2626]" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight mb-4 text-white leading-tight">
            ¿Listo para optimizar la gestión de personal en su organización?
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
            Contáctenos hoy mismo para recibir una evaluación preliminar de sus requerimientos de personal y nóminas sin compromiso.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#DC2626] hover:bg-red-700 active:scale-95 text-white font-bold text-base rounded-md transition-all shadow-lg shadow-red-900/40 cursor-pointer"
            >
              <span>Solicitar Asesoría</span>
              <ArrowRight size={18} />
            </Link>
            <a
              href={'tel:' + siteConfig.contact.phone.value}
              className="inline-flex items-center gap-2 px-8 py-4 bg-transparent hover:bg-white hover:text-slate-900 text-white font-semibold text-base rounded-md transition-all border-2 border-white/80 cursor-pointer"
            >
              <Phone size={18} />
              <span>{siteConfig.contact.phone.display}</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default LandingPage;
