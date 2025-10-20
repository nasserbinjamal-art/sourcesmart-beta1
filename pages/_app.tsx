import '../styles/globals.css'
import type { AppProps } from 'next/app'
import { useEffect, useState } from 'react'

function MyApp({ Component, pageProps }: AppProps) {
  // simple prefers-color-scheme default handling
  const [dark, setDark] = useState(false)
  useEffect(() => {
    const saved = localStorage.getItem('ss-dark')
    if (saved === '1') {
      document.documentElement.classList.add('dark')
      setDark(true)
    }
  }, [])
  const toggle = () => {
    const next = !dark
    setDark(next)
    if (next) document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
    localStorage.setItem('ss-dark', next ? '1' : '0')
  }
  return (
    <>
      <div className="min-h-screen flex flex-col items-center">
        <header className="w-full py-6 border-b dark:border-slate-700">
          <div className="container mx-auto px-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-teal-400 flex items-center justify-center text-white font-bold">SS</div>
              <div>
                <div className="text-xl font-semibold">SourceSmart</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Find Smarter. Connect Faster.</div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button onClick={toggle} className="px-3 py-2 rounded border text-sm">{dark ? 'Light' : 'Dark'}</button>
            </div>
          </div>
        </header>
        <main className="flex-1 w-full py-10">
          <div className="container mx-auto px-4">
            <Component {...pageProps} />
          </div>
        </main>
        <footer className="w-full py-6 border-t text-center text-sm dark:border-slate-700">
          Built with ❤️ for Recruiters — Private Beta
        </footer>
      </div>
    </>
  )
}

export default MyApp
