const list = document.querySelector("#starred");
const status = document.querySelector("#status");
const searchInput = document.querySelector("#repository-search");

let repositoryCount = 0;
let repositoriesLoaded = false;

function filterRepositories() {
  if (!repositoriesLoaded) {
    return;
  }

  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  for (const item of list.children) {
    const matches = item.dataset.name.includes(query);
    item.hidden = !matches;
    if (matches) {
      visibleCount += 1;
    }
  }

  if (!query) {
    status.textContent = repositoryCount
      ? `${repositoryCount} starred repositories`
      : "No starred repositories yet.";
  } else if (visibleCount) {
    status.textContent = `Showing ${visibleCount} of ${repositoryCount} starred repositories.`;
  } else {
    status.textContent = `No repositories match "${searchInput.value}".`;
  }
}

searchInput.addEventListener("input", filterRepositories);

function isRepositoryEvent(event) {
  return (
    event !== null &&
    typeof event === "object" &&
    typeof event.name === "string" &&
    /^[\w.-]+\/[\w.-]+$/.test(event.name) &&
    typeof event.starred === "string"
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
      throw new Error("events.json must contain a list of repository names and dates");
    }

    const items = events.map((event) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      item.dataset.name = event.name.toLowerCase();
      link.href = `https://github.com/${event.name}`;
      link.textContent = event.name;
      link.rel = "noopener noreferrer";

      item.append(link, document.createTextNode(` — starred ${event.starred}`));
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
