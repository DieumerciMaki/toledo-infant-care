"use client";

import { useState } from "react";

const questions = [
  "Do you have a spot for my baby’s age by my start date?",
  "How does your waitlist work? Is there a fee, and is it refundable?",
  "What are tuition, deposits and any additional fees?",
  "Do you accept Publicly Funded Child Care?",
  "How do you handle feeding and naps? Can I visit the infant room?",
  "What happens if I need to change my schedule or leave the program?",
];

export function Checklist() {
  const [selected, setSelected] = useState([true, true, true, false, false, false]);
  const [status, setStatus] = useState("");
  const [manual, setManual] = useState("");
  async function copy() {
    const value = questions.filter((_, i) => selected[i]).map((line) => "- " + line).join("\n");
    if (!value) {
      setStatus("Select at least one question to copy.");
      return;
    }
    try {
      await navigator.clipboard.writeText(value);
      setStatus("Questions copied.");
      setManual("");
    } catch {
      setManual(value);
      setStatus("Select and copy the questions below.");
    }
  }

  return <div className="checklist">
    <fieldset>
      <legend>Questions for the provider</legend>
      {questions.map((line, index) => <label key={line} className={selected[index] ? "selected-question" : undefined}>
        <input type="checkbox" checked={selected[index]} onChange={(event) => {
          const value = event.target.checked;
          setSelected(previous => previous.map((state, i) => i === index ? value : state));
          setStatus("");
          setManual("");
        }} />{line}
      </label>)}
    </fieldset>
    <div className="checklist-actions">
      <button type="button" className="button" onClick={copy}>Copy selected questions</button>
      <button type="button" className="print-button" onClick={() => window.print()}>Print call sheet</button>
    </div>
    <div className="print-notes" aria-hidden="true">
      <p>Provider ________________________________________</p>
      <p>Earliest opening _________________________________</p>
      <p>Callback date ____________________________________</p>
    </div>
    <p id="copy-status" className="small" role="status">{status}</p>
    {manual && <textarea id="manual-copy" aria-label="Selected questions to copy" readOnly value={manual} onFocus={(event) => event.target.select()} />}
  </div>;
}

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function QuoteForm() {
  const [result, setResult] = useState([]);
  function compare(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setResult(["first", "second"].map((key) => {
      const amount = Math.round(Number(form.get(key + "-price")) * 100);
      const fees = Math.round(Number(form.get(key + "-fees")) * 100);
      const recurring = amount * (form.get(key + "-period") === "week" ? 52 : 12);
      return { monthly: recurring / 1200, firstYear: (recurring + fees) / 100 };
    }));
  }

  return <form className="quote-form" onSubmit={compare} onChange={() => setResult([])}>
    <div className="routes">{["First", "Second"].map((label) => {
      const name = label.toLowerCase();
      return <fieldset key={label}><legend>{label} provider</legend>
        <label>Recurring price ($)<input name={name + "-price"} type="number" min="0" max="100000" step=".01" required /></label>
        <label>Billing period<select name={name + "-period"}><option value="week">Weekly</option><option value="month">Monthly</option></select></label>
        <label>One-time fees ($)<input name={name + "-fees"} type="number" min="0" max="100000" step=".01" defaultValue="0" required /></label>
      </fieldset>;
    })}</div>
    <button type="submit" className="button">Compare costs</button>
    <output className="quote-result" aria-live="polite">{result.map(({ monthly, firstYear }, i) => (
      (i === 0 ? "First provider" : "Second provider") + " · " +
      money.format(monthly) + " average per month · " + money.format(firstYear) + " in the first year"
    )).join("\n")}</output>
    <p className="small">Estimates assume a full year at the quoted rate, including the fees entered. Your numbers stay on this page.</p>
  </form>;
}
