import {
  RiAlertLine,
  RiArrowGoBackLine,
  RiCheckLine,
  RiCheckboxCircleLine,
  RiDownload2Line,
  RiExternalLinkLine,
  RiFileCopyLine,
  RiInformationLine,
} from "@remixicon/react";
import type { GuideCallout, GuideMethod, PlatformConfig } from "./types";
import { MethodSwitcher } from "./PlatformTabs";

interface GuideTimelineProps {
  config: PlatformConfig;
  activeMethod: GuideMethod;
  onSelectMethod: (methodId: string) => void;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
}

function CalloutBanner({ callout }: { callout: GuideCallout }) {
  const isWarning = callout.tone === "warning";

  return (
    <div
      className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-xs sm:text-sm leading-relaxed backdrop-blur-sm ${
        isWarning
          ? "border-amber-300/75 bg-amber-50/75 text-amber-950"
          : "border-white/80 bg-sky-50/65 text-text-primary"
      }`}
    >
      {isWarning ? (
        <RiAlertLine
          size={18}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-amber-600"
        />
      ) : (
        <RiInformationLine
          size={18}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-accent"
        />
      )}
      <p>{callout.text}</p>
    </div>
  );
}

function CopyBlock({
  label,
  value,
  copyId,
  copiedKey,
  onCopy,
}: {
  label?: string;
  value: string;
  copyId: string;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
}) {
  const isCopied = copiedKey === copyId;

  return (
    <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-white/80 bg-white/55 px-4 py-3 backdrop-blur-md">
      <div className="min-w-0">
        {label && (
          <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-text-muted">
            {label}
          </p>
        )}
        <code className="block overflow-x-auto font-mono text-xs sm:text-sm font-medium text-text-primary">
          {value}
        </code>
      </div>
      <button
        type="button"
        onClick={() => onCopy(copyId, value)}
        className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-accent/90 px-4 text-xs font-semibold text-text-on-accent shadow-xs transition-colors hover:bg-accent"
      >
        {isCopied ? (
          <>
            <RiCheckLine size={15} aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <RiFileCopyLine size={15} aria-hidden="true" />
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}

export function GuideTimeline({
  config,
  activeMethod,
  onSelectMethod,
  copiedKey,
  onCopy,
}: GuideTimelineProps) {
  return (
    <div className="relative rounded-3xl border border-white/80 bg-white/55 p-5 sm:p-8 shadow-[0_24px_64px_rgba(8,51,74,0.13),inset_0_1px_0_rgba(255,255,255,0.92),inset_0_-1px_0_rgba(126,192,227,0.22)] backdrop-blur-md">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-text-primary">
          {config.heading}
        </h3>
        <p className="text-xs sm:text-sm font-medium text-text-muted">
          {config.subtitle}
        </p>
      </div>

      {config.topNotice && (
        <div className="htp-swap mt-4">
          <CalloutBanner callout={config.topNotice} />
        </div>
      )}

      <MethodSwitcher
        methods={config.methods}
        activeMethodId={activeMethod.id}
        onSelectMethod={onSelectMethod}
      />

      <div className="relative mt-6">
        <div
          aria-hidden="true"
          className="absolute top-4 bottom-8 left-4 w-0.5 -translate-x-1/2 rounded-full bg-gradient-to-b from-accent/65 via-sky-300/80 to-emerald-400/70"
        />

        <ol className="space-y-4">
          {activeMethod.steps.map((step, index) => (
            <li
              key={`${config.id}-${activeMethod.id}-${step.title}`}
              className="htp-swap relative flex items-start gap-4"
            >
              <span className="relative z-10 mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/85 bg-accent/90 font-mono text-xs font-bold text-text-on-accent shadow-[0_6px_14px_rgba(0,107,153,0.26)]">
                {index + 1}
              </span>

              <div className="min-w-0 flex-1 rounded-2xl border border-white/80 bg-white/52 p-4 sm:p-5 shadow-[0_8px_24px_rgba(8,51,74,0.06),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md">
                <h4 className="text-sm sm:text-base font-bold tracking-tight text-text-primary">
                  {step.title}
                </h4>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-text-secondary">
                  {step.description}
                </p>

                {step.copyBox && (
                  <CopyBlock
                    label={step.copyBox.label}
                    value={step.copyBox.value}
                    copyId={`step-${config.id}-${activeMethod.id}-${index}`}
                    copiedKey={copiedKey}
                    onCopy={onCopy}
                  />
                )}

                {step.actions && step.actions.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap gap-2.5">
                    {step.actions.map((action) => {
                      const isPrimary = action.variant === "primary";
                      return (
                        <a
                          key={action.label}
                          href={action.href}
                          target={action.external ? "_blank" : undefined}
                          rel={action.external ? "noopener noreferrer" : undefined}
                          className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 text-xs sm:text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                            isPrimary
                              ? "border border-white/35 bg-accent/90 text-text-on-accent shadow-[0_8px_20px_rgba(0,107,153,0.24)] hover:bg-accent"
                              : "border border-white/80 bg-white/60 text-text-primary backdrop-blur-md hover:border-border-accent hover:bg-white/90 hover:text-accent"
                          }`}
                        >
                          {isPrimary ? (
                            <RiDownload2Line size={16} aria-hidden="true" />
                          ) : (
                            <RiExternalLinkLine size={15} aria-hidden="true" />
                          )}
                          <span>{action.label}</span>
                        </a>
                      );
                    })}
                  </div>
                )}

                {step.callout && (
                  <div className="mt-3.5">
                    <CalloutBanner callout={step.callout} />
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="htp-swap relative mt-5 flex items-center gap-4">
          <span className="relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white bg-emerald-500 text-white shadow-[0_6px_14px_rgba(16,185,129,0.28)]">
            <RiCheckboxCircleLine size={18} aria-hidden="true" />
          </span>
          <p className="text-sm sm:text-base font-bold text-emerald-700">
            All set, have fun!
          </p>
        </div>
      </div>

      <div className="htp-swap mt-7 rounded-2xl border border-dashed border-sky-400/75 bg-white/45 p-4 sm:p-5 backdrop-blur-md">
        <div className="flex items-center gap-2 text-text-primary">
          <RiArrowGoBackLine
            size={16}
            aria-hidden="true"
            className="text-accent"
          />
          <h4 className="text-xs sm:text-sm font-bold">
            Return to Official Growtopia
          </h4>
        </div>
        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-text-secondary">
          {config.revertText}
        </p>
        {config.revertCopy && (
          <CopyBlock
            value={config.revertCopy}
            copyId={`revert-${config.id}`}
            copiedKey={copiedKey}
            onCopy={onCopy}
          />
        )}
      </div>

      <p className="mt-4 text-center text-xs text-text-muted">
        Still unable to connect? Reach out to staff on MafiaPS Discord with a
        screenshot of the error.
      </p>
    </div>
  );
}
