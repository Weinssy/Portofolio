"use client";

import {
  ArchitectureIcon,
  DeployIcon,
  EngineeringIcon,
  InterfaceIcon,
  ScopeIcon,
} from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { PixelKitsuneEmblem } from "@/components/pixel-kitsune";
import { Reveal } from "@/components/reveal";
import { PROFILE, type ProcessStep } from "@/data/profile";
import { UI_COPY } from "@/lib/i18n";

function ProcessIcon({ kind }: { kind: ProcessStep["icon"] }) {
  switch (kind) {
    case "scope":
      return <ScopeIcon className="h-4 w-4" />;
    case "architecture":
      return <ArchitectureIcon className="h-4 w-4" />;
    case "interface":
      return <InterfaceIcon className="h-4 w-4" />;
    case "engineering":
      return <EngineeringIcon className="h-4 w-4" />;
    case "deploy":
      return <DeployIcon className="h-4 w-4" />;
  }
}

export function EditorialBand() {
  const { locale } = useLanguage();

  return (
    <section
      id="process"
      aria-labelledby="education-skills-heading"
      className="border-b border-[#262626] bg-[#0a0a0a]"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 divide-y divide-[#262626] md:grid-cols-2 md:divide-y-0 lg:grid-cols-12">
          <div className="py-12 md:border-r md:border-[#262626] md:pr-8 lg:col-span-4 lg:py-16 lg:pr-8">
            <Reveal>
              <h2
                id="education-skills-heading"
                className="font-display text-3xl uppercase tracking-[0.03em] text-[#f4f2ee]"
              >
                {UI_COPY.editorialBand.educationSkillsHeading[locale]}
              </h2>

              <div className="mt-7">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#ef4444]">
                  {UI_COPY.editorialBand.educationSubheading[locale]}
                </h3>
                <ul className="mt-4 space-y-5">
                  {PROFILE.education.map((item) => (
                    <li
                      key={item.title.en}
                      className="flex items-start justify-between gap-4 border-b border-[#262626] pb-4 last:border-b-0 last:pb-0"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#f4f2ee]">
                          {item.title[locale]}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#b0aca6]">
                          {item.institution[locale]}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs font-bold tracking-[0.06em] text-[#ef4444]">
                        {item.period[locale]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-[#262626] pt-7">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#ef4444]">
                  {UI_COPY.editorialBand.skillsSubheading[locale]}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {PROFILE.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-[2px] border border-[#3a3a3a] bg-[#121212] px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] text-[#f4f2ee]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="py-12 md:pl-8 lg:col-span-5 lg:border-r lg:border-[#262626] lg:px-9 lg:py-16">
            <Reveal delayMs={60}>
              <h2 className="font-display text-3xl uppercase tracking-[0.03em] text-[#f4f2ee]">
                {UI_COPY.editorialBand.processHeading[locale]}
              </h2>

              <ol className="relative mt-7 space-y-5">
                {PROFILE.workProcess.map((step, idx) => (
                  <li key={step.number} className="relative flex items-start gap-4">
                    <span className="font-display w-7 shrink-0 pt-1 text-xl leading-none text-[#ef4444]">
                      {step.number}
                    </span>

                    <div className="relative flex shrink-0 flex-col items-center">
                      <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#6b6863] bg-[#121212] text-[#f4f2ee]">
                        <ProcessIcon kind={step.icon} />
                      </span>
                      {idx < PROFILE.workProcess.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="mt-1 h-7 w-px bg-[#6b6863]"
                        />
                      )}
                    </div>

                    <div className="min-w-0 pt-0.5">
                      <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#f4f2ee]">
                        {step.title[locale]}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#b0aca6]">
                        {step.description[locale]}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <div className="crimson-statement-panel flex flex-col justify-between p-8 md:col-span-2 md:border-t md:border-[#262626] lg:col-span-3 lg:border-t-0 lg:p-9">
            <Reveal
              delayMs={120}
              className="flex h-full flex-col justify-between gap-10"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="font-display block text-6xl leading-none text-[#f4f2ee]/90"
                >
                  “
                </span>
                <blockquote className="mt-2 text-lg font-medium leading-relaxed text-[#f4f2ee] sm:text-xl">
                  {PROFILE.statement.quote[locale]}
                </blockquote>
                <div className="mt-6 flex items-center gap-3">
                  <PixelKitsuneEmblem className="h-7 w-7 shrink-0" />
                  <p className="font-editorial-italic text-3xl text-[#f4f2ee]">
                    {PROFILE.statement.signature}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#f4f2ee]/25 pt-5">
                <p className="text-[11px] font-bold uppercase leading-relaxed tracking-[0.14em] text-[#f4f2ee]">
                  {UI_COPY.editorialBand.statementFooter[locale]}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
