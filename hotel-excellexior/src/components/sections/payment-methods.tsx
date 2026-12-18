import Link from "next/link";
import { CalendarCheck, MessageCircle, Smartphone, Wallet } from "lucide-react";
import Reveal from "@/components/motion/reveal";
import { PAYMENT_METHODS, SITE } from "@/lib/constants";
import type { SiteContent } from "@/lib/content";

const ICONS = [CalendarCheck, Smartphone, MessageCircle];

export default function PaymentMethods({ content }: { content: SiteContent["payment"] }) {
  return (
    <section className="bg-burgundy px-6 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brass">
            {content.eyebrow}
          </p>
          <h2 className="font-display text-balance mt-3 text-4xl font-semibold md:text-5xl">
            {content.title}
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-stone-soft/70">
            {content.text}
          </p>
        </Reveal>

        <div className="mt-10 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
          {PAYMENT_METHODS.map((method) => (
            <div key={method.id} className="rounded-sm bg-white/10 p-5">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <Wallet className="h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                {method.merchantCode ? method.label : "Espèces à l'arrivée"}
              </p>
              {method.merchantCode && (
                <>
                  <p className="mt-3 text-xs text-stone-soft/65">Code marchand</p>
                  <p className="font-display text-2xl font-semibold tabular-nums">{method.merchantCode}</p>
                  <p className="mt-1 text-xs text-stone-soft/65">
                    Composez <span className="font-semibold text-white">{method.dial}</span>
                  </p>
                </>
              )}
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-stone-soft/70">
          Nom du compte : <span className="font-semibold text-white">{SITE.merchantName}</span>
        </p>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {content.steps.map(({ title, description }, i) => {
            const Icon = ICONS[i];
            return (
            <Reveal key={i}>
              <Icon className="h-6 w-6 text-brass" aria-hidden="true" />
              <p className="mt-3 font-display text-lg font-semibold">{title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-soft/65">{description}</p>
            </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-12">
          <Link
            href="/contact#reservation"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-brass px-7 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-105"
          >
            {content.cta}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
