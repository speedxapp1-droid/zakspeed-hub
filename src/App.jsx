import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SkipLink from './components/SkipLink'
import Hero from './sections/Hero'
import SocialHub from './sections/SocialHub'
import About from './sections/About'
import ContentAreas from './sections/ContentAreas'
import FeaturedVideo from './sections/FeaturedVideo'
import SpeedXSection from './sections/SpeedXSection'
import CollaborationSection from './sections/CollaborationSection'
import MediaKitSection from './sections/MediaKitSection'
import FinalCTA from './sections/FinalCTA'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Coaching from './pages/Coaching'
import Portal from './pages/Portal'

function getView(hash) {
  const id = hash.replace(/^#/, '')
  if (id === 'coaching' || (window.location.pathname.replace(/\/$/, '') === '/coaching')) return 'coaching'
  if (id === 'privacy') return 'privacy'
  if (id === 'terms') return 'terms'
  return 'home'
}

export default function App() {
  const [view, setView] = useState(() => getView(window.location.hash))

  useEffect(() => {
    const onHash = () => {
      const next = getView(window.location.hash)
      setView(next)
      if (next === 'home') {
        requestAnimationFrame(() => {
          const id = window.location.hash.slice(1)
          if (!id || id === 'top') window.scrollTo(0, 0)
          else document.getElementById(id)?.scrollIntoView()
        })
      }
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    if (view !== 'home') {
      window.scrollTo(0, 0)
      return
    }

    const id = window.location.hash.replace(/^#/, '')
    if (id && id !== 'top') {
      document.getElementById(id)?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [view])

  if (/^\/(athlete|admin)(\/|$)|^\/coaching\/(login|register)\/?$/.test(window.location.pathname)) return <Portal />
  return (
    <div id="top" className="min-h-svh min-w-0 overflow-x-clip bg-bg text-ink">
      <SkipLink />
      <Navbar />
      {view === 'coaching' ? <Coaching /> : view === 'privacy' ? (
        <Privacy />
      ) : view === 'terms' ? (
        <Terms />
      ) : (
        <main id="main">
          <Hero />
          <About />
          <ContentAreas />
          <SocialHub />
          <SpeedXSection />
          <section className="mx-auto max-w-6xl px-6 py-16"><p className="text-accent font-bold">ZAK FIT PRO</p><h2 className="text-4xl font-bold">Look strong. Move fast.</h2><p className="my-4 text-muted">Athletic training, strength and speed.</p><a className="inline-block rounded-full bg-accent px-6 py-3 font-bold text-black" href="/#coaching">Explore coaching →</a></section>
          <CollaborationSection />
          <FeaturedVideo />
          <MediaKitSection />
          <FinalCTA />
        </main>
      )}
      <Footer />
    </div>
  )
}
