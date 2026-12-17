// ==========================================================
// EDIT YOUR CONTENT HERE
// Skills are displayed automatically from this JavaScript array.
const skills = [
  "HTML & CSS",
  "JavaScript",
  "Python",
  "Electronics",
  "Robotics",
  "Hardware systems",
  "3D modelling",
  "Problem-solving",
  "Technical team leadership"
];

// Add, remove or edit projects here. Like counts are saved in this browser.
const projects = [
  {
    title: "AREX — Autonomous Logistics",
    type: "01 / STARTUP CONCEPT",
    description: "An early-stage idea exploring how autonomous aerial systems could improve the movement of goods, starting with practical logistics challenges in Ghana.",
    tags: "Autonomous systems · Entrepreneurship",
    likes: 0
  },
  {
    title: "PRESEC STEM Team",
    type: "02 / TEAM ACHIEVEMENT",
    description: "Contributed to a student STEM team that won the 2025 Sci-Tech Fair Exhibition and placed first in the University of Nottingham Inter-School Engineering Competition in Ghana.",
    tags: "Robotics · Teamwork",
    likes: 0
  },
  {
    title: "Robotics & Programming Club",
    type: "03 / LEADERSHIP",
    description: "Served as General Secretary and helped peers explore robotics, Arduino, LEGO kits and Python through collaborative learning.",
    tags: "Mentoring · Electronics",
    likes: 0
  },
  {
    title: "Autonomous Robot Experiments",
    type: "04 / PERSONAL LEARNING",
    description: "Exploring the fundamentals of autonomous systems, from sensors and microcontrollers to control software and low-cost prototypes.",
    tags: "Hardware · Learning in progress",
    likes: 0
  }
];

// Render skill list from the array above.
const skillsList = document.querySelector("#skills-list");
skills.forEach((skill) => {
  const item = document.createElement("li");
  item.textContent = skill;
  skillsList.appendChild(item);
});

// Render project cards and attach a Like counter to each one.
const projectsList = document.querySelector("#projects-list");
projects.forEach((project, index) => {
  const card = document.createElement("article");
  card.className = "project-card";

  const meta = document.createElement("span");
  meta.className = "project-meta";
  meta.textContent = project.type;

  const title = document.createElement("h3");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.textContent = project.description;

  const footer = document.createElement("div");
  footer.className = "project-footer";

  const tags = document.createElement("span");
  tags.className = "project-tags";
  tags.textContent = project.tags;

  const likeButton = document.createElement("button");
  likeButton.className = "like-button";
  likeButton.type = "button";
  likeButton.setAttribute("aria-pressed", "false");

  // Keep each project's count in localStorage so it survives a refresh.
  const storageKey = `jojo-portfolio-likes-${index}`;
  let count = Number(localStorage.getItem(storageKey)) || project.likes;

  const updateLikeButton = () => {
    likeButton.textContent = `♡ Like ${count}`;
  };
  updateLikeButton();

  likeButton.addEventListener("click", () => {
    count += 1;
    localStorage.setItem(storageKey, String(count));
    likeButton.setAttribute("aria-pressed", "true");
    updateLikeButton();
  });

  footer.append(tags, likeButton);
  card.append(meta, title, description, footer);
  projectsList.appendChild(card);
});

// Theme toggle: remember the visitor's choice in this browser.
const themeToggle = document.querySelector("#theme-toggle");
const themeLabel = document.querySelector(".theme-label");
const savedTheme = localStorage.getItem("jojo-portfolio-theme");

if (savedTheme === "dark") {
  document.documentElement.dataset.theme = "dark";
  themeLabel.textContent = "Light mode";
  themeToggle.setAttribute("aria-label", "Switch to light theme");
}

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  if (isDark) {
    delete document.documentElement.dataset.theme;
    localStorage.setItem("jojo-portfolio-theme", "light");
    themeLabel.textContent = "Dark mode";
    themeToggle.setAttribute("aria-label", "Switch to dark theme");
  } else {
    document.documentElement.dataset.theme = "dark";
    localStorage.setItem("jojo-portfolio-theme", "dark");
    themeLabel.textContent = "Light mode";
    themeToggle.setAttribute("aria-label", "Switch to light theme");
  }
});

// Contact form validation and Netlify Forms submission.
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formStatus.textContent = "";

  // Use the browser's built-in checks for required fields, email and minimum lengths.
  if (!contactForm.reportValidity()) return;

  const submitButton = contactForm.querySelector(".submit-button");
  submitButton.disabled = true;
  submitButton.textContent = "Sending…";

  try {
    // Netlify detects the form from its HTML attributes and accepts this URL-encoded POST.
    const formData = new FormData(contactForm);
    const body = new URLSearchParams(formData).toString();

    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body
    });

    if (!response.ok) throw new Error("The form could not be submitted.");
    contactForm.reset();
    formStatus.textContent = "Thanks for reaching out. Your message has been sent.";
  } catch (error) {
    // On a local preview this may fail because Netlify's form endpoint is not active.
    formStatus.textContent = "The form is ready, but message delivery works after Netlify deployment. Please email me directly for now.";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Send message <span aria-hidden="true">↗</span>';
  }
});

// Keep the copyright year current.
document.querySelector("#current-year").textContent = new Date().getFullYear();
