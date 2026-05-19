import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { pricingPlans } from "@/components/sections/figmaland-data";
import { cn } from "@/lib/cn";

export function Pricing() {
  return (
    <Section
      id="pricing"
      surface="dark"
      className="scroll-mt-24"
      aria-labelledby="pricing-title"
    >
      <div className="mx-auto flex w-full max-w-[72rem] flex-col items-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl text-center">
          <h2
            id="pricing-title"
            className="text-balance font-brand-display text-brand-h2 text-brand-ink-inverse"
          >
            Pricing
          </h2>
          <p className="mt-5 font-brand-display text-brand-body text-brand-ink-inverse/90">
            Most calendars are designed for teams. Slate is designed for
            freelancers
          </p>
        </div>

        <div className="mt-20 grid w-full gap-8 lg:grid-cols-3 lg:items-center">
          {pricingPlans.map((plan) => (
            <Card
              key={plan.name}
              variant={plan.highlighted ? "contrast" : "default"}
              className={cn(
                "mx-auto flex min-h-[38rem] w-full max-w-[21rem] flex-col items-center p-brand-card text-center",
                plan.highlighted && "min-h-[43rem] justify-center",
              )}
            >
              <div>
                <h3 className="font-brand-display text-brand-h3">
                  {plan.name}
                </h3>
                <p
                  className={cn(
                    "mt-1 max-w-40 font-brand-display text-brand-small",
                    plan.highlighted
                      ? "text-brand-ink-inverse"
                      : "text-brand-ink-muted",
                  )}
                >
                  {plan.description}
                </p>
              </div>

              <div className="mt-7 flex items-center gap-2">
                <span className="font-brand-display text-brand-h1">
                  {plan.price}
                </span>
                <span className="flex flex-col items-start font-brand-display text-brand-small">
                  <span className="text-brand-h3">$</span>
                  <span>Per Month</span>
                </span>
              </div>

              <ul className="mt-7 flex flex-col gap-2 font-brand-display text-brand-small">
                {plan.features.map((feature, index) => (
                  <li key={`${plan.name}-${index}`} className="flex items-center gap-2">
                    <CheckIcon
                      className={cn(
                        "size-4 shrink-0",
                        plan.highlighted
                          ? "text-brand-ink-inverse"
                          : "text-brand-primary",
                      )}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <ButtonLink
                href="#contact"
                variant={plan.highlighted ? "inverse" : "primary"}
                className="mt-auto w-full"
              >
                Order Now
              </ButtonLink>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
