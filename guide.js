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
