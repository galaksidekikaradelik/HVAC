
import HomeHero from '../components/home/HomeHero'
import HomeBenefits from '../components/home/HomeBenefits'
import HomeCatalog from '../components/home/HomeCatalog'
import HomeBrands from '../components/home/HomeBrands'
import HomeProcess from '../components/home/HomeProcess'

import SpecialOffers from '../components/home/SpecialOffers'

import HomeOEMFinder from '../components/home/HomeOEMFinder'
import OEMCrossReference from '../components/home/OEMCrossReference'
import HomePartsComparison from '../components/home/HomePartsComparison'
import BulkQuoteSection from "../components/home/BulkQuoteSection";

import HomeFAQ from '../components/home/HomeFAQ'

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeBenefits />
      <HomeCatalog />
      <HomeBrands />
      <SpecialOffers />
      <HomeOEMFinder />
      <OEMCrossReference />
      <HomePartsComparison />
      <BulkQuoteSection />
      <HomeProcess />
      <HomeFAQ />
    </>
  )
}
