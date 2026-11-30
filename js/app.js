"use strict";

document.documentElement.classList.add("js-enabled");

const siteBase = new URL(document.querySelector("base")?.href || "./", window.location.href);
document.documentElement.dataset.siteBase = siteBase.href;

if (document.body.dataset.page === "404") {
  const missingPageActions = document.querySelector("#missing-page-actions");
  const missingPageNotice = document.querySelector("#missing-page-notice");
  const missingPathValue = document.querySelector(".missing-path-value");
  const urlParameters = new URLSearchParams(window.location.search);
  const hasPathOverride = urlParameters.has("dmp-path");
  const basePath = siteBase.pathname.endsWith("/") ? siteBase.pathname : `${siteBase.pathname}/`;
  const currentRelativePath = window.location.pathname.startsWith(basePath)
    ? `/${window.location.pathname.slice(basePath.length)}`
    : window.location.pathname;
  const isDirect404File = currentRelativePath === "/404.html";

  if (hasPathOverride || !isDirect404File) {
    missingPageActions.hidden = false;

    const rawMissingPath = hasPathOverride
      ? urlParameters.get("dmp-path")
      : `${currentRelativePath}${window.location.search}${window.location.hash}`;

    if (!rawMissingPath || !rawMissingPath.trim()) {
      missingPathValue.textContent = "(empty pathname)";
      missingPageNotice.textContent = "The missing address was empty. Enter a complete http:// or https:// URL below to start an investigation.";
    } else {
      let missingUrl = null;
      try {
        if (hasPathOverride) {
          missingUrl = /^[a-z][a-z\d+.-]*:/i.test(rawMissingPath)
            ? new URL(rawMissingPath)
            : rawMissingPath.startsWith("//")
              ? new URL(`${window.location.protocol}${rawMissingPath}`)
              : new URL(`${basePath}${rawMissingPath.replace(/^\/+/, "")}`, window.location.origin);
        } else {
          missingUrl = new URL(window.location.href);
        }
      } catch {
        missingUrl = null;
      }

      if (
        !missingUrl ||
        !["http:", "https:"].includes(missingUrl.protocol) ||
        missingUrl.origin !== window.location.origin ||
        missingUrl.username ||
        missingUrl.password
      ) {
        missingPathValue.textContent = rawMissingPath;
        missingPageNotice.textContent = "The requested address could not be read as a safe web URL. Enter a valid http:// or https:// URL to investigate it.";
      } else {
        const relativeMissingPath = missingUrl.pathname.startsWith(basePath)
          ? `/${missingUrl.pathname.slice(basePath.length)}`
          : missingUrl.pathname;
        const displayPath = `${relativeMissingPath}${missingUrl.search}${missingUrl.hash}`;
        missingPathValue.textContent = displayPath || "(empty pathname)";

        if (relativeMissingPath && relativeMissingPath !== "/") {
          document.body.dataset.dmpMissingUrl = missingUrl.href;
          document.body.dataset.dmpMissingPath = displayPath;
          document.querySelector(".case-file").classList.add("is-signal-interference");
          missingPageNotice.textContent = "This address has not been recovered. The department has opened a local investigation.";
        } else {
          missingPageNotice.textContent = "No missing pathname was provided. Enter a complete http:// or https:// URL below to start an investigation.";
        }
      }
    }

    document.querySelector("#go-back").addEventListener("click", () => {
      if (window.history.length > 1 && document.referrer) {
        window.history.back();
      } else {
        window.location.assign(siteBase.href);
      }
    });

    document.querySelector("#investigate-another").addEventListener("click", () => {
      const input = document.querySelector("#destination");
      const message = document.querySelector("#investigation-message");
      const results = document.querySelector("#investigation-results");
      input.value = "";
      input.removeAttribute("aria-invalid");
      message.textContent = "";
      results.replaceChildren();
      results.hidden = true;
      input.focus();
      document.querySelector("#investigation").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
}
