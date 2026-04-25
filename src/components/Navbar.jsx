

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 border-b border-gray-100">
      <div className="text-2xl font-bold">Logo</div>
      <div className="hidden md:flex gap-8 text-sm font-medium">
        <a href="#" className="hover:text-gray-600 transition">Link 1</a>
        <a href="#" className="hover:text-gray-600 transition">Link 2</a>
        <a href="#" className="hover:text-gray-600 transition">Link 3</a>
        <a href="#" className="hover:text-gray-600 transition">Link 4</a>
        <a href="#" className="hover:text-gray-600 transition">Link 5</a>
      </div>
    </nav>
  )
}