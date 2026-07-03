/**
 * Main navigation bar displayed across the IBEL platform.
 */
export default function Navbar() {
  return (
    <nav className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">
            IBEL
          </h1>
          <p className="text-xs text-gray-600">
            Interactive Business Education Lab
          </p>
        </div>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#">Home</a>
          <a href="#">Courses</a>
          <a href="#">Simulations</a>
          <a href="#">Resources</a>
          <a href="#">About</a>
        </div>

        <button className="rounded-lg bg-blue-900 px-4 py-2 text-white transition hover:bg-blue-700">
          Get Started
        </button>
      </div>
    </nav>
  );
}