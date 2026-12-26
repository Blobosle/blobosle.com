import { lazy, Suspense, useEffect, useRef } from 'react'
import { Route, Routes } from 'react-router'
import { paths } from './paths'

const Portfolio = lazy(() => import('./Portfolio'))
const DigitalCamera = lazy(() => import('./digital/DigitalCamera'))
const Purdue = lazy(() => import('./purdue/Purdue'))
const CS240 = lazy(() => import('./purdue/cs240/CS240'))
const CS250 = lazy(() => import('./purdue/CS250'))
const CS251 = lazy(() => import('./purdue/CS251'))
const CS307 = lazy(() => import('./purdue/CS307'))

// Accept both the directory URL and bookmarks to its old index.html.
function routePattern(path: string) {
  return path + 'index.html?'
}

function ExternalRedirect({ to }: { to: string }) {
  const destination = useRef<string>(null)

  useEffect(() => {
    if (destination.current === to) return
    destination.current = to
    window.location.replace(to)
  }, [to])

  return <a href={to}>Continue to {to}</a>
}

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path={routePattern(paths.digital)} element={<DigitalCamera />} />
        <Route path={routePattern(paths.purdue)} element={<Purdue />} />
        <Route path={routePattern(paths.cs240)} element={<CS240 />} />
        <Route path={routePattern(paths.cs250)} element={<CS250 />} />
        <Route path={routePattern(paths.cs251)} element={<CS251 />} />
        <Route path={routePattern(paths.cs307)} element={<CS307 />} />
        <Route
          path={routePattern(paths.lok)}
          element={<ExternalRedirect to="https://jolly-kelpie-21326d.netlify.app/" />}
        />
        <Route
          path={routePattern(paths.linkedin)}
          element={<ExternalRedirect to="https://www.linkedin.com/in/blobosle" />}
        />
      </Routes>
    </Suspense>
  )
}
