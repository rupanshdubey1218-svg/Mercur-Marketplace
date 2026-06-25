import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Heading, Text, clx } from "@modules/common/components/ui"

type FeaturedCategoriesProps = {
  categories: HttpTypes.StoreProductCategory[]
}

const categoryColors = [
  "bg-blue-50 text-blue-700 border-blue-100",
  "bg-orange-50 text-orange-700 border-orange-100",
  "bg-green-50 text-green-700 border-green-100",
  "bg-purple-50 text-purple-700 border-purple-100",
  "bg-pink-50 text-pink-700 border-pink-100",
  "bg-teal-50 text-teal-700 border-teal-100",
]

export default function FeaturedCategories({
  categories,
}: FeaturedCategoriesProps) {
  const topLevel = categories
    .filter((c) => !c.parent_category)
    .slice(0, 6)

  if (topLevel.length === 0) {
    return null
  }

  return (
    <section className="content-container py-12 small:py-16">
      <div className="flex flex-col small:flex-row small:items-end small:justify-between gap-4 mb-8">
        <div>
          <Heading level="h2" className="text-2xl small:text-3xl text-ui-fg-base">
            Shop by Category
          </Heading>
          <Text className="text-ui-fg-subtle mt-2">
            Browse top categories from sellers across the marketplace
          </Text>
        </div>
        <LocalizedClientLink
          href="/store"
          className="txt-compact-small-plus text-ui-fg-interactive hover:underline"
        >
          View all products
        </LocalizedClientLink>
      </div>

      <ul className="grid grid-cols-2 small:grid-cols-3 lg:grid-cols-6 gap-4">
        {topLevel.map((category, index) => (
          <li key={category.id}>
            <LocalizedClientLink
              href={`/categories/${category.handle}`}
              className="group block h-full"
              data-testid="featured-category-link"
            >
              <div
                className={clx(
                  "flex flex-col items-center justify-center gap-3 p-6 rounded-large border transition-all duration-200 h-full min-h-[120px]",
                  "hover:shadow-elevation-card-hover hover:-translate-y-0.5",
                  categoryColors[index % categoryColors.length]
                )}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/80 text-lg font-bold uppercase">
                  {category.name?.charAt(0) ?? "?"}
                </span>
                <Text className="txt-compact-small-plus text-center line-clamp-2 group-hover:underline">
                  {category.name}
                </Text>
              </div>
            </LocalizedClientLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
