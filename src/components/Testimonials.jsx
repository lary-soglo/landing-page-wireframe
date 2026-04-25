
export default function Testimonials() {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">Our happy clients</h2>
      <p className="text-gray-500 text-center max-w-2xl mx-auto mb-16">
        Lorem ipsum dolor sit amet consectetur. Condimentum eget vitae ligula sed urna sit sagittis interdum a.
      </p>
      <div className="grid md:grid-cols-2 gap-8">
        {[1, 2].map((_, i) => (
          <div key={i} className="bg-gray-50 p-8 rounded-2xl relative">
            <p className="text-gray-700 mb-8 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur. Condimentum eget vitae ligula sed urna sit sagittis interdum a. Blandit mattis mattis lobortis orci. Facilisis dui sagittis tempor egestas pellentesque eu maecenas. Risus lectus nisl.
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
              <div>
                <div className="font-semibold text-sm">Jacqueline Wright</div>
                <div className="text-gray-400 text-sm">Customer</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}