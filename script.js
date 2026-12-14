const list = document.querySelector("#starred");
const status = document.querySelector("#status");
const searchInput = document.querySelector("#repository-search");
<<<<<<< Updated upstream
=======
const languageFilter = document.querySelector("#language-filter");
>>>>>>> Stashed changes

let repositoryCount = 0;
let repositoriesLoaded = false;

function filterRepositories() {
  if (!repositoriesLoaded) {
    return;
  }

  const query = searchInput.value.trim().toLowerCase();
<<<<<<< Updated upstream
  let visibleCount = 0;

  for (const item of list.children) {
    const matches = item.dataset.name.includes(query);
=======
  const selectedLanguage = languageFilter.value.toLowerCase();
  let visibleCount = 0;

  for (const item of list.children) {
    const matches =
      item.dataset.name.includes(query) &&
      (!selectedLanguage || item.dataset.language === selectedLanguage);
>>>>>>> Stashed changes
    item.hidden = !matches;
    if (matches) {
      visibleCount += 1;
    }
  }

<<<<<<< Updated upstream
  if (!query) {
=======
  if (!query && !selectedLanguage) {
>>>>>>> Stashed changes
    status.textContent = repositoryCount
      ? `${repositoryCount} starred repositories`
      : "No starred repositories yet.";
  } else if (visibleCount) {
    status.textContent = `Showing ${visibleCount} of ${repositoryCount} starred repositories.`;
<<<<<<< Updated upstream
  } else {
    status.textContent = `No repositories match "${searchInput.value}".`;
=======
  } else if (query && selectedLanguage) {
    status.textContent = `No repositories match "${searchInput.value}" in ${languageFilter.value}.`;
  } else if (query) {
    status.textContent = `No repositories match "${searchInput.value}".`;
  } else {
    status.textContent = `No starred repositories use ${languageFilter.value}.`;
>>>>>>> Stashed changes
  }
}

searchInput.addEventListener("input", filterRepositories);
<<<<<<< Updated upstream
=======
languageFilter.addEventListener("change", filterRepositories);
>>>>>>> Stashed changes

function isRepositoryEvent(event) {
  return (
    event !== null &&
    typeof event === "object" &&
    typeof event.name === "string" &&
    /^[\w.-]+\/[\w.-]+$/.test(event.name) &&
    typeof event.starred === "string" &&
    typeof event.language === "string" &&
    event.language.trim().length > 0
  );
}

fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Could not load events.json (${response.status})`);
    }

    return response.json();
  })
  .then((events) => {
    if (!Array.isArray(events) || !events.every(isRepositoryEvent)) {
      throw new Error("events.json must contain repository names, dates, and languages");
    }

    const languages = [...new Set(events.map((event) => event.language))].sort((a, b) =>
      a.localeCompare(b)
    );
    for (const language of languages) {
      const option = document.createElement("option");
      option.value = language;
      option.textContent = language;
      languageFilter.append(option);
    }

    const items = events.map((event) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
<<<<<<< Updated upstream
      item.dataset.name = event.name.toLowerCase();
=======
      const language = document.createElement("span");
      const date = document.createElement("span");
      item.dataset.name = event.name.toLowerCase();
      item.dataset.language = event.language.toLowerCase();
>>>>>>> Stashed changes
      link.href = `https://github.com/${event.name}`;
      link.textContent = event.name;
      link.rel = "noopener noreferrer";
      language.className = "repository-language";
      language.textContent = event.language;
      date.className = "repository-date";
      date.textContent = `Starred ${event.starred}`;

      item.append(link, language, date);
      return item;
    });

    list.replaceChildren(...items);
    repositoryCount = events.length;
    repositoriesLoaded = true;
    filterRepositories();
  })
  .catch((error) => {
    console.error("Unable to display starred repositories:", error);
    status.dataset.state = "error";
    status.textContent = "Could not load starred repositories. Please try again later.";
  });
