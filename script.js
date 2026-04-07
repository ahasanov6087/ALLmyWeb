
const PROJECTS_DATA = [
  {
    id: "tibb_test",
    title: "Tibb Test",
    url: "https://ahasanov6087.github.io/tibb_test/",
    icon: "",
    defaultDesc: "It is related to business. Many nurse wanted from me to create website so that they can prepare exam easily. to login use \"test@example.com\" mail and \"test1234\" password"
  },
  {
    id: "march_game",
    title: "8 March Game",
    url: "https://ahasanov6087.github.io/8-March-Game/",
    icon: "",
    defaultDesc: "I created this website to celebrate all woman's day with one funny game"
  },
  {
    id: "defenship_game",
    title: "DefenShip Game",
    url: "https://ahasanov6087.github.io/DefenShip_Game/",
    icon: "",
    defaultDesc: "It is one of our HZT project, and i created game like website so that kids can learn how to defend themselves in social media"
  },
  {
    id: "ada_reg",
    title: "ADA Registration Simulator",
    url: "https://ahasanov6087.github.io/ADARegistrationSim/",
    icon: "",
    defaultDesc: "Most new students were strugling with ADA Registration period. So, I created one ebsite here students can practice from there"
  },
  {
    id: "music_final",
    title: "Music Final Exam Preperation",
    url: "https://ahasanov6087.github.io/MusicFinal/",
    icon: "",
    defaultDesc: "My first project where students who took Music class can practice easily with this website"
  }
];


const STORAGE_KEY = "project_descriptions_hub";


function loadDescriptions() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
  
      const merged = {};
      PROJECTS_DATA.forEach(proj => {
        merged[proj.id] = (parsed[proj.id] !== undefined && parsed[proj.id].trim() !== "") 
          ? parsed[proj.id] 
          : proj.defaultDesc;
      });
      return merged;
    } catch(e) {
      console.warn("failed parse", e);
    }
  }

  const defaultMap = {};
  PROJECTS_DATA.forEach(proj => { defaultMap[proj.id] = proj.defaultDesc; });
  return defaultMap;
}


function saveDescription(projectId, newDescription) {
  const currentMap = loadDescriptions();
  currentMap[projectId] = newDescription;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(currentMap));
}

function escapeHtml(str) {
  return str.replace(/[&<>]/g, function(m) {
    if (m === '&') return '&amp;';
    if (m === '<') return '&lt;';
    if (m === '>') return '&gt;';
    return m;
  }).replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, function(c) {
    return c;
  });
}

function renderGrid() {
  const gridContainer = document.getElementById("projectsGrid");
  if (!gridContainer) return;
  const descriptionMap = loadDescriptions();

  gridContainer.innerHTML = "";

  PROJECTS_DATA.forEach(project => {
    const currentDesc = descriptionMap[project.id] || project.defaultDesc;
    const card = document.createElement("div");
    card.className = "project-card";

    const headerDiv = document.createElement("div");
    headerDiv.className = "card-header";
    headerDiv.innerHTML = `
      <span class="project-name">${escapeHtml(project.title)}</span>
      <span class="project-icon">${project.icon}</span>
    `;
    

    const descSection = document.createElement("div");
    descSection.className = "description-section";
    
    const labelSpan = document.createElement("div");
    labelSpan.className = "description-label";
    labelSpan.innerHTML = `<span>DESCRIPTION</span>`;
    
    const viewPara = document.createElement("div");
    viewPara.className = "description-text";
    viewPara.innerText = currentDesc;
    
    const textarea = document.createElement("textarea");
    textarea.className = "description-textarea";
    textarea.rows = 3;
    textarea.value = currentDesc;
    textarea.style.display = "none";
    
    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.innerHTML = "Edit description";
    
    let isEditMode = false;
    
    function enterEditMode() {
      isEditMode = true;
      viewPara.style.display = "none";
      textarea.style.display = "block";
      textarea.value = viewPara.innerText; 
      editBtn.innerHTML = "Save description";
      textarea.focus();
    }
    
    function exitEditMode(save = true) {
      isEditMode = false;
      if (save) {
        const newValue = textarea.value.trim();
        if (newValue !== "") {
          viewPara.innerText = newValue;
          saveDescription(project.id, newValue);
        } else {
          if (viewPara.innerText.trim() === "") {
            const fallback = project.defaultDesc;
            viewPara.innerText = fallback;
            saveDescription(project.id, fallback);
            textarea.value = fallback;
          } else {
            // keep original
            textarea.value = viewPara.innerText;
          }
        }
      } else {
        textarea.value = viewPara.innerText;
      }
      viewPara.style.display = "block";
      textarea.style.display = "none";
    }
    
    editBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!isEditMode) {
        enterEditMode();
      } else {
        exitEditMode(true);
      }
    });
    
    textarea.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isEditMode) {
        exitEditMode(false);
        e.preventDefault();
      }
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        exitEditMode(true);
        e.preventDefault();
      }
    });
    
    descSection.appendChild(labelSpan);
    descSection.appendChild(viewPara);
    descSection.appendChild(textarea);
    descSection.appendChild(editBtn);
    
    const btnGroup = document.createElement("div");
    btnGroup.className = "button-group";
    const visitButton = document.createElement("button");
    visitButton.className = "visit-btn";
    visitButton.innerHTML = `Launch ${escapeHtml(project.title)} <span style="font-size:1.1rem;">→</span>`;
    visitButton.addEventListener("click", (e) => {
      e.preventDefault();
      window.open(project.url, "_blank", "noopener noreferrer");
    });
    btnGroup.appendChild(visitButton);
    
    card.appendChild(headerDiv);
    card.appendChild(descSection);
    card.appendChild(btnGroup);
    
    gridContainer.appendChild(card);
  });
}

window.addEventListener("storage", (e) => {
  if (e.key === STORAGE_KEY) {
    renderGrid();
  }
});

document.addEventListener("DOMContentLoaded", () => {
  renderGrid();
});