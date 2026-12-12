
import HomeHero from '../components/home/HomeHero'
import HomeBenefits from '../components/home/HomeBenefits'
import HomeCatalog from '../components/home/HomeCatalog'
import HomeBrands from '../components/home/HomeBrands'
import HomeProcess from '../components/home/HomeProcess'

import SpecialOffers from '../components/home/SpecialOffers'

import HomeOEMFinder from '../components/home/HomeOEMFinder'
import HomeFeaturedProducts from '../components/home/HomeFeaturedProducts'
import HomeQuickRFQ from '../components/home/HomeQuickRFQ'
import HomeTechnicalCenter from '../components/home/HomeTechnicalCenter'

import HomeFAQ from '../components/home/HomeFAQ'

export default function Home() {
  return (
    <>
      <HomeHero />

      {/* 4 feature cards */}
      <HomeBenefits />

      {/* Product categories */}
      <HomeCatalog />

      {/* Brands */}
      <HomeBrands />

      {/* How RFQ Works */}
      <HomeProcess />

      {/* Active offers */}
      <SpecialOffers />

      {/* Four functional sections */}
      <HomeOEMFinder />
      <HomeFeaturedProducts />
      <HomeQuickRFQ />
      <HomeTechnicalCenter />

      {/* FAQ */}
      <HomeFAQ />
    </>
  )
}
