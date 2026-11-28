// Theme controls
const themeToggleBtn = document.getElementById("theme-toggle");

// Project controls
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const emptyProjectsMessage = document.getElementById("empty-projects");

// Contact form controls
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

// GitHub repository controls
const githubLoading = document.getElementById("github-loading");
const githubError = document.getElementById("github-error");
const githubEmpty = document.getElementById("github-empty");
const githubRepositories = document.getElementById("github-repositories");
const githubSort = document.getElementById("github-sort");
const githubSearch = document.getElementById("github-search");

let repositories = [];

// Load the saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
  document.body.setAttribute("data-theme", "dark");
  themeToggleBtn.textContent = "☀️";
} else {
  themeToggleBtn.textContent = "🌙";
}

// Toggle between dark and light themes
themeToggleBtn.addEventListener("click", () => {
  const isDark =
    document.body.getAttribute("data-theme") === "dark";

  if (isDark) {
    document.body.removeAttribute("data-theme");
    themeToggleBtn.textContent = "🌙";
    localStorage.setItem("portfolio-theme", "light");
  } else {
    document.body.setAttribute("data-theme", "dark");
    themeToggleBtn.textContent = "☀️";
    localStorage.setItem("portfolio-theme", "dark");
  }
});

// Filter portfolio projects
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;
    let visibleProjects = 0;

    filterButtons.forEach((filterButton) => {
      filterButton.classList.remove("active");
    });

    button.classList.add("active");

    projectCards.forEach((card) => {
      const category = card.dataset.category;

      const shouldShow =
        selectedFilter === "all" ||
        category === selectedFilter;

      card.style.display = shouldShow ? "flex" : "none";

      if (shouldShow) {
        visibleProjects++;
      }
    });

    emptyProjectsMessage.hidden = visibleProjects > 0;
  });
});

// Submit and validate the contact form
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nameInput = document.getElementById("name").value.trim();
  const emailInput = document.getElementById("email").value.trim();
  const messageInput = document.getElementById("message").value.trim();

  if (!nameInput || !emailInput || !messageInput) {
    formStatus.textContent =
      "Please complete all fields before sending your message.";

    formStatus.className = "form-status error";
    return;
  }

  formStatus.textContent =
    `Thank you, ${nameInput}! Your message has been received.`;

  formStatus.className = "form-status success";

  contactForm.reset();
});

// Load repositories from GitHub
async function loadRepositories() {
  githubLoading.hidden = false;
  githubError.hidden = true;
  githubEmpty.hidden = true;

  try {
    const response = await fetch(
      "https://api.github.com/users/Rimas449/repos?per_page=100"
    );

    if (!response.ok) {
      throw new Error("GitHub request failed");
    }

    repositories = await response.json();

    githubLoading.hidden = true;
    renderRepositories();
  } catch (error) {
    githubLoading.hidden = true;
    githubError.hidden = false;
    githubRepositories.innerHTML = "";
  }
}

// Sort repositories
function sortRepositories(repositoryList) {
  const selectedSort = githubSort.value;

  return [...repositoryList].sort((repoA, repoB) => {
    if (selectedSort === "name") {
      return repoA.name.localeCompare(repoB.name);
    }

    if (selectedSort === "stars") {
      return repoB.stargazers_count - repoA.stargazers_count;
    }

    return new Date(repoB.updated_at) -
      new Date(repoA.updated_at);
  });
}

// Search repositories by name or description
function searchRepositories(repositoryList) {
  const searchText = githubSearch.value
    .trim()
    .toLowerCase();

  if (!searchText) {
    return repositoryList;
  }

  return repositoryList.filter((repository) => {
    const name = repository.name.toLowerCase();
    const description =
      (repository.description || "").toLowerCase();

    return (
      name.includes(searchText) ||
      description.includes(searchText)
    );
  });
}

// Display repository cards
function renderRepositories() {
  githubRepositories.innerHTML = "";

  const searchedRepositories =
    searchRepositories(repositories);

  const sortedRepositories =
    sortRepositories(searchedRepositories);

  if (sortedRepositories.length === 0) {
    githubEmpty.hidden = false;
    return;
  }

  githubEmpty.hidden = true;

  sortedRepositories.forEach((repository) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const cardBody = document.createElement("div");
    cardBody.className = "card-body";

    const title = document.createElement("h3");
    title.textContent = repository.name;

    const description = document.createElement("p");
    description.textContent =
      repository.description || "No description available.";

    const statistics = document.createElement("p");
    statistics.textContent =
      `Stars: ${repository.stargazers_count} | ` +
      `Forks: ${repository.forks_count}`;

    const link = document.createElement("a");
    link.href = repository.html_url;
    link.textContent = "View repository";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    cardBody.appendChild(title);
    cardBody.appendChild(description);
    cardBody.appendChild(statistics);
    cardBody.appendChild(link);

    card.appendChild(cardBody);
    githubRepositories.appendChild(card);
  });
}

// Update repositories when sorting changes
githubSort.addEventListener("change", renderRepositories);

// Update repositories while searching
githubSearch.addEventListener("input", renderRepositories);

// Start loading the repositories
loadRepositories();
