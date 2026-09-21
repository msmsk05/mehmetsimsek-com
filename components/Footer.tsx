import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 mt-32">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Mehmet Şimşek</h2>

            <p className="text-gray-500 mt-4 max-w-sm leading-relaxed">
              AI architect and consultant focused on generative AI, intelligent
              agents and enterprise AI solutions.
            </p>

            <div className="flex gap-4 mt-6">
              <a
                href="https://www.linkedin.com/in/m-simsek/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition"
              >
                LinkedIn ↗
              </a>

              <a
                href="https://github.com/msmsk05"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-900">
              Explore
            </h3>

            <div className="flex flex-col gap-3 mt-5 text-gray-500">
              <Link href="/" className="hover:text-blue-600 transition">
                Home
              </Link>
              <Link href="/about" className="hover:text-blue-600 transition">
                About
              </Link>
              <Link href="/projects" className="hover:text-blue-600 transition">
                Projects
              </Link>
              <Link href="/blog" className="hover:text-blue-600 transition">
                Blog
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-900">
              Connect
            </h3>

            <p className="text-gray-500 mt-5 leading-relaxed">
              Interested in AI consulting, training, speaking or collaborating on an
              AI project?
            </p>

            <Link
              href="/contact"
              className="inline-block mt-5 font-semibold text-blue-600 hover:text-blue-700 transition"
            >
              Let&apos;s talk →
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-14 pt-8 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <p className="text-sm text-gray-400">
            © 2026 Mehmet Şimşek. All rights reserved.
          </p>

          <p className="text-sm text-gray-400">AI • Architecture • Innovation</p>
        </div>
      </div>
    </footer>
  );
}