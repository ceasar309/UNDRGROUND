import { createMetadata } from '@/lib/seo'
import HeroSection from '@/components/home/HeroSection'
import FeaturedCollection from '@/components/home/FeaturedCollection'
import CampaignGallery from '@/components/home/CampaignGallery'
import NewArrivals from '@/components/home/NewArrivals'
import ProductCarousel from '@/components/home/ProductCarousel'
import BrandStory from '@/components/home/BrandStory'
import VideoCampaign from '@/components/home/VideoCampaign'
import SocialGallery from '@/components/home/SocialGallery'
import NewsletterSection from '@/components/home/NewsletterSection'

export const metadata = createMetadata()

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedCollection />
      <CampaignGallery />
      <NewArrivals />
      <ProductCarousel />
      <BrandStory />
      <VideoCampaign />
      <SocialGallery />
      <NewsletterSection />
    </>
  )
}
