import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Button, Heading, Text } from "@modules/common/components/ui"

const vendorUrl =
  process.env.NEXT_PUBLIC_VENDOR_URL ?? "http://localhost:7001"

const Hero = () => {
  return (
    <section className="relative w-full border-b border-ui-border-base bg-gradient-to-br from-ui-bg-subtle via-white to-ui-bg-subtle overflow-hidden">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-ui-bg-interactive/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-ui-tag-orange-bg/20 blur-3xl" />
      </div>

      <div className="content-container relative z-10 flex flex-col items-center text-center py-16 small:py-24 lg:py-32 gap-8">
        <div className="flex flex-col gap-4 max-w-3xl">
          <Text className="txt-compact-small-plus uppercase tracking-widest text-ui-fg-interactive">
            Multi-Vendor Marketplace
          </Text>
          <Heading
            level="h1"
            className="text-4xl small:text-5xl lg:text-6xl leading-tight text-ui-fg-base font-semibold"
          >
            Discover Products from Trusted Sellers
          </Heading>
          <Text className="text-base small:text-lg text-ui-fg-subtle max-w-2xl mx-auto">
            Shop thousands of products from verified vendors. Secure checkout,
            fast delivery, and easy returns — all in one place.
          </Text>
        </div>

        <div className="flex flex-col xsmall:flex-row items-center gap-4 w-full xsmall:w-auto">
          <LocalizedClientLink href="/store" className="w-full xsmall:w-auto">
            <Button
              variant="primary"
              size="large"
              className="w-full xsmall:w-auto min-w-[160px]"
              data-testid="hero-shop-now"
            >
              Shop Now
            </Button>
          </LocalizedClientLink>
          <a
            href={`${vendorUrl}/register`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full xsmall:w-auto"
          >
            <Button
              variant="secondary"
              size="large"
              className="w-full xsmall:w-auto min-w-[160px]"
              data-testid="hero-become-seller"
            >
              Become a Seller
            </Button>
          </a>
        </div>

        <div className="grid grid-cols-2 small:grid-cols-4 gap-6 small:gap-10 pt-4 w-full max-w-3xl border-t border-ui-border-base mt-4">
          {[
            { label: "Verified Sellers", value: "100+" },
            { label: "Products Listed", value: "10K+" },
            { label: "Happy Customers", value: "50K+" },
            { label: "Categories", value: "50+" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <Text className="text-xl small:text-2xl font-semibold text-ui-fg-base">
                {stat.value}
              </Text>
              <Text className="txt-compact-small text-ui-fg-muted">
                {stat.label}
              </Text>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
