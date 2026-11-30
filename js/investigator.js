"use strict";

const investigationForm = document.querySelector("#investigation-form");
const caseStamp = document.querySelector(".case-stamp");
const classifiedMessage = document.querySelector("#classified-message");

function replayStampAnimation() {
  if (!caseStamp || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  caseStamp.classList.remove("is-pressing");
  void caseStamp.offsetWidth;
  caseStamp.classList.add("is-pressing");
}

if (caseStamp && classifiedMessage) {
  let stampActivations = 0;

  caseStamp.addEventListener("click", () => {
    replayStampAnimation();
    if (classifiedMessage.classList.contains("is-revealed")) {
      return;
    }

    stampActivations += 1;
    if (stampActivations === 3) {
      classifiedMessage.textContent = "CASE 000 — THE DEPARTMENT HAS BEEN LOOKING FOR ITSELF.";
      classifiedMessage.classList.remove("is-concealed");
      classifiedMessage.classList.add("is-revealed");
      caseStamp.setAttribute("aria-expanded", "true");
    }
  });
}

if (investigationForm) {
  const destinationInput = investigationForm.querySelector("#destination");
  const message = investigationForm.querySelector("#investigation-message");
  const resultsPanel = document.querySelector("#investigation-results");
  const ignoredTerms = new Set([
    "www", "com", "org", "net", "edu", "gov", "mil", "int", "io", "co", "uk",
    "http", "https", "html", "htm", "php", "index", "default", "example", "test",
    "localhost", "archive", "archives", "blog", "posts", "category", "categories",
    "the", "and", "for", "from", "with", "this", "that", "into", "about", "your",
    "our", "are", "was", "were", "has", "have", "not", "page"
  ]);
  let caseSequence = 0;

  function normalizeTerm(term) {
    let normalized = term.toLocaleLowerCase().replace(/[^a-z0-9]/g, "");

    if (normalized.length > 4 && normalized.endsWith("ies")) {
      normalized = `${normalized.slice(0, -3)}y`;
    } else if (normalized.length > 3 && normalized.endsWith("s") && !normalized.endsWith("ss")) {
      normalized = normalized.slice(0, -1);
    }

    return normalized;
  }

  function extractKeywords(value) {
    let decoded = value;
    try {
      decoded = decodeURIComponent(value);
    } catch {
      // Keep the original URL text when it contains malformed percent encoding.
    }

    return [...new Set(
      decoded
        .toLocaleLowerCase()
        .split(/[^a-z0-9]+/)
        .map(normalizeTerm)
        .filter((term) => term.length > 2 && !ignoredTerms.has(term))
    )];
  }

  function createCaseNumber() {
    caseSequence += 1;
    const timePart = Date.now().toString(36).toUpperCase();
    const sequencePart = caseSequence.toString(36).toUpperCase().padStart(2, "0");
    const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "0");
    return `DMP-${timePart}-${sequencePart}${randomPart}`;
  }

  function findMatches(keywords) {
    return [...document.querySelectorAll(".archive-card")]
      .map((card) => {
        const searchableText = [
          card.dataset.keywords || "",
          card.querySelector("h3").textContent,
          card.querySelector(":scope > p").textContent
        ].join(" ");
        const archiveTerms = new Set(extractKeywords(searchableText));
        const matchedTerms = keywords.filter((keyword) => archiveTerms.has(keyword));
        return { card, matchedTerms };
      })
      .filter((match) => match.matchedTerms.length > 0)
      .sort((first, second) => second.matchedTerms.length - first.matchedTerms.length);
  }

  function renderResults(caseNumber, keywords, matches) {
    resultsPanel.replaceChildren();

    const heading = document.createElement("h3");
    heading.id = "results-title";
    heading.className = "results-heading";
    heading.textContent = `Case ${caseNumber}`;
    resultsPanel.append(heading);

    const keywordSummary = document.createElement("p");
    keywordSummary.className = "results-summary";
    keywordSummary.textContent = keywords.length
      ? `Keywords identified: ${keywords.join(", ")}.`
      : "No distinctive keywords could be identified in the address.";
    resultsPanel.append(keywordSummary);

    if (!matches.length) {
      const noMatches = document.createElement("p");
      noMatches.className = "results-empty";
      noMatches.textContent = keywords.length
        ? "No existing archive files matched those keywords. Try a URL with a more descriptive path or query."
        : "No archive search was possible from that address. Try a URL with a descriptive page name or search term.";
      resultsPanel.append(noMatches);
      resultsPanel.hidden = false;
      return;
    }

    const matchHeading = document.createElement("p");
    matchHeading.className = "results-label";
    matchHeading.textContent = "Related files from the lost archives";
    resultsPanel.append(matchHeading);

    const list = document.createElement("ul");
    list.className = "results-list";
    matches.forEach(({ card, matchedTerms }) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = `#${card.id}`;
      link.textContent = `${card.querySelector("h3").textContent} — ${card.querySelector(".archive-file").textContent}`;

      const explanation = document.createElement("p");
      explanation.textContent = `Relevant because the address and this file share: ${matchedTerms.join(", ")}.`;
      item.append(link, explanation);
      list.append(item);
    });

    resultsPanel.append(list);
    resultsPanel.hidden = false;
  }

  investigationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    resultsPanel.hidden = true;
    resultsPanel.replaceChildren();

    const destination = destinationInput.value.trim();
    const hasWebScheme = /^https?:\/\/\S+$/i.test(destination);
    let parsedDestination;

    if (hasWebScheme) {
      try {
        parsedDestination = new URL(destination);
      } catch {
        parsedDestination = null;
      }
    }

    if (
      !parsedDestination ||
      !["http:", "https:"].includes(parsedDestination.protocol) ||
      !parsedDestination.hostname ||
      parsedDestination.username ||
      parsedDestination.password
    ) {
      message.textContent = "Enter a valid http:// or https:// address without spaces or sign-in credentials.";
      destinationInput.setAttribute("aria-invalid", "true");
      destinationInput.focus();
      return;
    }

    destinationInput.removeAttribute("aria-invalid");
    replayStampAnimation();
    const caseNumber = createCaseNumber();
    const submittedMissingUrl = document.body.dataset.dmpMissingUrl;
    const isCapturedMissingUrl = submittedMissingUrl === parsedDestination.href;
    const keywordSource = isCapturedMissingUrl
      ? document.body.dataset.dmpMissingPath
      : `${parsedDestination.hostname} ${parsedDestination.pathname} ${parsedDestination.search} ${parsedDestination.hash}`;
    const keywords = extractKeywords(keywordSource);
    const matches = findMatches(keywords);

    document.querySelectorAll(".case-file-number").forEach((number) => {
      number.textContent = caseNumber;
    });
    message.textContent = `Local case ${caseNumber} opened. No external lookup was performed.`;
    renderResults(caseNumber, keywords, matches);
  });

  destinationInput.addEventListener("input", () => {
    destinationInput.removeAttribute("aria-invalid");
    message.textContent = "";
  });

  const capturedMissingUrl = document.body.dataset.dmpMissingUrl;
  if (capturedMissingUrl) {
    destinationInput.value = capturedMissingUrl;
    investigationForm.requestSubmit();
  }
}
