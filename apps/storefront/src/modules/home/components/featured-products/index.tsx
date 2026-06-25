import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import InteractiveLink from "@modules/common/components/interactive-link"
import { Heading, Text } from "@modules/common/components/ui"
import ProductCard from "@modules/home/components/featured-products/product-card"

type FeaturedProductsProps = {
  countryCode: string
  region: HttpTypes.StoreRegion
}

export default async function FeaturedProducts({
  countryCode,
  region,
}: FeaturedProductsProps) {
  const {
    response: { products },
  } = await listProducts({
    countryCode,
    regionId: region.id,
    queryParams: {
      limit: 8,
      fields:
        "*variants.calculated_price,+variants.inventory_quantity,*variants.images,+metadata,+tags,+seller.name,+seller.handle",
    },
  })

  if (!products || products.length === 0) {
    return (
      <section className="content-container py-12 small:py-16">
        <Heading level="h2" className="text-2xl small:text-3xl text-ui-fg-base mb-4">
          Featured Products
        </Heading>
        <Text className="text-ui-fg-subtle">
          No products available yet. Check back soon!
        </Text>
      </section>
    )
  }

  return (
    <section className="content-container py-12 small:py-16">
      <div className="flex flex-col small:flex-row small:items-end small:justify-between gap-4 mb-8">
        <div>
          <Heading level="h2" className="text-2xl small:text-3xl text-ui-fg-base">
            Featured Products
          </Heading>
          <Text className="text-ui-fg-subtle mt-2">
            Top picks from our marketplace sellers
          </Text>
        </div>
        <InteractiveLink href="/store">View all</InteractiveLink>
      </div>

      <ul className="grid grid-cols-2 small:grid-cols-3 lg:grid-cols-4 gap-4 small:gap-6">
        {products.map((product) => (
          <li key={product.id} className="h-full">
            <ProductCard product={product} countryCode={countryCode} />
          </li>
        ))}
      </ul>
    </section>
  )
}
