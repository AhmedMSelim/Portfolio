// ^ Write your JavaScript code here
let allLinks = document.querySelectorAll("nav a");
let allSections = document.querySelectorAll("section");

window.addEventListener("scroll", scrollSpy);
function scrollSpy() {
  let currentId = "";
  for (let index = 0; index < allSections.length; index++) {
    if (scrollY >= allSections[index].offsetTop) {
      currentId = allSections[index].getAttribute("id");
    }
    for (let x = 0; x < allLinks.length; x++) {
      if (allLinks[x].getAttribute("href") == `#${currentId}`) {
        allLinks[x].classList.add("active");
      } else {
        allLinks[x].classList.remove("active");
      }
    }
  }
}
scrollSpy();

let modeBtn = document.getElementById("theme-toggle-button");
let modeBtn2 = document.getElementById("theme-toggle-button2");

if (localStorage.getItem("mode")) {
  if (localStorage.getItem("mode") == "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
} else {
  localStorage.setItem("mode", "dark");
}

modeBtn.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
  if (localStorage.getItem("mode") == "dark") {
    localStorage.setItem("mode", "light");
  } else {
    localStorage.setItem("mode", "dark");
  }
});

document
  .getElementById("settings-toggle")
  .addEventListener("click", function () {
    document
      .getElementById("settings-sidebar")
      .classList.toggle("translate-x-full");
    this.classList.toggle("show");
  });
document
  .getElementById("close-settings")
  .addEventListener("click", function () {
    document
      .getElementById("settings-sidebar")
      .classList.toggle("translate-x-full");
    document.getElementById("settings-toggle").classList.remove("show");
  });

let fontsBtn = document.querySelectorAll(".my-fonts button");

if (localStorage.getItem("font")) {
  let currentFont = localStorage.getItem("font");
  fontsBtn.forEach((ele) => {
    document.body.classList.remove(`font-${ele.getAttribute("data-font")}`);

    if (ele.getAttribute("data-font") == currentFont) {
      document.body.classList.add(`font-${ele.getAttribute("data-font")}`);
    }
  });

  fontsBtn.forEach((btn) => {
    if (btn.getAttribute("data-font") == currentFont) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

fontsBtn.forEach((e) => {
  e.addEventListener("click", () => {
    document.body.classList.remove("font-alexandria");
    document.body.classList.remove("font-cairo");
    document.body.classList.remove("font-tajawal");
    for (let index = 0; index < fontsBtn.length; index++) {
      fontsBtn[index].classList.remove("active");
    }
    e.classList.add("active");
    document.body.classList.add(`font-${e.getAttribute("data-font")}`);
    localStorage.setItem("font", e.getAttribute("data-font"));
  });
});

let colorsGrid = document.getElementById("theme-colors-grid");

let themes = [
  {
    name: "Purple Blue",
    primary: "#6366f1",
    secondary: "#8b5cf6",
    accent: "#a855f7",
  },
  {
    name: "Pink Orange",
    primary: "#ec4899",
    secondary: "#f97316",
    accent: "#fb923c",
  },
  {
    name: "Green Emerald",
    primary: "#10b981",
    secondary: "#059669",
    accent: "#34d399",
  },
  {
    name: "Blue Cyan",
    primary: "#3b82f6",
    secondary: "#06b6d4",
    accent: "#22d3ee",
  },
  {
    name: "Red Rose",
    primary: "#ef4444",
    secondary: "#f43f5e",
    accent: "#fb7185",
  },
  {
    name: "Amber Orange",
    primary: "#f59e0b",
    secondary: "#ea580c",
    accent: "#fbbf24",
  },
];

themes.forEach((color) => {
  let btn = document.createElement("button");
  btn.className = "w-10 h-10 rounded-full border-2 border-white";
  btn.style.backgroundColor = color.primary;
  colorsGrid.appendChild(btn);

  btn.addEventListener("click", () => {
    setColors(color);
    localStorage.setItem("theme", JSON.stringify(color));
  });
});

if (localStorage.getItem("theme")) {
  let currentColor = JSON.parse(localStorage.getItem("theme"));
  setColors(currentColor);
}

function setColors(colors) {
  document.documentElement.style.setProperty("--color-primary", colors.primary);
  document.documentElement.style.setProperty(
    "--color-secondary",
    colors.secondary,
  );
  document.documentElement.style.setProperty("--color-accent", colors.accent);
}

let allTabs = document.querySelectorAll("#portfolio-filters button");
let allCard = document.querySelectorAll(".portfolio-item");
//transition: opacity 0.3s, transform 0.3s; opacity: 1; transform: scale(1); display: block;

for (let index = 0; index < allTabs.length; index++) {
  allTabs[index].addEventListener("click", () => {
    let filter = allTabs[index].getAttribute("data-filter");
    for (let remove = 0; remove < allTabs.length; remove++) {
      allTabs[remove].classList.remove(
        "active",
        "bg-linear-to-r",
        "form-primary",
        "to-secondary",
        "text-white",
      );
    }
    allTabs[index].classList.add(
      "active",
      "bg-linear-to-r",
      "form-primary",
      "to-secondary",
      "text-white",
    );

    for (let card = 0; card < allCard.length; card++) {
      allCard[card].style.transition = "opacity 0.3s, transform 0.3s";
      allCard[card].style.transform = "scale(.4)";
      allCard[card].style.opacity = "0";
      setTimeout(() => {
        allCard[card].style.display = "none";
      }, 400);

      let category = allCard[card].getAttribute("data-category");
      if (filter == category || filter == "all") {
        setTimeout(() => {
          allCard[card].style.display = "block";
          setTimeout(() => {
            allCard[card].style.transition = "opacity 0.3s, transform 0.3s";
            allCard[card].style.transform = "scale(1)";
            allCard[card].style.opacity = "1";
          }, 100);
        }, 400);
      }
    }
  });
}

const cardWidth = document.querySelector(".testimonial-card").offsetWidth;
let index = 0;
document.getElementById("next-testimonial").addEventListener("click", () => {
  index++;
  if (index == 4) {
    index = 0;
  }
  document.getElementById("testimonials-carousel").style.transform =
    `translateX(${cardWidth * index}px)`;
});

document.getElementById("prev-testimonial").addEventListener("click", () => {
  index--;
  if (index < 0) {
    index = 3;
  }
  document.getElementById("testimonials-carousel").style.transform =
    `translateX(${cardWidth * index}px)`;
});

modeBtn2.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
  if (localStorage.getItem("mode") == "dark") {
    localStorage.setItem("mode", "light");
  } else {
    localStorage.setItem("mode", "dark");
  }
});
