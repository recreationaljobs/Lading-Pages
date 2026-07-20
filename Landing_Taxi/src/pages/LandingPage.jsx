import {
  useEffect,
  useState,
} from "react";

import {
  ArrowRight,
  BarChart3,
  BellRing,
  Building2,
  CalendarDays,
  CarFront,
  CarTaxiFront,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  Fuel,
  Gauge,
  HandCoins,
  LayoutDashboard,
  LockKeyhole,
  Menu,
  ReceiptText,
  Route,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Wallet,
  Wrench,
  X,
  Zap,
} from "lucide-react";

const ADMIN_URL =
  "https://taxiadmin.servitaxitortuguero.com/login";

const enlacesNavegacion = [
  {
    nombre: "Inicio",
    enlace: "#inicio",
  },
  {
    nombre: "Módulos",
    enlace: "#modulos",
  },
  {
    nombre: "Beneficios",
    enlace: "#beneficios",
  },
  {
    nombre: "Seguridad",
    enlace: "#seguridad",
  },
];

const modulos = [
  {
    icono: LayoutDashboard,
    titulo: "Dashboard inteligente",
    descripcion:
      "Consulta ingresos, jornadas, gastos, alertas y el estado general de la operación.",
    color:
      "border-yellow-400/20 bg-yellow-400/10 text-yellow-300",
  },
  {
    icono: CalendarDays,
    titulo: "Jornadas diarias",
    descripcion:
      "Registra kilometraje inicial, kilometraje final, ingresos y ganancias por conductor.",
    color:
      "border-blue-400/20 bg-blue-400/10 text-blue-300",
  },
  {
    icono: Users,
    titulo: "Conductores",
    descripcion:
      "Administra perfiles, licencias, porcentajes de pago y estados de los conductores.",
    color:
      "border-violet-400/20 bg-violet-400/10 text-violet-300",
  },
  {
    icono: CarTaxiFront,
    titulo: "Vehículos",
    descripcion:
      "Controla kilometraje, disponibilidad, asignaciones y condición de cada vehículo.",
    color:
      "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
  },
  {
    icono: Route,
    titulo: "Asignaciones",
    descripcion:
      "Relaciona vehículos con conductores activos para organizar correctamente la flota.",
    color:
      "border-cyan-400/20 bg-cyan-400/10 text-cyan-300",
  },
  {
    icono: Wallet,
    titulo: "Gastos operativos",
    descripcion:
      "Registra combustible, reparaciones y otros gastos relacionados con la operación.",
    color:
      "border-rose-400/20 bg-rose-400/10 text-rose-300",
  },
  {
    icono: HandCoins,
    titulo: "Adelantos y abonos",
    descripcion:
      "Controla dinero entregado, abonos realizados y saldos pendientes por conductor.",
    color:
      "border-orange-400/20 bg-orange-400/10 text-orange-300",
  },
  {
    icono: ReceiptText,
    titulo: "Liquidaciones",
    descripcion:
      "Procesa pagos, registra jornadas liquidadas y genera recibos detallados.",
    color:
      "border-green-400/20 bg-green-400/10 text-green-300",
  },
  {
    icono: Wrench,
    titulo: "Mantenimiento",
    descripcion:
      "Recibe alertas por fecha o kilometraje para mantener cada unidad disponible.",
    color:
      "border-amber-400/20 bg-amber-400/10 text-amber-300",
  },
];

const beneficios = [
  {
    icono: Zap,
    titulo: "Operación más rápida",
    descripcion:
      "Reduce tareas manuales y consulta información importante desde una sola plataforma.",
  },
  {
    icono: Smartphone,
    titulo: "Diseño adaptable",
    descripcion:
      "Los conductores pueden iniciar y cerrar jornadas directamente desde su teléfono.",
  },
  {
    icono: BellRing,
    titulo: "Notificaciones automáticas",
    descripcion:
      "Recibe recordatorios para apertura, cierre de jornadas y mantenimiento vehicular.",
  },
  {
    icono: CircleDollarSign,
    titulo: "Control financiero",
    descripcion:
      "Compara ingresos, gastos, adelantos y liquidaciones con información actualizada.",
  },
];

const roles = [
  {
    icono: ShieldCheck,
    nombre: "Superadministrador",
    descripcion:
      "Control completo de sucursales, usuarios, vehículos y configuración.",
    acceso: "Acceso total",
  },
  {
    icono: Building2,
    nombre: "Administrador de sucursal",
    descripcion:
      "Administración operativa y financiera exclusiva de su sucursal.",
    acceso: "Acceso local",
  },
  {
    icono: CarTaxiFront,
    nombre: "Taxista",
    descripcion:
      "Acceso a jornadas, gastos, adelantos y datos de su propia operación.",
    acceso: "Acceso personal",
  },
];

const Logo = ({
  compacto = false,
}) => {
  return (
    <a
      href="#inicio"
      className="flex shrink-0 items-center gap-3"
      aria-label="Servi Taxi Tortuguero"
    >
      <span
        className={`relative grid place-items-center overflow-hidden border border-yellow-400/30 bg-gradient-to-br from-yellow-200 via-yellow-400 to-yellow-500 text-slate-950 shadow-[0_12px_32px_rgba(245,184,0,0.20)] ${
          compacto
            ? "h-10 w-10 rounded-xl"
            : "h-12 w-12 rounded-2xl"
        }`}
      >
        <span className="absolute -inset-y-10 left-[-45%] w-8 rotate-12 bg-white/40 animate-[brillo_4.5s_ease-in-out_infinite]" />

        <CarTaxiFront
          size={compacto ? 21 : 25}
          className="relative z-10"
        />
      </span>

      <span className="grid leading-none">
        <strong
          className={
            compacto
              ? "text-sm text-white"
              : "text-base text-white"
          }
        >
          Servi Taxi
        </strong>

        <small
          className={`mt-1 font-black uppercase tracking-[0.22em] text-yellow-400 ${
            compacto
              ? "text-[8px]"
              : "text-[10px]"
          }`}
        >
          Tortuguero
        </small>
      </span>
    </a>
  );
};

const DashboardPreview = () => {
  const actividades = [
    {
      icono: CheckCircle2,
      titulo: "Jornada cerrada",
      descripcion: "Unidad TX-08",
      estilo:
        "bg-emerald-400/10 text-emerald-300",
    },
    {
      icono: Wrench,
      titulo: "Mantenimiento próximo",
      descripcion: "Unidad TX-12",
      estilo:
        "bg-yellow-400/10 text-yellow-300",
    },
    {
      icono: ReceiptText,
      titulo: "Liquidación registrada",
      descripcion: "Pago procesado",
      estilo:
        "bg-blue-400/10 text-blue-300",
    },
  ];

  return (
    <div className="relative mx-auto grid min-h-[570px] w-full max-w-[700px] place-items-center lg:min-h-[610px]">
      <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-blue-600/25 blur-[100px]" />
      <div className="absolute bottom-16 right-2 h-72 w-72 rounded-full bg-yellow-400/20 blur-[100px]" />

      <div className="landing-dashboard relative z-10 w-full overflow-hidden rounded-[26px] border border-slate-400/20 bg-slate-950/90 shadow-[0_65px_140px_rgba(0,0,0,0.62)] backdrop-blur-2xl">
        <div className="flex min-h-12 items-center gap-4 border-b border-slate-700/50 bg-slate-900/80 px-4">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-500" />
            <span className="h-2 w-2 rounded-full bg-yellow-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
          </div>

          <div className="flex items-center gap-2 text-[11px] font-bold text-slate-300">
            <ShieldCheck size={15} />
            Panel administrativo
          </div>

          <div className="ml-auto flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[8px] font-black tracking-wider text-emerald-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_0_5px_rgba(52,211,153,0.10)]" />
            EN LÍNEA
          </div>
        </div>

        <div className="grid min-h-[440px] grid-cols-[54px_minmax(0,1fr)] sm:grid-cols-[62px_minmax(0,1fr)]">
          <aside className="flex flex-col items-center gap-3 border-r border-slate-700/40 bg-slate-900/45 px-2 py-4">
            <span className="mb-2 grid h-9 w-9 place-items-center rounded-xl bg-yellow-400 text-slate-950">
              <CarTaxiFront size={21} />
            </span>

            {[
              LayoutDashboard,
              CalendarDays,
              CarFront,
              Wallet,
              Wrench,
            ].map(
              (Icono, index) => (
                <span
                  key={index}
                  className={`grid h-9 w-9 place-items-center rounded-xl ${
                    index === 0
                      ? "bg-yellow-400/10 text-yellow-300 ring-1 ring-yellow-400/20"
                      : "text-slate-600"
                  }`}
                >
                  <Icono size={17} />
                </span>
              )
            )}
          </aside>

          <div className="min-w-0 p-3 sm:p-5">
            <div className="flex items-center justify-between">
              <div className="grid gap-1">
                <small className="text-[8px] font-black uppercase tracking-[0.12em] text-slate-500">
                  Resumen operativo
                </small>

                <strong className="text-lg text-white sm:text-xl">
                  Dashboard
                </strong>
              </div>

              <span className="grid h-9 w-9 place-items-center rounded-xl border border-slate-700/60 bg-slate-800/70 text-slate-300">
                <Users size={17} />
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-1.5 sm:gap-2.5">
              <article className="min-w-0 rounded-2xl border border-slate-700/50 bg-gradient-to-br from-slate-800/80 to-slate-900/70 p-2.5 sm:p-3">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-400/10 text-emerald-300">
                  <CircleDollarSign
                    size={17}
                  />
                </span>

                <small className="mt-3 block truncate text-[6px] font-black uppercase text-slate-500 sm:text-[8px]">
                  Ingreso del día
                </small>

                <strong className="mt-1 block truncate text-xs text-white sm:text-base">
                  C$ 18,450
                </strong>

                <em className="mt-1 block text-[7px] not-italic text-emerald-300">
                  +12.4%
                </em>
              </article>

              <article className="min-w-0 rounded-2xl border border-slate-700/50 bg-gradient-to-br from-slate-800/80 to-slate-900/70 p-2.5 sm:p-3">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-blue-400/10 text-blue-300">
                  <Route size={17} />
                </span>

                <small className="mt-3 block truncate text-[6px] font-black uppercase text-slate-500 sm:text-[8px]">
                  Jornadas
                </small>

                <strong className="mt-1 block text-xs text-white sm:text-base">
                  24
                </strong>

                <em className="mt-1 block text-[7px] not-italic text-slate-500">
                  18 cerradas
                </em>
              </article>

              <article className="min-w-0 rounded-2xl border border-slate-700/50 bg-gradient-to-br from-slate-800/80 to-slate-900/70 p-2.5 sm:p-3">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-yellow-400/10 text-yellow-300">
                  <CarTaxiFront
                    size={17}
                  />
                </span>

                <small className="mt-3 block truncate text-[6px] font-black uppercase text-slate-500 sm:text-[8px]">
                  Vehículos
                </small>

                <strong className="mt-1 block text-xs text-white sm:text-base">
                  16
                </strong>

                <em className="mt-1 block text-[7px] not-italic text-slate-500">
                  14 activos
                </em>
              </article>
            </div>

            <div className="mt-3 grid gap-3 xl:grid-cols-[minmax(0,1.55fr)_minmax(145px,0.8fr)]">
              <div className="rounded-2xl border border-slate-700/50 bg-slate-900/60 p-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="grid gap-1">
                    <small className="text-[7px] font-black uppercase text-slate-500">
                      Rendimiento semanal
                    </small>

                    <strong className="text-[11px] text-white">
                      Ingresos y gastos
                    </strong>
                  </div>

                  <span className="rounded-lg bg-slate-800 px-2 py-1 text-[7px] font-bold text-slate-400">
                    Esta semana
                  </span>
                </div>

                <div className="relative mt-3 h-36 overflow-hidden">
                  <div className="absolute inset-x-0 bottom-5 top-1 flex flex-col justify-between">
                    {[1, 2, 3, 4].map(
                      (linea) => (
                        <span
                          key={linea}
                          className="h-px bg-slate-700/30"
                        />
                      )
                    )}
                  </div>

                  <svg
                    viewBox="0 0 520 190"
                    className="absolute inset-x-0 bottom-5 h-28 w-full overflow-visible"
                    aria-label="Gráfico de ingresos"
                  >
                    <defs>
                      <linearGradient
                        id="ingresoRelleno"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#f5b800"
                          stopOpacity="0.45"
                        />

                        <stop
                          offset="100%"
                          stopColor="#f5b800"
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>

                    <path
                      d="M0 150 C55 135 70 95 120 110 C170 125 190 55 250 78 C310 100 345 28 405 52 C450 70 480 25 520 36 L520 190 L0 190 Z"
                      fill="url(#ingresoRelleno)"
                    />

                    <path
                      d="M0 150 C55 135 70 95 120 110 C170 125 190 55 250 78 C310 100 345 28 405 52 C450 70 480 25 520 36"
                      fill="none"
                      stroke="#f5b800"
                      strokeWidth="4"
                      strokeLinecap="round"
                      className="drop-shadow-[0_0_7px_rgba(245,184,0,0.45)]"
                    />
                  </svg>

                  <div className="absolute inset-x-0 bottom-0 grid grid-cols-7 text-center text-[6px] font-bold text-slate-600">
                    <span>Lun</span>
                    <span>Mar</span>
                    <span>Mié</span>
                    <span>Jue</span>
                    <span>Vie</span>
                    <span>Sáb</span>
                    <span>Dom</span>
                  </div>
                </div>
              </div>

              <div className="hidden rounded-2xl border border-slate-700/50 bg-slate-900/60 p-3 xl:block">
                <div className="flex items-center justify-between text-[9px] font-black text-slate-200">
                  Actividad reciente

                  <BellRing
                    size={16}
                    className="text-yellow-300"
                  />
                </div>

                <div className="mt-2">
                  {actividades.map(
                    (actividad) => {
                      const Icono =
                        actividad.icono;

                      return (
                        <div
                          key={
                            actividad.titulo
                          }
                          className="grid grid-cols-[28px_minmax(0,1fr)] items-center gap-2 border-b border-slate-700/40 py-2.5 last:border-none"
                        >
                          <span
                            className={`grid h-7 w-7 place-items-center rounded-lg ${actividad.estilo}`}
                          >
                            <Icono
                              size={15}
                            />
                          </span>

                          <div className="min-w-0">
                            <strong className="block truncate text-[7px] text-white">
                              {
                                actividad.titulo
                              }
                            </strong>

                            <small className="mt-0.5 block truncate text-[6px] text-slate-500">
                              {
                                actividad.descripcion
                              }
                            </small>
                          </div>
                        </div>
                      );
                    }
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <span className="absolute left-[54px] right-0 h-px animate-[scanner_5.5s_linear_infinite] bg-gradient-to-r from-transparent via-yellow-400/80 to-transparent shadow-[0_0_14px_rgba(245,184,0,0.65)] sm:left-[62px]" />
      </div>

      <div className="absolute -right-5 bottom-12 z-20 hidden min-w-[225px] items-center gap-3 rounded-2xl border border-slate-600/30 bg-slate-900/90 p-3 shadow-2xl backdrop-blur-xl sm:flex animate-[flotar_4.6s_ease-in-out_infinite]">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-yellow-400 text-slate-950">
          <BellRing size={19} />
        </span>

        <div className="grid gap-1">
          <small className="text-[8px] font-black uppercase text-slate-500">
            Notificación automática
          </small>

          <strong className="text-[10px] text-white">
            Recuerda cerrar tu jornada
          </strong>
        </div>
      </div>

      <div className="absolute -left-6 top-16 z-20 hidden min-w-[220px] items-center gap-3 rounded-2xl border border-slate-600/30 bg-slate-900/90 p-3 shadow-2xl backdrop-blur-xl md:flex animate-[flotar_5.2s_0.7s_ease-in-out_infinite]">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 text-white">
          <Wrench size={19} />
        </span>

        <div className="grid gap-1">
          <small className="text-[8px] font-black uppercase text-slate-500">
            Flota protegida
          </small>

          <strong className="text-[10px] text-white">
            Mantenimiento controlado
          </strong>
        </div>
      </div>
    </div>
  );
};

const TelefonoPreview = () => {
  return (
    <div className="relative grid min-h-[650px] place-items-center">
      <div className="absolute h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="relative w-[300px] rounded-[48px] border border-slate-400/30 bg-gradient-to-br from-slate-700 to-slate-950 p-2.5 shadow-[0_60px_120px_rgba(0,0,0,0.60)] animate-[telefono_6.5s_ease-in-out_infinite] sm:w-[320px]">
        <div className="absolute left-1/2 top-[18px] z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-slate-950" />

        <div className="min-h-[610px] overflow-hidden rounded-[39px] bg-[radial-gradient(circle_at_70%_4%,rgba(245,184,0,0.12),transparent_23%),linear-gradient(180deg,#0b1220,#070b13_62%,#0a0f18)] px-4 pb-5 pt-9">
          <div className="flex items-center justify-between text-slate-400">
            <Logo compacto />

            <BellRing size={18} />
          </div>

          <div className="mt-8 grid gap-1">
            <small className="text-[11px] font-bold text-slate-500">
              Mi jornada de hoy
            </small>

            <strong className="text-xl text-white">
              Lista para comenzar
            </strong>
          </div>

          <button
            type="button"
            className="mt-6 flex min-h-[70px] w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-br from-yellow-200 via-yellow-400 to-yellow-500 font-black text-slate-950 shadow-[0_18px_38px_rgba(245,184,0,0.20)]"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/35">
              <Gauge size={24} />
            </span>

            Iniciar jornada
          </button>

          <article className="mt-4 rounded-2xl border border-slate-700/50 bg-slate-900/70 p-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-yellow-400/10 text-yellow-300">
                <CarFront size={19} />
              </span>

              <div className="grid gap-1">
                <small className="text-[9px] font-black uppercase text-slate-500">
                  Vehículo asignado
                </small>

                <strong className="text-xs text-white">
                  TX-08 · M 123-456
                </strong>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="grid gap-1.5 rounded-xl bg-slate-800/70 p-3">
                <small className="text-[8px] font-black uppercase text-slate-500">
                  Km inicial
                </small>

                <strong className="text-xs text-white">
                  11,000
                </strong>
              </div>

              <div className="grid gap-1.5 rounded-xl bg-slate-800/70 p-3">
                <small className="text-[8px] font-black uppercase text-slate-500">
                  Estado
                </small>

                <strong className="text-xs text-emerald-300">
                  Disponible
                </strong>
              </div>
            </div>
          </article>

          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-blue-400/20 bg-blue-400/10 p-4 text-blue-300">
            <BellRing
              size={18}
              className="shrink-0"
            />

            <div className="grid gap-1">
              <strong className="text-[11px] text-blue-100">
                Notificaciones activas
              </strong>

              <small className="text-[9px] text-blue-300/70">
                Recibirás recordatorios automáticos.
              </small>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              {
                icono: Clock3,
                titulo: "Horario",
              },
              {
                icono: Fuel,
                titulo: "Gastos",
              },
              {
                icono: BarChart3,
                titulo: "Ganancia",
              },
            ].map((item) => {
              const Icono =
                item.icono;

              return (
                <div
                  key={item.titulo}
                  className="grid place-items-center gap-2 rounded-xl border border-slate-700/40 bg-slate-900/60 p-3 text-center"
                >
                  <Icono
                    size={17}
                    className="text-yellow-300"
                  />

                  <small className="text-[8px] font-bold text-slate-400">
                    {item.titulo}
                  </small>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="absolute bottom-16 right-0 hidden items-center gap-2 rounded-2xl border border-slate-600/30 bg-slate-900/90 px-4 py-3 text-[11px] font-black text-slate-200 shadow-2xl backdrop-blur-xl sm:flex">
        <Smartphone
          size={19}
          className="text-yellow-300"
        />

        Aplicación web instalable
      </div>
    </div>
  );
};

const LandingPage = () => {
  const [
    menuAbierto,
    setMenuAbierto,
  ] = useState(false);

  const [
    navbarActiva,
    setNavbarActiva,
  ] = useState(false);

  useEffect(() => {
    const manejarScroll = () => {
      setNavbarActiva(
        window.scrollY > 20
      );
    };

    manejarScroll();

    window.addEventListener(
      "scroll",
      manejarScroll
    );

    return () => {
      window.removeEventListener(
        "scroll",
        manejarScroll
      );
    };
  }, []);

  const cerrarMenu = () => {
    setMenuAbierto(false);
  };

  return (
    <div
      translate="no"
      className="notranslate min-h-screen overflow-x-hidden bg-[#05070d] text-slate-100 selection:bg-yellow-400 selection:text-slate-950"
    >
      <style>
        {`
          html {
            scroll-behavior: smooth;
            scroll-padding-top: 90px;
            background: #05070d;
          }

          body {
            margin: 0;
            background: #05070d;
          }

          @keyframes brillo {
            0%, 45% {
              transform: translateX(-180%) rotate(12deg);
            }

            70%, 100% {
              transform: translateX(420%) rotate(12deg);
            }
          }

          @keyframes aparecer {
            from {
              opacity: 0;
              transform: translateY(25px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes flotar {
            0%, 100% {
              transform: translateY(0);
            }

            50% {
              transform: translateY(-11px);
            }
          }

          @keyframes telefono {
            0%, 100% {
              transform: rotate(-1.2deg) translateY(0);
            }

            50% {
              transform: rotate(0.7deg) translateY(-12px);
            }
          }

          @keyframes scanner {
            0% {
              top: 55px;
              opacity: 0;
            }

            10%, 85% {
              opacity: 0.55;
            }

            100% {
              top: calc(100% - 12px);
              opacity: 0;
            }
          }

          .landing-dashboard {
            animation: dashboardFloat 6s ease-in-out infinite;
          }

          @keyframes dashboardFloat {
            0%, 100% {
              transform:
                perspective(1200px)
                rotateY(-4deg)
                rotateX(2deg)
                translateY(0);
            }

            50% {
              transform:
                perspective(1200px)
                rotateY(-3deg)
                rotateX(1.4deg)
                translateY(-11px);
            }
          }

          @media (max-width: 1024px) {
            .landing-dashboard {
              animation: flotar 6s ease-in-out infinite;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            *,
            *::before,
            *::after {
              scroll-behavior: auto !important;
              animation-duration: 0.001ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.001ms !important;
            }
          }
        `}
      </style>

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          navbarActiva
            ? "border-slate-700/50 bg-[#05070d]/85 shadow-2xl backdrop-blur-2xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex min-h-[76px] w-[min(1180px,calc(100%-32px))] items-center justify-between gap-6">
          <Logo />

          <nav className="ml-auto hidden items-center gap-8 lg:flex">
            {enlacesNavegacion.map(
              (item) => (
                <a
                  key={item.enlace}
                  href={item.enlace}
                  className="group relative text-sm font-bold text-slate-300 transition hover:text-white"
                >
                  {item.nombre}

                  <span className="absolute -bottom-2 left-0 h-0.5 w-full origin-center scale-x-0 rounded-full bg-yellow-400 transition-transform group-hover:scale-x-100" />
                </a>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={ADMIN_URL}
              className="hidden min-h-11 items-center justify-center rounded-2xl px-4 text-sm font-black text-slate-300 transition hover:bg-slate-800/70 hover:text-white md:inline-flex"
            >
              Iniciar sesión
            </a>

            <a
              href={ADMIN_URL}
              className="relative hidden min-h-11 items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-br from-yellow-200 via-yellow-400 to-yellow-500 px-5 text-sm font-black text-slate-950 shadow-[0_14px_32px_rgba(245,184,0,0.20)] transition hover:-translate-y-0.5 md:inline-flex"
            >
              Acceder

              <ArrowRight size={18} />
            </a>

            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-2xl border border-slate-700/70 bg-slate-900/70 text-white lg:hidden"
              onClick={() =>
                setMenuAbierto(
                  (estado) => !estado
                )
              }
              aria-label={
                menuAbierto
                  ? "Cerrar menú"
                  : "Abrir menú"
              }
            >
              {menuAbierto ? (
                <X size={22} />
              ) : (
                <Menu size={22} />
              )}
            </button>
          </div>
        </div>

        {menuAbierto && (
          <div className="border-t border-slate-700/50 bg-[#05070d]/95 shadow-2xl backdrop-blur-2xl lg:hidden">
            <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-1 py-4">
              {enlacesNavegacion.map(
                (item) => (
                  <a
                    key={item.enlace}
                    href={item.enlace}
                    onClick={cerrarMenu}
                    className="flex items-center justify-between border-b border-slate-800 py-4 font-bold text-slate-200"
                  >
                    {item.nombre}

                    <ChevronRight
                      size={18}
                    />
                  </a>
                )
              )}

              <a
                href={ADMIN_URL}
                onClick={cerrarMenu}
                className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-yellow-200 via-yellow-400 to-yellow-500 font-black text-slate-950"
              >
                Acceder al sistema

                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        <section
          id="inicio"
          className="relative min-h-screen overflow-hidden pb-14 pt-32 lg:pt-36"
        >
          <div
            className="absolute inset-0 opacity-[0.17]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(148,163,184,0.22) 1px,transparent 1px), linear-gradient(90deg,rgba(148,163,184,0.22) 1px,transparent 1px)",
              backgroundSize:
                "56px 56px",
              maskImage:
                "linear-gradient(to bottom, black, transparent 88%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black, transparent 88%)",
            }}
          />

          <div className="absolute -left-64 top-12 h-[520px] w-[520px] rounded-full bg-blue-600/20 blur-[115px]" />
          <div className="absolute -right-64 top-24 h-[520px] w-[520px] rounded-full bg-yellow-400/15 blur-[115px]" />

          <div className="relative mx-auto grid w-[min(1180px,calc(100%-32px))] items-center gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(520px,1.08fr)] lg:gap-16">
            <div className="relative z-10 text-center animate-[aparecer_0.7s_ease_both] lg:text-left">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-yellow-400/25 bg-yellow-400/10 px-3 py-2 text-[11px] font-black uppercase tracking-[0.08em] text-yellow-200 lg:mx-0">
                <Sparkles size={16} />

                Gestión inteligente para flotas de taxis
              </div>

              <h1 className="mx-auto mt-6 max-w-[780px] text-[clamp(3rem,7vw,5.8rem)] font-black leading-[0.98] tracking-[-0.065em] text-white lg:mx-0">
                Control total de tu operación,
                <span className="bg-gradient-to-r from-yellow-200 via-yellow-400 to-blue-400 bg-clip-text text-transparent">
                  {" "}
                  desde cualquier lugar.
                </span>
              </h1>

              <p className="mx-auto mt-6 max-w-[690px] text-base leading-8 text-slate-400 sm:text-lg lg:mx-0">
                Centraliza jornadas, conductores, vehículos, gastos,
                liquidaciones y mantenimiento en una plataforma moderna,
                segura y diseñada para trabajar desde el teléfono.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <a
                  href={ADMIN_URL}
                  className="relative flex min-h-14 items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-br from-yellow-200 via-yellow-400 to-yellow-500 px-6 text-sm font-black text-slate-950 shadow-[0_16px_38px_rgba(245,184,0,0.20)] transition hover:-translate-y-1"
                >
                  Acceder al sistema

                  <ArrowRight size={20} />
                </a>

                <a
                  href="#modulos"
                  className="flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/60 px-6 text-sm font-black text-slate-200 backdrop-blur-xl transition hover:-translate-y-1 hover:border-yellow-400/40 hover:bg-slate-800"
                >
                  Explorar módulos

                  <ChevronRight size={19} />
                </a>
              </div>

              <div className="mt-8 flex items-center justify-center gap-4 lg:justify-start">
                <div className="flex pl-2">
                  <span className="-ml-2 grid h-9 w-9 place-items-center rounded-full border-2 border-[#05070d] bg-gradient-to-br from-yellow-200 to-yellow-500 text-slate-950">
                    <Users size={15} />
                  </span>

                  <span className="-ml-2 grid h-9 w-9 place-items-center rounded-full border-2 border-[#05070d] bg-gradient-to-br from-blue-300 to-blue-700 text-white">
                    <CarTaxiFront
                      size={15}
                    />
                  </span>

                  <span className="-ml-2 grid h-9 w-9 place-items-center rounded-full border-2 border-[#05070d] bg-gradient-to-br from-emerald-300 to-emerald-700 text-white">
                    <ShieldCheck
                      size={15}
                    />
                  </span>
                </div>

                <div className="grid gap-1 text-left">
                  <strong className="text-sm text-white">
                    Operación conectada
                  </strong>

                  <small className="text-xs text-slate-500">
                    Administración, sucursales y conductores
                  </small>
                </div>
              </div>
            </div>

            <DashboardPreview />
          </div>

          <div className="relative mx-auto mt-10 grid w-[min(1180px,calc(100%-32px))] grid-cols-2 overflow-hidden rounded-3xl border border-slate-700/60 bg-gradient-to-r from-slate-900/80 to-slate-950/80 shadow-2xl backdrop-blur-2xl md:grid-cols-4">
            {[
              {
                valor: "24/7",
                titulo: "Acceso web",
              },
              {
                valor: "3",
                titulo: "Roles protegidos",
              },
              {
                valor: "9+",
                titulo: "Módulos integrados",
              },
              {
                valor: "100%",
                titulo: "Adaptable a móvil",
              },
            ].map(
              (estadistica, index) => (
                <div
                  key={
                    estadistica.titulo
                  }
                  className={`relative grid gap-2 p-6 text-center ${
                    index < 2
                      ? "border-b border-slate-700/50 md:border-b-0"
                      : ""
                  } ${
                    index !== 3
                      ? "md:border-r md:border-slate-700/50"
                      : ""
                  }`}
                >
                  <strong className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                    {
                      estadistica.valor
                    }
                  </strong>

                  <span className="text-xs font-bold text-slate-500">
                    {
                      estadistica.titulo
                    }
                  </span>
                </div>
              )
            )}
          </div>
        </section>

        <section
          id="modulos"
          className="relative py-24 lg:py-28"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/25 to-transparent" />

          <div className="relative mx-auto w-[min(1180px,calc(100%-32px))]">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-yellow-400/25 bg-yellow-400/10 px-3 py-2 text-[11px] font-black uppercase tracking-[0.08em] text-yellow-200">
                <LayoutDashboard
                  size={16}
                />

                Plataforma integral
              </div>

              <h2 className="mt-5 text-[clamp(2.4rem,5vw,4rem)] font-black leading-[1.05] tracking-[-0.05em] text-white">
                Todo lo que necesitas en un solo sistema
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-400">
                Cada módulo comparte la misma información para mantener una
                operación ordenada, trazable y fácil de consultar.
              </p>
            </div>

            <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {modulos.map(
                (modulo) => {
                  const Icono =
                    modulo.icono;

                  return (
                    <article
                      key={
                        modulo.titulo
                      }
                      className="group relative flex min-h-[265px] flex-col overflow-hidden rounded-3xl border border-slate-700/60 bg-gradient-to-br from-slate-900/85 to-slate-950/70 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] transition duration-300 hover:-translate-y-2 hover:border-yellow-400/30 hover:shadow-2xl"
                    >
                      <div className="absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-yellow-400/5 blur-2xl transition group-hover:scale-125" />

                      <span
                        className={`relative grid h-12 w-12 place-items-center rounded-2xl border ${modulo.color}`}
                      >
                        <Icono size={24} />
                      </span>

                      <h3 className="relative mt-5 text-lg font-black text-white">
                        {modulo.titulo}
                      </h3>

                      <p className="relative mt-3 text-sm leading-7 text-slate-400">
                        {
                          modulo.descripcion
                        }
                      </p>

                      <div className="relative mt-auto flex items-center gap-2 pt-6 text-[10px] font-black uppercase tracking-wider text-slate-300">
                        Integrado al sistema

                        <CheckCircle2
                          size={16}
                          className="text-emerald-300"
                        />
                      </div>
                    </article>
                  );
                }
              )}
            </div>
          </div>
        </section>

        <section
          id="beneficios"
          className="relative overflow-hidden py-24 lg:py-28"
        >
          <div className="absolute left-[-240px] top-1/3 h-[550px] w-[550px] rounded-full bg-blue-600/15 blur-[140px]" />

          <div className="relative mx-auto grid w-[min(1180px,calc(100%-32px))] items-center gap-14 lg:grid-cols-[minmax(360px,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
            <TelefonoPreview />

            <div>
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/25 bg-yellow-400/10 px-3 py-2 text-[11px] font-black uppercase tracking-[0.08em] text-yellow-200">
                  <Smartphone size={16} />

                  Experiencia móvil
                </div>

                <h2 className="mt-5 text-[clamp(2.4rem,5vw,4rem)] font-black leading-[1.05] tracking-[-0.05em] text-white">
                  Los conductores trabajan desde una interfaz simple
                </h2>

                <p className="mt-5 text-base leading-8 text-slate-400">
                  La plataforma se adapta al teléfono y puede instalarse
                  como aplicación web, sin depender de una tienda de
                  aplicaciones.
                </p>
              </div>

              <div className="mt-10 grid gap-3">
                {beneficios.map(
                  (beneficio) => {
                    const Icono =
                      beneficio.icono;

                    return (
                      <article
                        key={
                          beneficio.titulo
                        }
                        className="group grid grid-cols-[48px_minmax(0,1fr)] gap-4 rounded-2xl border border-slate-700/60 bg-slate-900/45 p-4 transition hover:translate-x-2 hover:border-yellow-400/25 hover:bg-slate-900/75"
                      >
                        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-yellow-400/10 text-yellow-300">
                          <Icono size={21} />
                        </span>

                        <div>
                          <h3 className="text-base font-black text-white">
                            {
                              beneficio.titulo
                            }
                          </h3>

                          <p className="mt-2 text-sm leading-6 text-slate-400">
                            {
                              beneficio.descripcion
                            }
                          </p>
                        </div>
                      </article>
                    );
                  }
                )}
              </div>
            </div>
          </div>
        </section>

        <section
          id="seguridad"
          className="relative overflow-hidden bg-gradient-to-b from-transparent to-slate-900/30 py-24 lg:py-28"
        >
          <div className="absolute -right-72 top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-emerald-500/10 blur-[150px]" />

          <div className="relative mx-auto grid w-[min(1180px,calc(100%-32px))] items-center gap-14 lg:grid-cols-[minmax(0,0.88fr)_minmax(470px,1.12fr)] lg:gap-20">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/25 bg-yellow-400/10 px-3 py-2 text-[11px] font-black uppercase tracking-[0.08em] text-yellow-200">
                <ShieldCheck size={16} />

                Seguridad por diseño
              </div>

              <h2 className="mt-5 text-[clamp(2.4rem,5vw,4rem)] font-black leading-[1.05] tracking-[-0.05em] text-white">
                Información protegida según el rol de cada usuario
              </h2>

              <p className="mt-5 text-base leading-8 text-slate-400">
                El sistema separa permisos y datos para que cada persona
                vea únicamente las funciones necesarias para su trabajo.
              </p>

              <div className="mt-8 grid gap-4">
                {[
                  "Acceso autenticado al panel administrativo.",
                  "Datos filtrados por sucursal y tipo de usuario.",
                  "Conductores con acceso exclusivo a su operación.",
                  "Aplicación privada excluida de resultados públicos.",
                ].map((texto) => (
                  <div
                    key={texto}
                    className="flex items-start gap-3 text-sm leading-6 text-slate-300"
                  >
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-emerald-300"
                    />

                    <span>{texto}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-slate-700/60 bg-gradient-to-br from-slate-900/90 to-slate-950/75 p-5 shadow-[0_35px_90px_rgba(0,0,0,0.42)] sm:p-6">
              <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-500/10 blur-[90px]" />

              <div className="relative flex items-center justify-between border-b border-slate-700/50 pb-5">
                <div className="grid gap-1">
                  <small className="text-[9px] font-black uppercase tracking-widest text-slate-500">
                    Matriz de acceso
                  </small>

                  <strong className="text-lg text-white">
                    Roles del sistema
                  </strong>
                </div>

                <LockKeyhole
                  size={24}
                  className="text-emerald-300"
                />
              </div>

              <div className="relative">
                {roles.map((rol) => {
                  const Icono =
                    rol.icono;

                  return (
                    <article
                      key={rol.nombre}
                      className="grid grid-cols-[44px_minmax(0,1fr)] items-center gap-3 border-b border-slate-700/40 py-5 sm:grid-cols-[44px_minmax(0,1fr)_auto]"
                    >
                      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-yellow-400/10 text-yellow-300">
                        <Icono size={20} />
                      </span>

                      <div className="min-w-0">
                        <strong className="text-sm text-white">
                          {rol.nombre}
                        </strong>

                        <p className="mt-1.5 text-[11px] leading-5 text-slate-500">
                          {
                            rol.descripcion
                          }
                        </p>
                      </div>

                      <em className="col-start-2 w-fit rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1.5 text-[8px] font-black not-italic text-emerald-300 sm:col-start-auto">
                        {rol.acceso}
                      </em>
                    </article>
                  );
                })}
              </div>

              <div className="relative pt-5">
                <div className="flex items-center justify-between text-[10px] font-black text-slate-400">
                  <span>
                    Protección de acceso
                  </span>

                  <strong className="text-emerald-300">
                    Activa
                  </strong>
                </div>

                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-700/40">
                  <span className="block h-full w-[94%] rounded-full bg-gradient-to-r from-emerald-600 to-emerald-300 shadow-[0_0_15px_rgba(52,211,153,0.35)]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 pb-24 pt-14">
          <div className="relative mx-auto grid w-full max-w-[1180px] items-center gap-6 overflow-hidden rounded-[32px] border border-yellow-400/25 bg-gradient-to-br from-slate-800/95 to-slate-950/95 p-7 shadow-[0_40px_100px_rgba(0,0,0,0.38)] md:grid-cols-[74px_minmax(0,1fr)_auto] md:p-10">
            <div
              className="absolute inset-0 opacity-[0.12]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(148,163,184,0.25) 1px,transparent 1px), linear-gradient(90deg,rgba(148,163,184,0.25) 1px,transparent 1px)",
                backgroundSize:
                  "48px 48px",
                maskImage:
                  "radial-gradient(circle, black, transparent 78%)",
                WebkitMaskImage:
                  "radial-gradient(circle, black, transparent 78%)",
              }}
            />

            <div className="absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-yellow-400/15 blur-[100px]" />

            <span className="relative z-10 mx-auto grid h-[74px] w-[74px] place-items-center rounded-3xl bg-gradient-to-br from-yellow-200 via-yellow-400 to-yellow-500 text-slate-950 shadow-[0_20px_45px_rgba(245,184,0,0.20)] md:mx-0">
              <CarTaxiFront size={32} />
            </span>

            <div className="relative z-10 text-center md:text-left">
              <small className="text-[10px] font-black uppercase tracking-[0.16em] text-yellow-300">
                Servi Taxi Tortuguero
              </small>

              <h2 className="mt-2 max-w-3xl text-[clamp(2rem,4vw,3rem)] font-black leading-[1.1] tracking-[-0.045em] text-white">
                Administra toda tu operación desde una sola plataforma
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Consulta la información operativa y financiera en tiempo
                real.
              </p>
            </div>

            <a
              href={ADMIN_URL}
              className="relative z-10 flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-yellow-200 via-yellow-400 to-yellow-500 px-6 text-sm font-black text-slate-950 shadow-[0_16px_38px_rgba(245,184,0,0.20)] transition hover:-translate-y-1"
            >
              Entrar al sistema

              <ArrowRight size={20} />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 bg-[#04060b]">
        <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-10 py-14 md:grid-cols-[minmax(0,1.4fr)_repeat(2,minmax(150px,0.5fr))]">
          <div className="max-w-md">
            <Logo />

            <p className="mt-5 text-sm leading-7 text-slate-500">
              Plataforma web para la administración operativa y financiera
              de taxis.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3">
            <strong className="mb-1 text-sm text-white">
              Plataforma
            </strong>

            <a
              href="#modulos"
              className="text-xs font-bold text-slate-500 transition hover:text-yellow-300"
            >
              Módulos
            </a>

            <a
              href="#beneficios"
              className="text-xs font-bold text-slate-500 transition hover:text-yellow-300"
            >
              Beneficios
            </a>

            <a
              href="#seguridad"
              className="text-xs font-bold text-slate-500 transition hover:text-yellow-300"
            >
              Seguridad
            </a>
          </div>

          <div className="flex flex-col items-start gap-3">
            <strong className="mb-1 text-sm text-white">
              Acceso
            </strong>

            <a
              href={ADMIN_URL}
              className="text-xs font-bold text-slate-500 transition hover:text-yellow-300"
            >
              Iniciar sesión
            </a>

            <a
              href={ADMIN_URL}
              className="text-xs font-bold text-slate-500 transition hover:text-yellow-300"
            >
              Panel administrativo
            </a>
          </div>
        </div>

        <div className="mx-auto flex min-h-[76px] w-[min(1180px,calc(100%-32px))] flex-col items-center justify-center gap-3 border-t border-slate-800 py-5 text-center text-[11px] font-bold text-slate-600 sm:flex-row sm:justify-between sm:text-left">
          <span>
            © {new Date().getFullYear()} Servi Taxi Tortuguero. Todos los
            derechos reservados.
          </span>

          <span className="flex items-center gap-2 text-slate-500">
            <i className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_5px_rgba(52,211,153,0.08)]" />

            Sistema disponible
          </span>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;