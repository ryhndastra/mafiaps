"use client";

import { useState } from "react";
import { RiArrowDownSLine, RiQuestionLine } from "@remixicon/react";
import { FAQ_ITEMS } from "./data";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="w-full">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/85 bg-white/60 text-accent shadow-[0_8px_20px_rgba(8,51,74,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md">
          <RiQuestionLine size={20} aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-text-primary">
            Common Issues
          </h3>
          <p className="text-xs sm:text-sm text-text-secondary">
            Tap a question to see the fix.
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          const panelId = `faq-panel-${item.id}`;

          return (
            <div
              key={item.id}
              className={`overflow-hidden rounded-2xl border transition-all duration-200 backdrop-blur-md ${
                isOpen
                  ? "border-white/90 bg-white/60 shadow-[0_14px_36px_rgba(8,51,74,0.10),inset_0_1px_0_rgba(255,255,255,0.95)]"
                  : "border-white/75 bg-white/44 shadow-[0_8px_24px_rgba(8,51,74,0.06),inset_0_1px_0_rgba(255,255,255,0.88)] hover:border-white/90 hover:bg-white/55"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(item.id)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="text-sm sm:text-base font-bold tracking-tight text-text-primary">
                  {item.question}
                </span>
                <RiArrowDownSLine
                  size={20}
                  aria-hidden="true"
                  className={`shrink-0 text-accent transition-transform duration-300 ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>

              <div
                id={panelId}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-border-subtle/60 px-5 pt-3.5 pb-4">
                    <p className="text-xs sm:text-sm leading-relaxed text-text-secondary">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
