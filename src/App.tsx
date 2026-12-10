import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { ScrollToTop } from './components/ScrollToTop'
import { UIProvider } from './context/UIContext'
import { AboutPage } from './pages/AboutPage'
import { CollectionPage } from './pages/CollectionPage'
import { CollectionsPage } from './pages/CollectionsPage'
import { HomePage } from './pages/HomePage'
import { LookbookPage } from './pages/LookbookPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { VisitPage } from './pages/VisitPage'

export default function App() {
  return (
    <BrowserRouter>
      <UIProvider>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="collections" element={<CollectionsPage />} />
            <Route path="collections/:category" element={<CollectionPage />} />
            <Route path="lookbook" element={<LookbookPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="visit" element={<VisitPage />} />
            <Route path="contact" element={<VisitPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </UIProvider>
    </BrowserRouter>
  )
}
