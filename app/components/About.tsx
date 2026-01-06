const credentials = [
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 14l9-5-9-5-9 5 9 5z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
        />
      </svg>
    ),
    title: "Educación Médica",
    description: "Universidad Nacional Autónoma",
    year: "Médico Cirujano, 2008",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      </svg>
    ),
    title: "Residencia Médica",
    description: "Hospital General de México",
    year: "Medicina Familiar, 2011",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
        />
      </svg>
    ),
    title: "Certificación",
    description: "Consejo Mexicano de Medicina Familiar",
    year: "Certificado desde 2011",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
        />
      </svg>
    ),
    title: "Especialidades",
    description: "Medicina Deportiva y Nutrición",
    year: "Diplomado, 2012",
  },
];

const values = [
  {
    title: "Centrado en el Paciente",
    description:
      "Tus metas de salud y preocupaciones están en el centro de cada decisión que tomamos juntos.",
  },
  {
    title: "Basado en Evidencia",
    description:
      "Planes de tratamiento basados en la investigación médica más reciente y metodologías comprobadas.",
  },
  {
    title: "Atención Accesible",
    description:
      "Citas el mismo día y opciones de telemedicina para adaptarnos a tu agenda ocupada.",
  },
];

export function About() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-8 -left-8 w-64 h-64 bg-gradient-to-br from-primary-100 to-accent-100 rounded-3xl -z-10" />
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-gradient-to-br from-accent-100 to-primary-100 rounded-3xl -z-10" />

              {/* Main Image */}
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-gray-100 to-gray-200">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg
                    className="w-32 h-32 text-gray-300"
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

              {/* Experience Badge */}
              <div className="absolute -right-4 lg:-right-8 top-1/4 bg-white rounded-2xl shadow-xl p-6 max-w-[200px]">
                <div className="text-4xl font-bold text-gradient mb-1">15+</div>
                <div className="text-gray-600 font-medium">
                  Años de Excelencia en Salud
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
              Sobre el Dr. García
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Tu Aliado para una{" "}
              <span className="text-gradient">Mejor Salud</span>
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Creo que la atención médica excepcional va más allá de tratar
              síntomas—se trata de entenderte como persona integral y construir
              una relación duradera basada en la confianza y el respeto mutuo.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Después de graduarme de la Universidad Nacional Autónoma y
              completar mi residencia en el Hospital General de México, fundé
              este consultorio con una misión simple: brindar atención compasiva
              e integral que pone a los pacientes primero.
            </p>

            {/* Values */}
            <div className="space-y-4 mb-10">
              {values.map((value) => (
                <div key={value.title} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {value.title}
                    </h4>
                    <p className="text-gray-600 text-sm">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Credentials */}
            <div className="grid sm:grid-cols-2 gap-4">
              {credentials.map((cred) => (
                <div
                  key={cred.title}
                  className="bg-gray-50 rounded-xl p-4 border border-gray-100"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center text-primary-600">
                      {cred.icon}
                    </div>
                    <span className="text-xs font-medium text-primary-600 bg-primary-50 px-2 py-1 rounded-full">
                      {cred.year}
                    </span>
                  </div>
                  <h4 className="font-semibold text-gray-900 text-sm">
                    {cred.title}
                  </h4>
                  <p className="text-gray-500 text-sm">{cred.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
