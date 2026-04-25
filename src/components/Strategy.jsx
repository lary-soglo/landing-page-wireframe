  

export default function Strategy() {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
      <div className="flex-1">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Our business strategy has helped many businesses across the globe
        </h2>
        <p className="text-gray-500 mb-8">
          Lorem ipsum dolor sit amet consectetur. Elementum nisl duis tortor sed. Suspendisse lobortis vitae quis vehicula pellentesque sit id
        </p>
        <button className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition cursor-pointer">
          Learn More
        </button>
      </div>
      <div className="flex-1 bg-gray-100 rounded-3xl h-80 w-full flex items-center justify-center text-gray-400">
        Image placeholder
      </div>
    </section>
  )
}