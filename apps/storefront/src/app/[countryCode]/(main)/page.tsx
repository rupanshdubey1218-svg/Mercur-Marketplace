import { Metadata } from "next"
import VoiceSearchBox from "@modules/voice-search/components/voice-search-box"
import FeaturedCategories from "@modules/home/components/featured-categories"
import FeaturedProducts from "@modules/home/components/featured-products"
import Hero from "@modules/home/components/hero"
import MarketplaceBenefits from "@modules/home/components/marketplace-benefits"
import SellerPromotion from "@modules/home/components/seller-promotion"
import { listCategories } from "@lib/data/categories"
import { getRegion } from "@lib/data/regions"

export const metadata: Metadata = {
  title: "Rupansh Store | Multi-Vendor Marketplace",
  description:
    "Shop from trusted sellers on our multi-vendor marketplace. Secure checkout, fast delivery, and easy returns.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params
  const { countryCode } = params

  const region = await getRegion(countryCode)

  if (!region) {
    return null
  }

  const categories = await listCategories({ limit: 20 })

  return (
    <>
      <Hero />
      <FeaturedCategories categories={categories ?? []} />
      <FeaturedProducts countryCode={countryCode} region={region} />
      <MarketplaceBenefits />
      <SellerPromotion />
      <VoiceSearchBox /> 	
    </>
  )
}
