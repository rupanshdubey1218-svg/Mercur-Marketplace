import {
  ArrowPath,
  Buildings,
  CreditCard,
  TruckFast,
} from "@medusajs/icons"
import { Heading, Text } from "@modules/common/components/ui"

const benefits = [
  {
    icon: Buildings,
    title: "Multiple Sellers",
    description:
      "Browse products from hundreds of verified vendors in one marketplace.",
  },
  {
    icon: CreditCard,
    title: "Secure Checkout",
    description:
      "Shop with confidence using encrypted payments and buyer protection.",
  },
  {
    icon: TruckFast,
    title: "Fast Delivery",
    description:
      "Get your orders delivered quickly with reliable shipping partners.",
  },
  {
    icon: ArrowPath,
    title: "Easy Returns",
    description:
      "Hassle-free returns and refunds when you're not satisfied.",
  },
]

export default function MarketplaceBenefits() {
  return (
    <section className="bg-ui-bg-subtle border-y border-ui-border-base">
      <div className="content-container py-12 small:py-16">
        <div className="text-center mb-10">
          <Heading level="h2" className="text-2xl small:text-3xl text-ui-fg-base">
            Why Shop With Us
          </Heading>
          <Text className="text-ui-fg-subtle mt-2 max-w-xl mx-auto">
            A marketplace built for buyers and sellers — secure, fast, and
            trusted.
          </Text>
        </div>

        <ul className="grid grid-cols-1 small:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit) => (
            <li
              key={benefit.title}
              className="flex flex-col gap-4 p-6 bg-white rounded-large border border-ui-border-base hover:shadow-elevation-card-hover transition-shadow duration-200"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ui-bg-subtle text-ui-fg-base">
                <benefit.icon />
              </span>
              <div className="flex flex-col gap-2">
                <Heading level="h3" className="text-lg text-ui-fg-base">
                  {benefit.title}
                </Heading>
                <Text className="txt-compact-small text-ui-fg-subtle">
                  {benefit.description}
                </Text>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
