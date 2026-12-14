const list = document.querySelector("#starred");
const status = document.querySelector("#status");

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
      link.href = `https://github.com/${event.name}`;
      link.textContent = event.name;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      item.append(link, document.createTextNode(` — starred ${event.starred}`));
      return item;
    });

    list.replaceChildren(...items);
    status.textContent = events.length
      ? `${events.length} starred repositories`
      : "No starred repositories yet.";
  })
  .catch((error) => {
    console.error("Unable to display starred repositories:", error);
    status.dataset.state = "error";
    status.textContent = "Could not load starred repositories. Please try again later.";
  });
