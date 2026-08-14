"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { faqs } from "@/lib/data";
import { Section, SectionHeader } from "./ui/section";
import { EASE, Reveal } from "./ui/motion-primitives";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faq" className="border-t border-line">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <SectionHeader eyebrow="FAQ" title="Common" accent="questions" />

        <div>
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-button-${i}`;

            return (
              <Reveal key={faq.q} delay={0.04 * i}>
                <div className="border-b border-line first:border-t">
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left transition-colors duration-200 hover:text-accent"
                    >
                      <span className="text-base font-medium md:text-lg">{faq.q}</span>
                      <span
                        aria-hidden="true"
                        className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line"
                      >
                        <span className="absolute h-px w-3 bg-current" />
                        <motion.span
                          className="absolute h-3 w-px bg-current"
                          animate={{ scaleY: isOpen ? 0 : 1 }}
                          transition={{ duration: 0.25, ease: EASE }}
                        />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-7 pr-10 text-sm leading-relaxed text-muted md:text-base">
                          {faq.a}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
