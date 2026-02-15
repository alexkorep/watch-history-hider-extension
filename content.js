(() => {
  const SUBSCRIPTIONS_URL = "https://www.youtube.com/feed/subscriptions";
  const TITLE_TEXT = "Your watch history is off";
  const SUBTITLE_PREFIX = "You can change your setting at any time";
  const BUTTON_TEXT = "Update setting";

  function redirectHomeToSubscriptions() {
    if (window.location.pathname === "/") {
      window.location.replace(SUBSCRIPTIONS_URL);
    }
  }

  function isTargetNudge(wrapper) {
    if (!wrapper || !(wrapper instanceof HTMLElement)) return false;

    const titleEl = wrapper.querySelector("#title");
    const subtitleEl = wrapper.querySelector("#subtitle");
    const buttonEl = wrapper.querySelector("button");

    const title = titleEl?.textContent?.trim() || "";
    const subtitle = subtitleEl?.textContent?.trim() || "";
    const button = buttonEl?.textContent?.trim() || "";

    return (
      title === TITLE_TEXT &&
      subtitle.startsWith(SUBTITLE_PREFIX) &&
      button.includes(BUTTON_TEXT)
    );
  }

  function hideWatchHistoryNudge(root = document) {
    const wrappers = root.querySelectorAll(
      "ytd-feed-nudge-renderer #content-wrapper.style-scope.ytd-feed-nudge-renderer"
    );

    wrappers.forEach((wrapper) => {
      if (isTargetNudge(wrapper)) {
        const nudge = wrapper.closest("ytd-feed-nudge-renderer");
        if (nudge instanceof HTMLElement) {
          nudge.style.display = "none";
        } else {
          wrapper.style.display = "none";
        }
      }
    });
  }

  redirectHomeToSubscriptions();
  hideWatchHistoryNudge();

  window.addEventListener("yt-navigate-start", redirectHomeToSubscriptions);
  window.addEventListener("yt-navigate-finish", redirectHomeToSubscriptions);
  window.addEventListener("popstate", redirectHomeToSubscriptions);

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (!(node instanceof HTMLElement)) continue;

        if (node.matches?.("ytd-feed-nudge-renderer, #content-wrapper")) {
          hideWatchHistoryNudge(node);
        } else if (node.querySelector?.("ytd-feed-nudge-renderer, #content-wrapper")) {
          hideWatchHistoryNudge(node);
        }
      }
    }
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();
