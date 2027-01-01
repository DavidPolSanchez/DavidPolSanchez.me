"use client";
import React, { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { useI18n } from "@/i18n/I18nProvider";

const USER = "DavidPolSanchez";

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

const LEVEL_CLASS = [
  "bg-white/5",
  "bg-green-900",
  "bg-green-700",
  "bg-green-500",
  "bg-green-300",
];

const GitHubActivity = () => {
  const { dict, lang } = useI18n();
  const t = dict.about;
  const [days, setDays] = useState<Day[] | null>(null);
  const [total, setTotal] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: { total: { lastYear: number }; contributions: Day[] }) => {
        setDays(data.contributions);
        setTotal(data.total.lastYear);
      })
      .catch(() => setFailed(true));
  }, []);

  // Pad the start so the first column begins on Sunday, like GitHub.
  const weeks: (Day | null)[][] = [];
  if (days?.length) {
    const pad = new Date(days[0].date).getDay();
    const cells: (Day | null)[] = [...Array(pad).fill(null), ...days];
    for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  }

  return (
    <section className="py-16 px-4 max-w-4xl mx-auto text-white">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <h2 className="text-3xl font-bold">{t.githubTitle}</h2>
        <a
          href={`https://github.com/${USER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-green-300 hover:text-green-200"
        >
          <FaGithub className="w-5 h-5" /> @{USER}
        </a>
      </div>
      <div className="p-6 rounded-2xl bg-green-950/20 border border-white/5">
        {failed ? (
          <p className="text-gray-400">{t.githubUnavailable}</p>
        ) : !days ? (
          <div className="h-[120px] animate-pulse rounded-lg bg-white/5" />
        ) : (
          <>
            <div className="overflow-x-auto pb-2">
              <div className="flex gap-[3px] w-max">
                {weeks.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-[3px]">
                    {week.map((d, di) =>
                      d ? (
                        <div
                          key={d.date}
                          title={t.githubDay
                            .replace("{count}", String(d.count))
                            .replace("{date}", new Date(d.date).toLocaleDateString(lang, { dateStyle: "medium" }))}
                          className={`w-[11px] h-[11px] rounded-[2px] ${LEVEL_CLASS[d.level]}`}
                        />
                      ) : (
                        <div key={`pad-${di}`} className="w-[11px] h-[11px]" />
                      )
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-gray-400">
              <span>
                <span className="text-white font-semibold">{total}</span> {t.githubContributions}
              </span>
              <span className="flex items-center gap-1.5">
                {t.less}
                {LEVEL_CLASS.map((c) => (
                  <span key={c} className={`w-[11px] h-[11px] rounded-[2px] ${c}`} />
                ))}
                {t.more}
              </span>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default GitHubActivity;
