
export default function Blog() {
  const posts = [1, 2, 3]

  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Latest blog</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {posts.map((_, i) => (
          <div key={i} className="bg-gray-50 rounded-2xl overflow-hidden">
            <div className="h-48 bg-gray-200 flex items-center justify-center text-gray-400">
              Image
            </div>
            <div className="p-6">
              <h3 className="font-bold text-lg mb-2">Humans are much more smarter than AI</h3>
              <p className="text-gray-500 text-sm mb-4">
                Lorem ipsum dolar sit amet consectetur. Lorem ipsum dolar sit amet consectetur.
              </p>
              <a href="#" className="text-sm font-semibold underline cursor-pointer">
                Learn more
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}