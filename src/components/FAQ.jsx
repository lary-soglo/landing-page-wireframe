import { useState } from 'react'
export default function FAQ() {
  const faqs = [
    {
      question: "Lorem ipsum dolar sit amet consectetur",
      answer: "Lorem ipsum dolor sit amet consectetur. Pulvinar arcu mattis in at sodales condimentum. Gravida arcu aliquet rutrum erat varius. Tellus felis sed pretium in egestas.",
      open: true
    },
    { question: "Lorem ipsum dolar sit amet consectetur", answer: "", open: false },
    { question: "Lorem ipsum dolar sit amet consectetur", answer: "", open: false },
  ]

  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="py-20 px-4 max-w-3xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Frequently asked questions</h2>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              className="w-full flex items-center justify-between p-6 text-left font-medium text-lg cursor-pointer hover:bg-gray-50 transition"
            >
              {faq.question}
              <span className="text-2xl">{openIndex === i ? '−' : '+'}</span>
            </button>
            {openIndex === i && faq.answer && (
              <div className="px-6 pb-6 text-gray-500">{faq.answer}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}