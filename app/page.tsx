export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation Bar */}
      <nav className="sticky top-0 bg-white shadow-md z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl font-bold text-slate-800">
            Mini Course Catalog
          </div>
          <div className="flex items-center space-x-6">
            <a href="#" className="text-slate-600 hover:text-slate-900">
              Home
            </a>
            <a href="#courses" className="text-slate-600 hover:text-slate-900">
              Courses
            </a>
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition">
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-slate-100 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">
            Selamat Datang di Mini Course Catalog
          </h1>
          <p className="text-lg text-slate-600 mb-6">
            Temukan kursus pemrograman terbaik untuk memulai belajar web development.
          </p>
          <a
            href="#courses"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-3 rounded-lg transition"
          >
            Jelajahi Kursus
          </a>
        </div>
      </section>

      {/* Course Catalog */}
      <main id="courses" className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-slate-800 mb-8">
          Popular Courses
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white rounded-xl shadow-md p-6 flex flex-col justify-between hover:shadow-xl transition">
            <div>
              <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                Beginner
              </span>
              <h3 className="text-xl font-bold text-slate-800 mb-2">
                HTML & CSS Fundamentals
              </h3>
              <p className="text-slate-600 text-sm mb-4">
                Learn the basics of HTML and CSS.
              </p>
            </div>
            <div>
              <p className="text-lg font-bold text-slate-800 mb-3">Rp99.000</p>
              <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md transition">
                Beli / Ikuti
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl shadow-md p-6 flex flex-col justify-between hover:shadow-xl transition">
            <div>
              <span className="inline-block bg-yellow-100 text-yellow-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                Popular
              </span>
              <h3 className="text-xl font-bold text-slate-800 mb-2">
                React Basics
              </h3>
              <p className="text-slate-600 text-sm mb-4">
                Learn React components and props.
              </p>
            </div>
            <div>
              <p className="text-lg font-bold text-slate-800 mb-3">Rp199.000</p>
              <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md transition">
                Beli / Ikuti
              </button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-xl shadow-md p-6 flex flex-col justify-between hover:shadow-xl transition">
            <div>
              <span className="inline-block bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                Intermediate
              </span>
              <h3 className="text-xl font-bold text-slate-800 mb-2">
                Next.js Introduction
              </h3>
              <p className="text-slate-600 text-sm mb-4">
                Learn routing and layouts with Next.js.
              </p>
            </div>
            <div>
              <p className="text-lg font-bold text-slate-800 mb-3">Rp299.000</p>
              <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md transition">
                Beli / Ikuti
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}


