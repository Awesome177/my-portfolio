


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


const projects = [
  {
    title: "Xplora Bot - Autonomous bot to curb illegal mining",
    type: "01 / Competition project",
    description: "An autonomous robot designed to detect and report illegal mining activities in Ghana, developed as part of a team for the AIRTAD 2026.",
    tags: "Autonomous systems · Sensors · Microcontrollers",
    likes: 0
  },
  {
    title: "PRESEC STEM Team",
    type: "02 / TEAM ACHIEVEMENT",
    description: "Led a student STEM team that won the 2025 Sci-Tech Fair Exhibition and placed first in the University of Nottingham Inter-School Engineering Competition in Ghana.",
    tags: "STEM · Teamwork",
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


const skillsList = document.querySelector("#skills-list");
skills.forEach((skill) => {
  const item = document.createElement("li");
  item.textContent = skill;
  skillsList.appendChild(item);
});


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

// Contact form validation
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formStatus.textContent = "";


  if (!contactForm.reportValidity()) return;

  const submitButton = contactForm.querySelector(".submit-button");
  submitButton.disabled = true;
  submitButton.textContent = "Sending…";

  try {
   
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
   
    formStatus.textContent = "The form is ready, but message delivery works after Netlify deployment. Please email me directly for now.";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Send message <span aria-hidden="true">↗</span>';
  }
});

// copyright year
document.querySelector("#current-year").textContent = new Date().getFullYear();
