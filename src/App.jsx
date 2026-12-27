
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import SiteLayout from './components/layout/SiteLayout'
import PagePlaceholder from './components/ui/PagePlaceholder'
import { SearchProvider } from './context/SearchProvider'

import Home from './pages/Home'
import Products from './pages/Products'
import FAQ from './pages/FAQ'
import Contact from './pages/Contact'
import ProductCategory from './pages/ProductCategory'
import ProductDetail from './pages/ProductDetail'
import Brands from './pages/Brands'

import TermsOfUse from './pages/TermsOfUse'
import PrivacyPolicy from './pages/PrivacyPolicy'

const Placeholder = ({ title }) => (
  <PagePlaceholder title={title} />
)

export default function App() {
  return (
    <BrowserRouter>
      <SearchProvider>
        <Routes>

          {/* MAIN WEBSITE */}
          <Route element={<SiteLayout />}>

            <Route index element={<Home />} />

            <Route
              path="/products/:slug"
              element={<ProductDetail />}
            />

            <Route
              path="products"
              element={<Products />}
            />

            <Route
              path="/products/category/:slug/*"
              element={<ProductCategory />}
            />

            <Route
              path="/brands"
              element={<Brands />}
            />

            <Route
              path="technical-center"
              element={<Placeholder title="Texniki bilik mərkəzi" />}
            />

            <Route
              path="technical-center/:slug"
              element={<Placeholder title="Məqalə" />}
            />

            <Route
              path="faq"
              element={<FAQ />}
            />

            <Route
              path="contact"
              element={<Contact />}
            />

            <Route
              path="*"
              element={<Placeholder title="404 — Səhifə tapılmadı" />}
            />

            <Route 
              path="terms-of-use" 
              element={<TermsOfUse />} 
            />

            <Route 
              path= "privacy-policy" 
              element={<PrivacyPolicy />} 
            />

          </Route>

        </Routes>
      </SearchProvider>
    </BrowserRouter>
  )
}
