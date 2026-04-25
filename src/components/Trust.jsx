export default function Trust() {
  const items = [
    "Lorem ipsum dolor sit amet consectetur. Elementum nisl duis tortor sed.",
    "Lorem ipsum dolor sit amet consectetur. Elementum nisl duis tortor sed.",
    "Lorem ipsum dolor sit amet consectetur. Elementum nisl duis tortor sed.",
    "Lorem ipsum dolor sit amet consectetur. Elementum nisl duis tortor sed.",
  ]

  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">Why our clients trust us</h2>
      <p className="text-gray-500 text-center max-w-3xl mx-auto mb-16">
        Lorem ipsum dolor sit amet consectetur. Elementum nisl duis tortor sed. Suspendisse lobortis vitae quis vehicula pellentesque sit id. Urna posuere consequat velit vulputate faucibus pretium arcu accumsan sit. Vel venenatis sapien.
      </p>
      <div className="grid md:grid-cols-2 gap-6">
        {items.map((text, i) => (
          <div key={i} className="flex items-start gap-4 p-6 bg-gray-50 rounded-2xl">
            <span className="text-2xl mt-1">©</span>
            <p className="text-gray-700">{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}