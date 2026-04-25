export default function Footer() {
  const columns = [
    ["Link here", "Link here", "Link here", "Link here"],
    ["Link here", "Link here", "Link here", "Link here"],
    ["Link here", "Link here", "Link here", "Link here"],
    ["Link here", "Link here", "Link here", "Link here"],
  ]

  return (
    <footer className="border-t border-gray-100 py-16 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {columns.map((links, i) => (
          <div key={i}>
            <h4 className="font-bold mb-4">Heading</h4>
            <ul className="space-y-2">
              {links.map((link, j) => (
                <li key={j}>
                  <a href="#" className="text-gray-500 hover:text-gray-900 transition text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-2xl font-bold">Logo</div>
        <p className="text-gray-400 text-sm">Connect with us</p>
      </div>
    </footer>
  )
}