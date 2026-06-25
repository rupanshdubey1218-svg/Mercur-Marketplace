"use client"

import { addToCart } from "@lib/data/cart"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Badge, Button, Text, clx } from "@modules/common/components/ui"
import Thumbnail from "@modules/products/components/thumbnail"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { VariantPrice } from "types/global"

type ProductWithSeller = HttpTypes.StoreProduct & {
  seller?: {
    name?: string
    handle?: string
  }
}

type ProductCardProps = {
  product: ProductWithSeller
  countryCode: string
}

function PriceDisplay({ price }: { price: VariantPrice | null }) {
  if (!price) {
    return (
      <Text className="txt-compact-small text-ui-fg-muted">Price unavailable</Text>
    )
  }

  return (
    <div className="flex items-center gap-x-2 flex-wrap">
      {price.price_type === "sale" && (
        <Text className="line-through txt-compact-small text-ui-fg-muted">
          {price.original_price}
        </Text>
      )}
      <Text
        className={clx("txt-compact-medium-plus font-semibold", {
          "text-ui-fg-interactive": price.price_type === "sale",
          "text-ui-fg-base": price.price_type !== "sale",
        })}
      >
        {price.calculated_price}
      </Text>
    </div>
  )
}

export default function ProductCard({ product, countryCode }: ProductCardProps) {
  const router = useRouter()
  const [isAdding, setIsAdding] = useState(false)

  const { cheapestPrice } = getProductPrice({ product })
  const singleVariant =
    product.variants?.length === 1 ? product.variants[0] : undefined
  const hasMultipleVariants = (product.variants?.length ?? 0) > 1

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (!singleVariant?.id) {
      router.push(`/${countryCode}/products/${product.handle}`)
      return
    }

    setIsAdding(true)
    try {
      await addToCart({
        variantId: singleVariant.id,
        quantity: 1,
        countryCode,
      })
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <article
      className="flex flex-col h-full bg-white border border-ui-border-base rounded-large overflow-hidden hover:shadow-elevation-card-hover transition-shadow duration-200"
      data-testid="featured-product-card"
    >
      <LocalizedClientLink
        href={`/products/${product.handle}`}
        className="group flex flex-col flex-1"
      >
        <div className="p-3 pb-0">
          <Thumbnail
            thumbnail={product.thumbnail}
            images={product.images}
            size="square"
            className="aspect-square"
          />
        </div>

        <div className="flex flex-col gap-2 p-4 flex-1">
          {product.seller?.name && (
            <Badge color="blue" className="w-fit">
              {product.seller.name}
            </Badge>
          )}

          <Text
            className="txt-compact-medium text-ui-fg-base line-clamp-2 group-hover:text-ui-fg-interactive transition-colors"
            data-testid="product-title"
          >
            {product.title}
          </Text>

          <PriceDisplay price={cheapestPrice} />
        </div>
      </LocalizedClientLink>

      <div className="p-4 pt-0 mt-auto">
        {hasMultipleVariants ? (
          <LocalizedClientLink href={`/products/${product.handle}`}>
            <Button variant="secondary" size="small" className="w-full">
              View Options
            </Button>
          </LocalizedClientLink>
        ) : (
          <Button
            variant="primary"
            size="small"
            className="w-full"
            isLoading={isAdding}
            disabled={!singleVariant?.id}
            onClick={handleAddToCart}
            data-testid="add-to-cart-button"
          >
            Add to Cart
          </Button>
        )}
      </div>
    </article>
  )
}
