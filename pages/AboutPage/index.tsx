import AboutDetails from '@/component/AboutSections/AboutDetails/page'
import AboutHero from '@/component/AboutSections/AboutHero/page'
import AboutPara from '@/component/AboutSections/AboutPara/page'
import AwardsComponent from '@/component/AboutSections/AwardsSection/page'
import NewsletterComponent from '@/component/AboutSections/NewsLetter/page'
import OurJourney from '@/component/AboutSections/OurJorney/page'
import BlogComponent from '@/component/HomeSections/BlogSection/page'
import CTASection from "@/component/AboutSections/CTASection/page"
import React from 'react'
import OurTeam from '@/component/AboutSections/OurTeam/page'
import Advantages from '@/component/Advantage'

const AboutPage = () => {
  return (
    <div>
        <AboutHero />
        <AboutPara />
        <AboutDetails />
        <OurJourney />
        {/* <NewsletterComponent /> */}
        {/* <Advantages /> */}
        <OurTeam />
        <AwardsComponent />
        <CTASection />
    </div>
  )
}

export default AboutPage