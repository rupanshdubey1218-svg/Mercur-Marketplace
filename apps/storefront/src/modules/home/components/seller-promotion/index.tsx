import { ArrowUpRightMini } from "@medusajs/icons"
import { Button, Heading, Text } from "@modules/common/components/ui"

const vendorUrl =
  process.env.NEXT_PUBLIC_VENDOR_URL ?? "http://localhost:7001"

export default function SellerPromotion() {
  return (
    <section className="content-container py-12 small:py-16">
      <div className="relative overflow-hidden rounded-large border border-ui-border-base bg-gradient-to-r from-ui-bg-base via-ui-bg-subtle to-ui-bg-base">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-ui-tag-green-bg blur-3xl" />
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 p-8 small:p-12">
          <div className="flex flex-col gap-4 max-w-xl text-center lg:text-left">
            <Text className="txt-compact-small-plus uppercase tracking-widest text-ui-fg-interactive">
              For Sellers
            </Text>
            <Heading
              level="h2"
              className="text-2xl small:text-3xl text-ui-fg-base"
            >
              Start Selling on Our Marketplace
            </Heading>
            <Text className="text-ui-fg-subtle">
              Reach thousands of buyers, manage your catalog, and grow your
              business with our powerful vendor tools. Registration is free and
              takes just a few minutes.
            </Text>

            <ul className="flex flex-col gap-2 text-left mt-2">
              {[
                "Free seller account setup",
                "Dedicated vendor dashboard",
                "Secure payouts via Stripe Connect",
                "Full inventory & order management",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 txt-compact-small text-ui-fg-subtle"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-ui-fg-interactive shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center gap-4 shrink-0">
            <a
              href={`${vendorUrl}/register`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="primary"
                size="large"
                className="min-w-[200px] gap-2"
                data-testid="start-selling-cta"
              >
                Start Selling
                <ArrowUpRightMini />
              </Button>
            </a>
            <Text className="txt-compact-xsmall text-ui-fg-muted">
              Already a seller?{" "}
              <a
                href={`${vendorUrl}/login`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ui-fg-interactive hover:underline"
              >
                Sign in
              </a>
            </Text>
          </div>
        </div>
      </div>
    </section>
  )
}
