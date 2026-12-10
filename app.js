// ==========================================
// 1. MENU CONFIGURATION CONSTANTS
// ==========================================
const MENU_DATA = [
  {
    id: " item1",
    label: "Секція 1",
    subItems: [
      { id: "item1-1", label: "Урок 1-6", file: "content/item1-1.html" },
      { id: "item1-2", label: "Урок 13-16", file: "content/item1-2.html" },
    ],
  },
  {
    id: "item2",
    label: "Секція 2",
    subItems: [
      { id: "item2-1", label: "Урок 19", file: "content/item2-1.html" },
      { id: "item2-2", label: "Урок 20-22", file: "content/item2-2.html" },
      { id: "item2-3", label: "Урок 23-30", file: "content/item2-3.html" },
      { id: "item2-4", label: "Урок 31", file: "content/item2-4.html" },
      { id: "item2-5", label: "Урок 32", file: "content/item2-5.html" },
      { id: "item2-6", label: "Урок 33-36", file: "content/item2-6.html" },
      {
        id: "item2-7",
        label: "Урок 36 - Assignment",
        file: "content/item2-7.html",
      },
    ],
  },
  {
    id: "item3",
    label: "Секція 3",
    subItems: [
      { id: "item3-1", label: "Урок 42-26", file: "content/item3-1.html" },
      { id: "item3-2", label: "Урок 47-51", file: "content/item3-2.html" },
      { id: "item3-3", label: "Урок 52-55", file: "content/item3-3.html" },
      { id: "item3-4", label: "Урок 56-67", file: "content/item3-4.html" },
      { id: "item3-5", label: "Урок 58-65", file: "content/item3-5.html" },
    ],
  },
  {
    id: "item4",
    label: "Секція 4",
    subItems: [
      { id: "item4-1", label: "Урок 66-72", file: "content/item4-1.html" },
      { id: "item4-2", label: "Урок 73-78", file: "content/item4-2.html" },
    ],
  },
  {
    id: "item5",
    label: "Секція 5",
    subItems: [
      { id: "item5-1", label: "Урок 79-83", file: "content/item5-1.html" },
      { id: "item5-2", label: "Урок 84-85", file: "content/item5-2.html" },
      { id: "item5-3", label: "Урок 86-90", file: "content/item5-3.html" },
    ],
  },
  {
    id: "item6",
    label: "Секція 6",
    subItems: [],
  },
  {
    id: "item7",
    label: "Секція 7",
    subItems: [],
  },
  {
    id: "item8",
    label: "Секція 8",
    subItems: [],
  },
  {
    id: "item9",
    label: "Секція 9",
    subItems: [],
  },
  {
    id: "item10",
    label: "Секція 10",
    subItems: [],
  },
  {
    id: "item11",
    label: "Секція 11",
    subItems: [],
  },
  {
    id: "item12",
    label: "Секція 12",
    subItems: [],
  },
  {
    id: "item13",
    label: "Секція 13",
    subItems: [],
  },
  {
    id: "item14",
    label: "Секція 14",
    subItems: [],
  },
  {
    id: "item15",
    label: "Секція 15",
    subItems: [],
  },
  {
    id: "item16",
    label: "Секція 16",
    subItems: [],
  },
];

// ==========================================
// 2. DOM ELEMENTS & STATE
// ==========================================
const topMenuEl = document.getElementById("top-menu");
const sideMenuEl = document.getElementById("side-menu");
const contentAreaEl = document.getElementById("content-area");

let activeTopId = MENU_DATA[0].id;
let activeSideId = MENU_DATA[0].subItems[0].id;

// ==========================================
// 3. RENDER & FILE LOADING FUNCTIONS
// ==========================================
function renderTopMenu() {
  topMenuEl.innerHTML = "";

  MENU_DATA.forEach((topItem) => {
    const btn = document.createElement("button");
    btn.className = `menu-btn ${topItem.id === activeTopId ? "active" : ""}`;
    btn.textContent = topItem.label;

    btn.addEventListener("click", () => {
      activeTopId = topItem.id;
      // Automatically select the first side item when switching top tabs
      if (topItem.subItems.length > 0) {
        activeSideId = topItem.subItems[0].id;
        loadContent(topItem.subItems[0].file);
      } else {
        contentAreaEl.innerHTML = "<p>No sub-items configured.</p>";
      }
      renderTopMenu();
      renderSideMenu();
    });

    topMenuEl.appendChild(btn);
  });
}

function renderSideMenu() {
  sideMenuEl.innerHTML = "";

  const currentTopItem = MENU_DATA.find((item) => item.id === activeTopId);
  if (!currentTopItem) return;

  currentTopItem.subItems.forEach((subItem) => {
    const btn = document.createElement("button");
    btn.className = `menu-btn ${subItem.id === activeSideId ? "active" : ""}`;
    btn.textContent = subItem.label;

    btn.addEventListener("click", () => {
      activeSideId = subItem.id;
      renderSideMenu();
      loadContent(subItem.file);
    });

    sideMenuEl.appendChild(btn);
  });
}

function loadContent(filePath) {
  // iframe works for both http and file://. fetch() is blocked for local files.
  contentAreaEl.innerHTML = "";

  const frame = document.createElement("iframe");
  frame.className = "content-frame";
  frame.title = filePath;
  frame.src = filePath;

  frame.addEventListener("load", () => {
    try {
      const doc = frame.contentDocument;
      if (!doc) return;
      const height = Math.max(
        doc.body ? doc.body.scrollHeight : 0,
        doc.documentElement ? doc.documentElement.scrollHeight : 0,
      );
      if (height > 0) frame.style.height = `${height}px`;
    } catch (error) {
      // Separate file:// origins cannot be measured; the CSS height is used.
    }
  });

  contentAreaEl.appendChild(frame);
}

// ==========================================
// 4. INITIALIZE APP
// ==========================================
renderTopMenu();
renderSideMenu();
loadContent(MENU_DATA[0].subItems[0].file);
