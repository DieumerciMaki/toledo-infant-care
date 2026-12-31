const copyButton = document.querySelector("#copy");
const status = document.querySelector("#copy-status");
const manualCopy = document.querySelector("#manual-copy");
const questions = [...document.querySelectorAll(".checklist input")];

copyButton.hidden = false;

for (const question of questions) {
  question.addEventListener("change", () => {
    status.textContent = "";
    manualCopy.hidden = true;
    manualCopy.value = "";
  });
}

copyButton.addEventListener("click", async () => {
  const selected = questions
    .filter((question) => question.checked)
    .map((question) => "- " + question.parentElement.textContent.trim())
    .join("\n");

  if (!selected) {
    status.textContent = "Select at least one question to copy.";
    return;
  }

  try {
    await navigator.clipboard.writeText(selected);
    manualCopy.hidden = true;
    status.textContent = "Questions copied.";
  } catch {
    manualCopy.value = selected;
    manualCopy.hidden = false;
    manualCopy.select();
    status.textContent = "Select and copy the questions below.";
  }
});

const quoteForm = document.querySelector("#quote-form");
const quoteResult = document.querySelector("#quote-result");
const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

quoteForm.hidden = false;
quoteForm.addEventListener("input", () => {
  quoteResult.value = "";
});
quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(quoteForm);
  const summaries = ["first", "second"].map((key) => {
    const amount = Math.round(Number(fields.get(key + "-price")) * 100);
    const fees = Math.round(Number(fields.get(key + "-fees")) * 100);
    const recurring = amount * (fields.get(key + "-period") === "week" ? 52 : 12);
    return { monthly: recurring / 1200, firstYear: (recurring + fees) / 100 };
  });
  quoteResult.value = summaries.map(({ monthly, firstYear }, i) =>
    (i === 0 ? "First provider" : "Second provider") + " · " +
    dollars.format(monthly) + " average per month · " +
    dollars.format(firstYear) + " in the first year"
  ).join("\n");
});
