

export default function Stats() {
  const stats = [
    { value: "12K", label: "Clients" },
    { value: "55%", label: "Annual growth" },
    { value: "5K", label: "No of projects" },
    { value: "80%", label: "Positive ratings" },
  ]

  return (
    <section className="py-16 px-4 max-w-6xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((stat, i) => (
          <div key={i}>
            <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
            <div className="text-gray-500">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}