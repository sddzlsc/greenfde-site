"use client";

import { useMemo, useState } from "react";

type Inputs = {
  people: number;
  hoursPerWeek: number;
  hourlyCost: number;
  weeksPerYear: number;
  automatableShare: number;
  qualityYield: number;
  buildCost: number;
  monthlyRunCost: number;
};

const defaults: Inputs = {
  people: 3,
  hoursPerWeek: 5,
  hourlyCost: 45,
  weeksPerYear: 46,
  automatableShare: 70,
  qualityYield: 85,
  buildCost: 4900,
  monthlyRunCost: 300,
};

function num(value: string, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.max(0, parsed) : fallback;
}

const usd0 = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const usdCompact = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 1,
});

export function RoiCalculator() {
  const [inputs, setInputs] = useState<Inputs>(defaults);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const hoursPerYear = inputs.people * inputs.hoursPerWeek * inputs.weeksPerYear;
    const automationFactor = (inputs.automatableShare / 100) * (inputs.qualityYield / 100);
    const hoursReleased = hoursPerYear * automationFactor;
    const annualValue = hoursReleased * inputs.hourlyCost;
    const annualRunCost = inputs.monthlyRunCost * 12;
    const annualNet = annualValue - annualRunCost;
    const firstYearNet = annualNet - inputs.buildCost;
    const monthlyNet = annualValue / 12 - inputs.monthlyRunCost;
    const paybackMonths =
      monthlyNet > 0 && inputs.buildCost > 0 ? inputs.buildCost / monthlyNet : null;
    const roi = inputs.buildCost > 0 ? (firstYearNet / inputs.buildCost) * 100 : null;

    return {
      hoursPerYear,
      hoursReleased,
      annualValue,
      annualRunCost,
      annualNet,
      firstYearNet,
      monthlyNet,
      paybackMonths,
      roi,
    };
  }, [inputs]);

  function update(key: keyof Inputs, value: string) {
    setInputs((previous) => ({ ...previous, [key]: num(value) }));
  }

  function reset() {
    setInputs(defaults);
    setCopied(false);
  }

  async function copySummary() {
    const payback =
      result.paybackMonths === null
        ? "not recovered"
        : `${result.paybackMonths.toFixed(1)} months`;
    const summary = [
      "GreenFDE — AI automation ROI estimate",
      `Assumptions: ${inputs.people} people, ${inputs.hoursPerWeek} hrs/week each, ${inputs.hourlyCost} USD/hr loaded, ${inputs.weeksPerYear} weeks/year, ${inputs.automatableShare}% automatable, ${inputs.qualityYield}% quality yield.`,
      `Build cost: ${usd0.format(inputs.buildCost)}; running cost: ${usd0.format(inputs.monthlyRunCost)}/month.`,
      `Hours released per year: ${result.hoursReleased.toFixed(0)}`,
      `Annual labor value: ${usd0.format(result.annualValue)}`,
      `First-year net value: ${usd0.format(result.firstYearNet)}`,
      `Payback: ${payback}`,
      "This is a planning estimate, not a guarantee.",
    ].join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  const paybackText =
    result.paybackMonths === null
      ? "Not recovered"
      : result.paybackMonths > 60
        ? "60+ months"
        : `${result.paybackMonths.toFixed(1)} mo`;

  return (
    <div>
      <div className="calc">
        <form className="calc-inputs" onSubmit={(e) => e.preventDefault()}>
          <div className="calc-inputs-top">
            <h2>Your assumptions</h2>
            <button type="button" className="calc-reset" onClick={reset}>
              Reset
            </button>
          </div>

          <div className="calc-field">
            <label htmlFor="people">
              <span>People doing the task</span>
              <span className="calc-unit">people</span>
            </label>
            <input
              id="people"
              type="number"
              min={1}
              max={1000}
              step={1}
              inputMode="decimal"
              value={inputs.people}
              onChange={(e) => update("people", e.target.value)}
            />
          </div>

          <div className="calc-field">
            <label htmlFor="hours">
              <span>Hours per person, per week</span>
              <span className="calc-unit">hours / week</span>
            </label>
            <input
              id="hours"
              type="number"
              min={0}
              max={60}
              step={0.5}
              inputMode="decimal"
              value={inputs.hoursPerWeek}
              onChange={(e) => update("hoursPerWeek", e.target.value)}
            />
            <p className="calc-field-hint">Only the part of the week that is repetitive enough to automate.</p>
          </div>

          <div className="calc-field">
            <label htmlFor="cost">
              <span>Loaded hourly cost</span>
              <span className="calc-unit">USD / hour</span>
            </label>
            <input
              id="cost"
              type="number"
              min={1}
              max={1000}
              step={1}
              inputMode="decimal"
              value={inputs.hourlyCost}
              onChange={(e) => update("hourlyCost", e.target.value)}
            />
            <p className="calc-field-hint">Salary plus benefits, overhead and the cost of supervision.</p>
          </div>

          <div className="calc-field">
            <label htmlFor="weeks">
              <span>Working weeks per year</span>
              <span className="calc-unit">weeks</span>
            </label>
            <input
              id="weeks"
              type="number"
              min={1}
              max={52}
              step={1}
              inputMode="decimal"
              value={inputs.weeksPerYear}
              onChange={(e) => update("weeksPerYear", e.target.value)}
            />
          </div>

          <div className="calc-field">
            <label htmlFor="share">
              <span>Share of the task that can be automated</span>
              <span className="calc-unit">percent</span>
            </label>
            <input
              id="share"
              type="number"
              min={0}
              max={100}
              step={5}
              inputMode="decimal"
              value={inputs.automatableShare}
              onChange={(e) => update("automatableShare", e.target.value)}
            />
            <p className="calc-field-hint">Be conservative. The awkward 30% usually takes most of the effort.</p>
          </div>

          <div className="calc-field">
            <label htmlFor="yield">
              <span>Share of automated cases that pass review</span>
              <span className="calc-unit">percent</span>
            </label>
            <input
              id="yield"
              type="number"
              min={0}
              max={100}
              step={5}
              inputMode="decimal"
              value={inputs.qualityYield}
              onChange={(e) => update("qualityYield", e.target.value)}
            />
            <p className="calc-field-hint">An estimate of quality yield. Start at 80–90% for a human-reviewed pilot.</p>
          </div>

          <div className="calc-field">
            <label htmlFor="build">
              <span>One-time build cost</span>
              <span className="calc-unit">USD</span>
            </label>
            <input
              id="build"
              type="number"
              min={0}
              max={1000000}
              step={100}
              inputMode="decimal"
              value={inputs.buildCost}
              onChange={(e) => update("buildCost", e.target.value)}
            />
            <p className="calc-field-hint">A GreenFDE production pilot starts at US$4,900. Include internal time if you want a fuller picture.</p>
          </div>

          <div className="calc-field">
            <label htmlFor="run">
              <span>Monthly running cost</span>
              <span className="calc-unit">USD / month</span>
            </label>
            <input
              id="run"
              type="number"
              min={0}
              max={100000}
              step={10}
              inputMode="decimal"
              value={inputs.monthlyRunCost}
              onChange={(e) => update("monthlyRunCost", e.target.value)}
            />
            <p className="calc-field-hint">Model usage, hosting, tools and the human time to review exceptions.</p>
          </div>
        </form>

        <div className="calc-results" aria-live="polite">
          <p className="calc-results-label">Your estimate · first-year net value</p>
          <p className={result.firstYearNet < 0 ? "calc-primary is-negative" : "calc-primary"}>
            {usd0.format(result.firstYearNet)}
          </p>
          <p className="calc-primary-sub">
            Annual labor value minus running costs and the one-time build, assuming
            released hours are put to useful work.
          </p>

          <div className="calc-metrics">
            <div className="calc-metric">
              <strong>{result.hoursReleased < 100 ? result.hoursReleased.toFixed(0) : result.hoursReleased.toFixed(0)}</strong>
              <span>Hours released / year</span>
            </div>
            <div className="calc-metric">
              <strong>{usdCompact.format(result.annualValue)}</strong>
              <span>Annual capacity value</span>
            </div>
            <div className="calc-metric">
              <strong>{paybackText}</strong>
              <span>Simple payback</span>
            </div>
            <div className="calc-metric">
              <strong>{result.roi === null ? "—" : `${Math.round(result.roi)}%`}</strong>
              <span>First-year ROI on build cost</span>
            </div>
          </div>

          <button type="button" className="calc-copy" onClick={copySummary}>
            {copied ? "Copied to clipboard" : "Copy this summary"}
          </button>
          <p className="calc-results-note">
            Planning estimate only. It does not include change management, integration
            surprises, downtime, or the cost of errors. Use it to frame a conversation,
            not as a guarantee.
          </p>
        </div>
      </div>
    </div>
  );
}
