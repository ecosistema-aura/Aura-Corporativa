import React, { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

import imgTercerizacion from '../assets/card_tercerizacion.jpg';
import imgIntermediacion from '../assets/intermediacion_formal.jpg';
import imgPlanillas from '../assets/contrato_laboral.jpg';
import imgReclutamiento from '../assets/porque_supervision.jpg';

interface QualitySpecGroup {
  title: string;
  items: string[];
}

interface QualityMetric {
  value: string;
  label: string;
}

interface QualityLine {
  id: string;
  tabLabel: string;
  eyebrow: string;
  summary: string;
  image: string;
  imageAlt: string;
  specGroups: [QualitySpecGroup, QualitySpecGroup];
  metrics: [QualityMetric, QualityMetric];
}

const QUALITY_LINES: QualityLine[] = [
  {
    id: 'tercerizacion-operativa',
    tabLabel: 'Tercerización Operativa',
    eyebrow: 'Estándares en Terreno',
    summary:
      'Operación continua en planta y almacenes con supervisión presencial permanente, estricto cumplimiento laboral y control de indicadores en tiempo real.',
    image: imgTercerizacion,
    imageAlt: 'Centro logístico con operación supervisada por Aura Corporativa',
    specGroups: [
      {
        title: 'Protocolos SST',
        items: [
          'EPPs certificados por puesto',
          'Supervisor dedicado en sede',
          'Control de asistencia y turnos',
        ],
      },
      {
        title: 'Blindaje Legal',
        items: [
          'Contratos registrados en MTPE',
          'SCTR y seguros de ley al día',
          'Cero pasivos laborales',
        ],
      },
    ],
    metrics: [
      { value: '24-48h', label: 'Reemplazo operativo' },
      { value: '99.5%', label: 'Asistencia garantizada' },
    ],
  },
  {
    id: 'intermediacion-ley-27626',
    tabLabel: 'Intermediación Ley 27626',
    eyebrow: 'Dotación Formal',
    summary:
      'Suministro ágil de personal temporal, complementario o de suplencia bajo estricto marco normativo peruano para absorber demanda sin contingencias.',
    image: imgIntermediacion,
    imageAlt: 'Alianza formal de intermediación laboral corporativa',
    specGroups: [
      {
        title: 'Cobertura Operativa',
        items: [
          'Despliegue en 24 a 48 horas',
          'Absorción de picos estacionales',
          'Ejecutivo de cuenta asignado',
        ],
      },
      {
        title: 'Respaldo Jurídico',
        items: [
          '100% marco Ley N° 27626',
          'Registro formal ante el MTPE',
          'Defensa ante Sunafil y Sunat',
        ],
      },
    ],
    metrics: [
      { value: '100%', label: 'Blindaje MTPE' },
      { value: '0%', label: 'Contingencias laborales' },
    ],
  },
  {
    id: 'admin-planillas',
    tabLabel: 'Admin. de Planillas',
    eyebrow: 'Nómina & Auditoría',
    summary:
      'Procesamiento confidencial de haberes, beneficios sociales y declaraciones mensuales ante Sunat con trazabilidad documental abierta para su gerencia.',
    image: imgPlanillas,
    imageAlt: 'Revisión técnica de planillas y documentos laborales',
    specGroups: [
      {
        title: 'Gestión de Nómina',
        items: [
          'Boletas, CTS y gratificaciones',
          'PLAME, AFPnet y T-Registro',
          'Liquidaciones de ley al día',
        ],
      },
      {
        title: 'Auditoría Abierta',
        items: [
          'Reportes por centro de costo',
          'Acceso abierto a constancias',
          'Confidencialidad garantizada',
        ],
      },
    ],
    metrics: [
      { value: '100%', label: 'Puntualidad de pago' },
      { value: '360°', label: 'Auditoría documental' },
    ],
  },
  {
    id: 'reclutamiento-gestion',
    tabLabel: 'Reclutamiento',
    eyebrow: 'Capital Humano',
    summary:
      'Atracción y evaluación de talento operativo, técnico y administrativo con filtros rigurosos de idoneidad, antecedentes y seguimiento integral en el puesto.',
    image: imgReclutamiento,
    imageAlt: 'Equipo de selección y capacitación corporativa',
    specGroups: [
      {
        title: 'Filtros de Selección',
        items: [
          'Antecedentes penales y policiales',
          'Evaluación psicotécnica',
          'Verificación de referencias',
        ],
      },
      {
        title: 'Acompañamiento',
        items: [
          'Inducción y gestión de legajos',
          'Banco de talento activo',
          'Seguimiento en terreno',
        ],
      },
    ],
    metrics: [
      { value: '48h', label: 'Terna calificada' },
      { value: '+98%', label: 'Satisfacción B2B' },
    ],
  },
];

export const QualityCommitmentSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const instanceId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Soporte nativo de Ctrl+F (Find-in-page) para hidden="until-found"
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    panelRefs.current.forEach((panel, index) => {
      if (!panel) return;
      const onBeforeMatch = () => {
        setActiveIndex(index);
      };
      panel.addEventListener('beforematch', onBeforeMatch);
      cleanups.push(() => panel.removeEventListener('beforematch', onBeforeMatch));
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const selectTab = (index: number, focusTab = false) => {
    setActiveIndex(index);
    const tabEl = tabRefs.current[index];
    if (tabEl) {
      tabEl.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (focusTab) {
        tabEl.focus();
      }
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    const total = QUALITY_LINES.length;
    let nextIndex: number | null = null;

    if (e.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % total;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + total) % total;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = total - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      selectTab(nextIndex, true);
    }
  };

  return (
    <section
      id="compromiso-calidad"
      className="scroll-mt-24 py-20 lg:py-28 bg-[#FAFBFD] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado Editorial */}
        <div className="mb-10 lg:mb-12 reveal-up">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-0.5 w-8 bg-[#DC2626]" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#DC2626]">
              Compromiso de Calidad
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B192C] leading-tight">
            Estándares de Calidad por <span className="text-[#DC2626]">Línea de Servicio</span>
          </h2>
        </div>

        {/* Barra de Pestañas con Subrayado Limpio (una sola fila, sin wraps) */}
        <div
          role="tablist"
          aria-label="Estándares de calidad por línea de servicio"
          className="flex items-center gap-6 sm:gap-8 lg:gap-10 border-b border-slate-200 overflow-x-auto hide-scrollbar"
        >
          {QUALITY_LINES.map((line, index) => {
            const isSelected = activeIndex === index;
            const tabId = `${instanceId}-tab-${line.id}`;

            return (
              <button
                key={line.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={tabId}
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectTab(index)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`relative flex-none pb-4 pt-2 text-sm sm:text-base font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#DC2626] focus-visible:outline-offset-[-2px] ${
                  isSelected
                    ? "text-[#0B192C] after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:border-b-[3px] after:border-[#DC2626]"
                    : 'text-slate-500 hover:text-[#0B192C]'
                }`}
              >
                {line.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Paneles de Contenido Editorial Sin Cards (todos en la misma celda de grid) */}
        <div className="grid">
          {QUALITY_LINES.map((line, index) => {
            const isSelected = activeIndex === index;
            const tabId = `${instanceId}-tab-${line.id}`;

            return (
              <div
                key={line.id}
                ref={(el) => {
                  panelRefs.current[index] = el;
                }}
                role="tabpanel"
                aria-labelledby={tabId}
                hidden={isSelected ? undefined : ('until-found' as unknown as boolean)}
                className="col-start-1 row-start-1 min-w-0"
              >
                <div className="pt-10 lg:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  {/* Columna Izquierda: Narrativa Abierta + 2 Columnas de Especificaciones (Cero Cards) */}
                  <div className="lg:col-span-6 text-left">
                    <span className="block text-xs font-extrabold uppercase tracking-widest text-[#DC2626] mb-3">
                      {line.eyebrow}
                    </span>

                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal mb-8">
                      {line.summary}
                    </p>

                    <div className="border-t border-slate-200 pt-7 mb-8 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                      {line.specGroups.map((group) => (
                        <div key={group.title}>
                          <h3 className="text-base font-bold text-[#0B192C] mb-3.5">
                            {group.title}
                          </h3>
                          <ul className="space-y-2.5">
                            {group.items.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-slate-700"
                              >
                                <Check
                                  size={16}
                                  strokeWidth={2.5}
                                  className="text-[#DC2626] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    <Link
                      to="/contacto"
                      className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-[#DC2626] hover:text-[#B91C1C] active:opacity-80 transition-colors group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#DC2626] focus-visible:outline-offset-4"
                    >
                      <span>Solicitar propuesta comercial</span>
                      <ArrowRight
                        size={17}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>

                  {/* Columna Derecha: Fotografía Operativa Estática + Barra SLA Midnight Navy */}
                  <div className="lg:col-span-6">
                    <div className="overflow-hidden rounded-lg shadow-xl border border-slate-200/80 bg-[#0B192C]">
                      <div className="relative h-64 sm:h-72 lg:h-80 w-full bg-slate-900">
                        <img
                          src={line.image}
                          alt={line.imageAlt}
                          className="w-full h-full object-cover object-center block"
                          loading="lazy"
                        />
                      </div>

                      <div className="bg-[#0B192C] text-white grid grid-cols-2 divide-x divide-white/15 py-5 sm:py-6 px-4 text-center">
                        {line.metrics.map((metric) => (
                          <div key={metric.label} className="px-3">
                            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                              {metric.value}
                            </div>
                            <div className="text-xs sm:text-sm text-slate-300 mt-1 font-normal">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
