export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-primary-100 to-accent-100 rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-primary-50 to-accent-50 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/3" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium mb-6 animate-fade-in-up">
              <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
              Aceptando Nuevos Pacientes
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-fade-in-up animation-delay-100">
              Atención Médica Compasiva para tu{" "}
              <span className="text-gradient">Bienestar</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-8 animate-fade-in-up animation-delay-200">
              Con más de 15 años de experiencia en medicina familiar, brindo
              atención médica personalizada que pone tu bienestar en primer
              lugar. Experimenta la medicina moderna con un toque humano.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up animation-delay-300">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-full shadow-xl shadow-primary-500/25 hover:shadow-primary-500/40 hover:from-primary-700 hover:to-primary-800 transition-all group"
              >
                Agenda tu Cita
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-700 font-semibold rounded-full border-2 border-gray-200 hover:border-primary-200 hover:text-primary-600 transition-all"
              >
                Ver Servicios
              </a>
            </div>

            {/* Stats */}
            <div className="mt-12 pt-8 border-t border-gray-200 grid grid-cols-3 gap-8 animate-fade-in-up animation-delay-400">
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-gradient">
                  15+
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  Años de Experiencia
                </div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-gradient">
                  10k+
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  Pacientes Atendidos
                </div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-gradient">
                  4.9
                </div>
                <div className="text-sm text-gray-500 mt-1">Calificación</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-fade-in animation-delay-200">
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-200 to-accent-200 rounded-3xl transform rotate-3" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-accent-100 rounded-3xl transform -rotate-3" />
                <div className="relative h-full bg-gradient-to-br from-primary-400 to-accent-400 rounded-3xl overflow-hidden shadow-2xl">
                  {/* Placeholder for doctor image */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                      className="w-48 h-48 text-white/30"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <div className="absolute -bottom-4 -left-4 lg:-left-8 bg-white rounded-2xl shadow-xl p-4 animate-fade-in-up animation-delay-400">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">
                      Certificado
                    </div>
                    <div className="text-sm text-gray-500">Medicina Familiar</div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 lg:-right-8 bg-white rounded-2xl shadow-xl p-4 animate-fade-in-up animation-delay-300">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-primary-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">
                      Disponible Hoy
                    </div>
                    <div className="text-sm text-gray-500">
                      Citas el mismo día
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
