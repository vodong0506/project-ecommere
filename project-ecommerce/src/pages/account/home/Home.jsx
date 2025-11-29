import React from 'react'
import { SectionBanner } from './SectionBanner'
import { SectionServices } from './SectionServices'
import { SectionOurCategories } from './SectionOurCategories'
import { SectionBestseller } from './SectionBestseller'
import { SectionFeaturedCategories } from './SectionFeaturedCategories'
import { SectionNewArrivals } from './SectionNewArrivals'

export const Home = () => {
  return (
    <>
      <SectionBanner />
      <SectionServices />
      <SectionOurCategories />
      <SectionBestseller />
      <SectionFeaturedCategories />
      <SectionNewArrivals />
    </>
  )
}
