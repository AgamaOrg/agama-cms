import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-zinc-200 dark:border-zinc-800 bg-transparent">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-zinc-100 leading-tight">
            Let’s create something
            <span className="ml-2 italic text-rose-400">unforgettable</span>
            <span className="ml-2"> together.</span>
          </h2>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400">say hello at <a href="mailto:anongemail@gmail.com" className="font-medium text-zinc-900 dark:text-zinc-100 underline-offset-2 hover:underline">anongemail@gmail.com</a></p>
        </div>

        <div className="mt-12 border-t border-zinc-100 dark:border-zinc-900 pt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div>
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">AGAMA</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Desc here or tagline</p>
            </div>

            <nav aria-label="Pages" className="text-sm">
              <h4 className="sr-only">Pages</h4>
              <ul className="space-y-2 text-zinc-600 dark:text-zinc-400">
                <li><Link href="/">Home</Link></li>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/projects">Projects</Link></li>
                <li><Link href="/blogs">Blogs</Link></li>
                <li><Link href="/contacts">Contacts</Link></li>
              </ul>
            </nav>

            <div>
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Connect</h3>
              <ul className="mt-2 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                <li><a href="mailto:anongemail@gmail.com" className="hover:underline">anongemail@gmail.com</a></li>
                <li><a href="#" target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a></li>
                <li><a href="#" target="_blank" rel="noopener noreferrer" className="hover:underline">Facebook</a></li>
                <li><a href="#" target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Office</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">address and open time</p>
            </div>
          </div>

          <div className="mt-8 text-center text-xs text-zinc-500 dark:text-zinc-600">© {new Date().getFullYear()} AGAMA — All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
