const testimonials = [
  {
    content:
      "El Dr. García se tomó el tiempo para escuchar realmente mis preocupaciones y explicar todo en términos que pude entender. Finalmente siento que tengo un médico que realmente se preocupa por mi bienestar.",
    author: "María González",
    role: "Paciente por 5 años",
    rating: 5,
  },
  {
    content:
      "Después de luchar con el manejo de la diabetes durante años, el Dr. García me ayudó a desarrollar un plan que realmente funciona. Mi A1C nunca ha estado mejor y me siento con más energía que nunca.",
    author: "Carlos Rodríguez",
    role: "Paciente por 3 años",
    rating: 5,
  },
  {
    content:
      "Toda la familia ve al Dr. García, desde nuestros hijos hasta mis padres mayores. Tener un médico que conoce todo nuestro historial médico es invaluable. ¡Altamente recomendado!",
    author: "Ana Martínez",
    role: "Paciente por 7 años",
    rating: 5,
  },
  {
    content:
      "La opción de telemedicina ha sido un cambio total para mi agenda ocupada. El Dr. García es igual de minucioso y atento durante las consultas virtuales como en las presenciales.",
    author: "Roberto Hernández",
    role: "Paciente por 2 años",
    rating: 5,
  },
  {
    content:
      "Cuando tuve un susto de salud, el Dr. García estuvo disponible el mismo día y me guió a través de cada paso del proceso. No puedo agradecerle lo suficiente por su compasión y experiencia.",
    author: "Patricia López",
    role: "Paciente por 4 años",
    rating: 5,
  },
  {
    content:
      "El enfoque del Dr. García hacia la medicina preventiva me ha ayudado a hacer cambios en mi estilo de vida que nunca pensé posibles. ¡Mi presión arterial ahora es normal sin medicamentos!",
    author: "Fernando Sánchez",
    role: "Paciente por 6 años",
    rating: 5,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${
            i < rating ? "text-amber-400" : "text-gray-200"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
            Testimonios
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Lo que Dicen Nuestros{" "}
            <span className="text-gradient">Pacientes</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            No solo confíes en nuestra palabra. Esto es lo que nuestros
            pacientes tienen que decir sobre su experiencia con nuestro
            consultorio.
          </p>
        </div>

        {/* Rating Summary */}
        <div className="flex flex-wrap items-center justify-center gap-8 mb-12 p-6 bg-white rounded-2xl shadow-sm border border-gray-100 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-5xl font-bold text-gradient">4.9</div>
            <div className="flex justify-center mt-2">
              <StarRating rating={5} />
            </div>
            <div className="text-gray-500 text-sm mt-1">Calificación Promedio</div>
          </div>
          <div className="w-px h-16 bg-gray-200 hidden sm:block" />
          <div className="text-center">
            <div className="text-5xl font-bold text-gradient">500+</div>
            <div className="text-gray-500 text-sm mt-1">Reseñas Verificadas</div>
          </div>
          <div className="w-px h-16 bg-gray-200 hidden sm:block" />
          <div className="text-center">
            <div className="text-5xl font-bold text-gradient">98%</div>
            <div className="text-gray-500 text-sm mt-1">Nos Recomendarían</div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <StarRating rating={testimonial.rating} />
              <p className="mt-4 text-gray-600 leading-relaxed">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-200 to-accent-200 flex items-center justify-center">
                  <span className="text-lg font-semibold text-primary-700">
                    {testimonial.author
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-gray-500">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
