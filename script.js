// script.js — render steps, lectures, persist to localStorage using Bootstrap
const STORAGE_KEY = "ricr_lms_data_v1";

const defaultData = [
  {
    id: "step-1",
    title: "Step 1 : Intro",
    lectures: [
      {
        id: "s1-l1",
        title: " 1 | Introduction to Java",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "14/11/2025",
        remarks: "This is Teachers Remarks",
        difficulty: "Easy",
      },
      {
        id: "s1-l2",
        title: " 2 | Data Types",
        doc: "#",
        youtube: "dQw4w9WgXcQ",
        completedBy: "",
        remarks: "This is Teachers Remarks",
        difficulty: "Medium",
      },
      {
        id: "s1-l3",
        title: " 3 | Variables",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "",
        remarks: "This is Teachers Remarks",
        difficulty: "Easy",
      },
      {
        id: "s1-l4",
        title: " 4 | Operators",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "",
        remarks: "This is Teachers Remarks",
        difficulty: "Hard",
      },
    ],
  },
  {
    id: "step-2",
    title: "Step 2 : Conditional Statements",
    lectures: [
      {
        id: "s2-l1",
        title: " 1 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "09/11/2025",
        remarks: "This is Teachers Remarks",
        difficulty: "Easy",
      },
      {
        id: "s2-l2",
        title: " 2 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "10/11/2025",
        remarks: "This is Teachers Remarks",
        difficulty: "Medium",
      },
      {
        id: "s2-l3",
        title: " 3 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "11/11/2025",
        remarks: "This is Teachers Remarks",
        difficulty: "Hard",
      },
      {
        id: "s2-l4",
        title: " 4 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "12/11/2025",
        remarks: "This is Teachers Remarks",
        difficulty: "Medium",
      },
      {
        id: "s2-l5",
        title: " 5 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "",
        remarks: "This is Teachers Remarks",
        difficulty: "Hard",
      },
      {
        id: "s2-l6",
        title: " 6 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "",
        remarks: "This is Teachers Remarks",
        difficulty: "Easy",
      },
    ],
  },
  {
    id: "step-3",
    title: "Step 3 : Iteration Statement",
    lectures: [
      {
        id: "s3-l1",
        title: " 1 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "",
        remarks: "This is Teachers Remarks",
        difficulty: "Hard",
      },
      {
        id: "s3-l2",
        title: " 2 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "",
        remarks: "This is Teachers Remarks",
        difficulty: "Medium",
      },
      {
        id: "s3-l3",
        title: " 3 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "05/11/2025",
        remarks: "This is Teachers Remarks",
        difficulty: "Hard",
      },
      {
        id: "s3-l4",
        title: " 4 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "",
        remarks: "This is Teachers Remarks",
        difficulty: "Medium",
      },
      {
        id: "s3-l5",
        title: " 5 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "",
        remarks: "This is Teachers Remarks",
        difficulty: "Easy",
      },
      {
        id: "s3-l6",
        title: " 6 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "",
        remarks: "This is Teachers Remarks",
        difficulty: "Medium",
      },
      {
        id: "s3-l7",
        title: " 7 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "",
        remarks: "This is Teachers Remarks",
        difficulty: "Easy",
      },
      {
        id: "s3-l8",
        title: " 8 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "",
        remarks: "This is Teachers Remarks",
        difficulty: "Medium",
      },
      {
        id: "s3-l9",
        title: " 9 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "",
        remarks: "This is Teachers Remarks",
        difficulty: "Easy",
      },
    ],
  },
  {
    id: "step-4",
    title: "Step 4 : Arrays",
    lectures: [
      {
        id: "s4-l1",
        title: " 1 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "",
        remarks: "This is Teachers Remarks",
        difficulty: "Easy",
      },
      {
        id: "s4-l2",
        title: " 2 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "12/11/2025",
        remarks: "This is Teachers Remarks",
        difficulty: "Medium",
      },
      {
        id: "s4-l3",
        title: " 3 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "",
        remarks: "This is Teachers Remarks",
        difficulty: "Medium",
      },
    ],
  },
  {
    id: "step-5",
    title: "Step 5 : Strings",
    lectures: [
      {
        id: "s5-l1",
        title: " 1 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "",
        remarks: "This is Teachers Remarks",
        difficulty: "Easy",
      },
      {
        id: "s5-l2",
        title: " 2 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "",
        remarks: "This is Teachers Remarks",
        difficulty: "Medium",
      },
      {
        id: "s5-l3",
        title: " 3 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "",
        remarks: "This is Teachers Remarks",
        difficulty: "Hard",
      },
      {
        id: "s5-l4",
        title: " 4 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "",
        remarks: "This is Teachers Remarks",
        difficulty: "Medium",
      },
      {
        id: "s5-l5",
        title: " 5 | Sample Lecture",
        doc: "#",
        youtube: "i2a3f2b",
        completedBy: "",
        remarks: "This is Teachers Remarks",
        difficulty: "Medium",
      },
    ],
  },
];

let data = [];

function loadData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      const stored = JSON.parse(raw);
      // merge any newly added default steps/lectures into stored data
      data = mergeDefaults(stored, defaultData);
      // persist merged result so localStorage stays in sync with defaults
      saveData();
      return;
    } catch (e) {
      console.warn("Bad stored data, resetting");
    }
  }
  // deep-copy defaults to avoid accidental mutation
  data = JSON.parse(JSON.stringify(defaultData));
  saveData();
}

// Merge default steps/lectures into stored data without overwriting user progress.
function mergeDefaults(stored, defaults) {
  if (!Array.isArray(stored)) return JSON.parse(JSON.stringify(defaults));
  const byStep = new Map();
  stored.forEach((s) => {
    byStep.set(s.id, s);
  });

  // For each default step, if missing add it; if present, add missing lectures.
  defaults.forEach((defStep) => {
    const s = byStep.get(defStep.id);
    if (!s) {
      // add a clone of the default step
      stored.push(JSON.parse(JSON.stringify(defStep)));
    } else {
      if (!Array.isArray(s.lectures)) s.lectures = [];
      const lecById = new Map(s.lectures.map((l) => [l.id, l]));
      defStep.lectures.forEach((defL) => {
        const existing = lecById.get(defL.id);
        if (!existing) {
          s.lectures.push(JSON.parse(JSON.stringify(defL)));
        } else {
          // copy over non-empty default fields when stored value is empty
          Object.keys(defL).forEach((k) => {
            if (k === "id") return;
            if (
              (existing[k] === undefined ||
                existing[k] === null ||
                existing[k] === "") &&
              defL[k]
            ) {
              existing[k] = defL[k];
            }
          });
        }
      });
    }
  });

  return stored;
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function createIcon(svg, title) {
  const btn = document.createElement("button");
  btn.className = "btn btn-light icon-btn";
  btn.innerHTML = svg;
  btn.title = title;
  btn.type = "button";
  return btn;
}

function getDifficultyBadgeClass(difficulty) {
  switch ((difficulty || "").toLowerCase()) {
    case "easy":
      return "bg-success-subtle text-success";
    case "medium":
      return "bg-warning-subtle text-warning";
    case "hard":
      return "bg-danger-subtle text-danger";
    default:
      return "bg-secondary";
  }
}

function renderAccordion() {
  const container = document.getElementById("accordionExample");
  container.innerHTML = "";
  data.forEach((step, idx) => {
    const item = document.createElement("div");
    item.className = "accordion-item";

    const header = document.createElement("h2");
    header.className = "accordion-header";
    header.id = `heading-${step.id}`;
    const button = document.createElement("button");
    button.className = "accordion-button" + (idx === 0 ? "" : " collapsed");
    button.type = "button";
    button.setAttribute("data-bs-toggle", "collapse");
    button.setAttribute("data-bs-target", `#collapse-${step.id}`);
    button.setAttribute("aria-expanded", idx === 0 ? "true" : "false");
    button.setAttribute("aria-controls", `collapse-${step.id}`);

    // compute progress for this step (percentage of lectures completed)
    const total = (step.lectures && step.lectures.length) || 0;
    const completed = total
      ? step.lectures.reduce((acc, l) => acc + (l.completedBy ? 1 : 0), 0)
      : 0;
    const percent = total ? Math.round((completed / total) * 100) : 0;

    // create header with small progress bar to the right
    button.innerHTML = `
      <div class="d-flex w-100 align-items-center">
        <span class="flex-grow-1">${step.title}</span>
        <div class="mx-3 d-flex align-items-center" style="min-width:140px">
          <div class="progress flex-grow-1" style="height:8px">
            <div class="progress-bar" role="progressbar" style="width:${percent}%" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100"></div>
          </div>
          <small class="text-muted ms-2">${percent}%</small>
        </div>
      </div>`;
    header.appendChild(button);

    const collapse = document.createElement("div");
    collapse.id = `collapse-${step.id}`;
    collapse.className =
      " accordion-collapse collapse" + (idx === 0 ? " show" : "");
    collapse.setAttribute("aria-labelledby", `heading-${step.id}`);
    collapse.setAttribute("data-bs-parent", "#accordionExample");
    const body = document.createElement("div");
    body.className = "accordion-body";

    if (step.lectures && step.lectures.length) {
      // header row for lecture bar (column labels)
      const headerRow = document.createElement("div");
      headerRow.className =
        "row align-items-center lecture-row lecture-header border-bottom bg-light";
      const headerColTitle = document.createElement("div");
      headerColTitle.className = "col";
      headerColTitle.innerHTML = "<strong>Lecture</strong>";
      const headerColNotes = document.createElement("div");
      headerColNotes.className = "col-auto text-center lessonHeader";
      headerColNotes.innerHTML = "<strong>Notes</strong>";
      const headerColResource = document.createElement("div");
      headerColResource.className = "col-auto text-center lessonHeader";
      headerColResource.innerHTML = "<strong>Resource</strong>";
      const headerColVideo = document.createElement("div");
      headerColVideo.className = "col-auto text-center lessonHeader";
      headerColVideo.innerHTML = "<strong>Video</strong>";
      const headerColQuiz = document.createElement("div");
      headerColQuiz.className = "col-auto text-center lessonHeader";
      headerColQuiz.innerHTML = "<strong>Quiz/ <br/> Problem</strong>";
      const headerColRating = document.createElement("div");
      headerColRating.className = "col-auto text-center lessonHeader";
      headerColRating.innerHTML = "<strong>Rating</strong>";
      const headerColStatus = document.createElement("div");
      headerColStatus.className = "col-auto text-center lessonHeader";
      headerColStatus.innerHTML = "<strong>Info</strong>";
      headerRow.appendChild(headerColTitle);
      headerRow.appendChild(headerColNotes);
      headerRow.appendChild(headerColResource);
      headerRow.appendChild(headerColVideo);
      headerRow.appendChild(headerColQuiz);
      headerRow.appendChild(headerColStatus);
      headerRow.appendChild(headerColRating);
      body.appendChild(headerRow);

      step.lectures.forEach((lec) => {
        const row = document.createElement("div");
        row.className = "row align-items-center lecture-row border-bottom";
        const colTitle = document.createElement("div");
        colTitle.className = "col d-flex align-items-center";
        // locked state: lecture is unlocked only if it has a completedBy date
        const isUnlocked = Boolean(lec.completedBy);
        // lock icon
        const lockSvgLocked = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-lock" viewBox="0 0 16 16">
                                    <path fill-rule="evenodd" d="M8 0a4 4 0 0 1 4 4v2.05a2.5 2.5 0 0 1 2 2.45v5a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 2 13.5v-5a2.5 2.5 0 0 1 2-2.45V4a4 4 0 0 1 4-4M4.5 7A1.5 1.5 0 0 0 3 8.5v5A1.5 1.5 0 0 0 4.5 15h7a1.5 1.5 0 0 0 1.5-1.5v-5A1.5 1.5 0 0 0 11.5 7zM8 1a3 3 0 0 0-3 3v2h6V4a3 3 0 0 0-3-3"/>
                                </svg>`;
        const lockSvgOpen = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-unlock2" viewBox="0 0 16 16">
                                <path fill-rule="evenodd" d="M8 0c1.07 0 2.041.42 2.759 1.104l.14.14.062.08a.5.5 0 0 1-.71.675l-.076-.066-.216-.205A3 3 0 0 0 5 4v2h6.5A2.5 2.5 0 0 1 14 8.5v5a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 2 13.5v-5a2.5 2.5 0 0 1 2-2.45V4a4 4 0 0 1 4-4M4.5 7A1.5 1.5 0 0 0 3 8.5v5A1.5 1.5 0 0 0 4.5 15h7a1.5 1.5 0 0 0 1.5-1.5v-5A1.5 1.5 0 0 0 11.5 7z"/>
                            </svg>`;
        const lockSpan = document.createElement("span");
        lockSpan.className = "me-2";
        lockSpan.innerHTML = isUnlocked ? lockSvgOpen : lockSvgLocked;
        const t = document.createElement("div");
        t.className = "-title d-flex align-items-center";
        const titleText = document.createElement("span");
        titleText.textContent = lec.title;
        t.appendChild(titleText);
        // difficulty badge next to lesson name
        const diff = document.createElement("span");
        diff.className = `badge ${getDifficultyBadgeClass(
          lec.difficulty
        )} ms-2 small`;
        diff.textContent = lec.difficulty || "N/A";
        t.appendChild(diff);
        colTitle.appendChild(lockSpan);
        colTitle.appendChild(t);
        const colIcons = document.createElement("div");
        colIcons.className = "col-auto d-none"; // kept for backward compatibility but hidden
        // create individual icon columns to match headers
        const colNotes = document.createElement("div");
        colNotes.className = "col-auto text-center";
        const colResource = document.createElement("div");
        colResource.className = "col-auto text-center";
        const colVideoCol = document.createElement("div");
        colVideoCol.className = "col-auto text-center";
        const colQuizCol = document.createElement("div");
        colQuizCol.className = "col-auto text-center";
        // personal notes icon (opens notes modal). This remains enabled even if lecture is locked.
        const notesSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-journal-text" viewBox="0 0 16 16">
                            <path d="M5 10.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5m0-2a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5m0-2a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5m0-2a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5"/>
                            <path d="M3 0h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-1h1v1a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v1H1V2a2 2 0 0 1 2-2"/>
                            <path d="M1 5v-.5a.5.5 0 0 1 1 0V5h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm0 3v-.5a.5.5 0 0 1 1 0V8h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm0 3v-.5a.5.5 0 0 1 1 0v.5h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1z"/>
                        </svg>`;
        const notesBtn = createIcon(notesSvg, "Personal notes");
        notesBtn.addEventListener("click", () =>
          openNotesModal(step.id, lec.id)
        );
        const docSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-file-earmark-text-fill" viewBox="0 0 16 16">
                            <path d="M9.293 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4.707A1 1 0 0 0 13.707 4L10 .293A1 1 0 0 0 9.293 0M9.5 3.5v-2l3 3h-2a1 1 0 0 1-1-1M4.5 9a.5.5 0 0 1 0-1h7a.5.5 0 0 1 0 1zM4 10.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m.5 2.5a.5.5 0 0 1 0-1h4a.5.5 0 0 1 0 1z"/>
                        </svg>`;
        const docBtn = createIcon(docSvg, "Open document");
        docBtn.addEventListener("click", () => {
          const url = `document.html?step=${encodeURIComponent(
            step.id
          )}&lec=${encodeURIComponent(lec.id)}`;
          window.open(url, "_blank");
        });
        const vidSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-play-btn-fill" viewBox="0 0 16 16">
                            <path d="M0 12V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2m6.79-6.907A.5.5 0 0 0 6 5.5v5a.5.5 0 0 0 .79.407l3.5-2.5a.5.5 0 0 0 0-.814z"/>
                        </svg>`;
        const videoBtn = createIcon(vidSvg, "Play video");
        videoBtn.addEventListener("click", () => openVideo(lec.youtube));
        // Quiz icon (replaces previous "mark completed" and edit-remarks action)
        const quizSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person-fill-gear" viewBox="0 0 16 16">
                            <path d="M11 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0m-9 8c0 1 1 1 1 1h5.256A4.5 4.5 0 0 1 8 12.5a4.5 4.5 0 0 1 1.544-3.393Q8.844 9.002 8 9c-5 0-6 3-6 4m9.886-3.54c.18-.613 1.048-.613 1.229 0l.043.148a.64.64 0 0 0 .921.382l.136-.074c.561-.306 1.175.308.87.869l-.075.136a.64.64 0 0 0 .382.92l.149.045c.612.18.612 1.048 0 1.229l-.15.043a.64.64 0 0 0-.38.921l.074.136c.305.561-.309 1.175-.87.87l-.136-.075a.64.64 0 0 0-.92.382l-.045.149c-.18.612-1.048.612-1.229 0l-.043-.15a.64.64 0 0 0-.921-.38l-.136.074c-.561.305-1.175-.309-.87-.87l.075-.136a.64.64 0 0 0-.382-.92l-.148-.045c-.613-.18-.613-1.048 0-1.229l.148-.043a.64.64 0 0 0 .382-.921l-.074-.136c-.306-.561.308-1.175.869-.87l.136.075a.64.64 0 0 0 .92-.382zM14 12.5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0"/>
                        </svg>`;
        const quizBtn = createIcon(quizSvg, "Open Quiz");
        quizBtn.addEventListener("click", () => openQuiz(step.id, lec.id));
        // disable buttons and mark row locked if not unlocked
        if (!isUnlocked) {
          // visual lock: add class to row and disable interactive buttons (except notes)
          row.classList.add("-locked");
          docBtn.disabled = true;
          docBtn.setAttribute("aria-disabled", "true");
          videoBtn.disabled = true;
          videoBtn.setAttribute("aria-disabled", "true");
          quizBtn.disabled = true;
          quizBtn.setAttribute("aria-disabled", "true");
        }
        // append icons into their own columns
        colNotes.appendChild(notesBtn);
        colResource.appendChild(docBtn);
        colVideoCol.appendChild(videoBtn);
        colQuizCol.appendChild(quizBtn);
        const colStatus = document.createElement("div");
        colStatus.className = "col-auto text-center";
        const colRating = document.createElement("div");
        colRating.className = "col-auto text-center";
        // Build hover title for status/info: completed date, remarks, notes last modified
        
        const infoTitle = `SME Name: John Doe \nStart Date: 01/11/2025 \nEnd Date: 30/11/2025 \n` ;
        const infoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-info-circle-fill" viewBox="0 0 16 16">
                            <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2"/>
                        </svg>`;
        const infoBtn = createIcon(infoSvg, "Info");
        // use the native title tooltip for hover information
        infoBtn.title = infoTitle;
        // ensure aria-label also includes brief info
        infoBtn.setAttribute("aria-label", `${infoTitle}`);
        // rating stars (1-5). Stored in lec.rating (number).
        const ratingWrap = document.createElement("div");
        ratingWrap.className = "rating-stars";
        const currentRating = Number(lec.rating) || 0;
        for (let i = 1; i <= 5; i++) {
          const starBtn = document.createElement("button");
          starBtn.type = "button";
          starBtn.className = "star-btn btn btn-sm p-0";
          starBtn.setAttribute("aria-label", `${i} star`);
          starBtn.dataset.value = i;
          starBtn.innerText = i <= currentRating ? "★" : "☆";
          starBtn.addEventListener("click", (ev) => {
            // ignore clicks when lecture is locked
            if (!lec.completedBy) return;
            lec.rating = Number(ev.currentTarget.dataset.value);
            saveData();
            renderAccordion();
          });
          ratingWrap.appendChild(starBtn);
        }
        // append info button into status column
        colStatus.appendChild(infoBtn);
        // rating column: move ratingWrap here
        colRating.appendChild(ratingWrap);
        row.appendChild(colTitle);
        row.appendChild(colNotes);
        row.appendChild(colResource);
        row.appendChild(colVideoCol);
        row.appendChild(colQuizCol);
        row.appendChild(colStatus);
        row.appendChild(colRating);
        body.appendChild(row);
      });
    } else {
      const empty = document.createElement("div");
      empty.className = "py-2 text-muted";
      empty.textContent = "No lectures yet for this step.";
      body.appendChild(empty);
    }

    collapse.appendChild(body);
    item.appendChild(header);
    item.appendChild(collapse);
    container.appendChild(item);
  });
}

function toggleCompleted(stepId, lecId) {
  const step = data.find((s) => s.id === stepId);
  if (!step) return;
  const lec = step.lectures.find((l) => l.id === lecId);
  if (!lec) return;
  if (lec.completedBy) lec.completedBy = "";
  else lec.completedBy = new Date().toLocaleDateString();
  saveData();
  renderAccordion();
}

function openVideo(youtubeId) {
  if (!youtubeId) {
    alert("No video provided for this lecture");
    return;
  }
  const wrap = document.getElementById("videoWrap");
  wrap.innerHTML = `<iframe src="https://www.youtube.com/embed/${youtubeId}?autoplay=1" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  const modalEl = document.getElementById("videoModal");
  const bsModal = new bootstrap.Modal(modalEl);
  bsModal.show();
}

function closeVideo() {
  const modalEl = document.getElementById("videoModal");
  const bsModal = bootstrap.Modal.getInstance(modalEl);
  if (bsModal) bsModal.hide();
}

function openQuiz(stepId, lecId) {
  const step = data.find((s) => s.id === stepId);
  const lec = step ? step.lectures.find((l) => l.id === lecId) : null;
  const title = lec ? lec.title : "Quiz";
  const modalHtml = `
    <div class="modal fade" id="quizModal" tabindex="-1">
      <div class="modal-dialog modal-md modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Quiz: ${title}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <p>This is a placeholder quiz for <strong>${title}</strong>.</p>
            <p>You can wire this to a quiz engine or add questions in lecture data.</p>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-primary" id="startQuizBtn">Start Quiz</button>
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
          </div>
        </div>
      </div>
    </div>`;

  const wrapper = document.createElement("div");
  wrapper.innerHTML = modalHtml;
  document.body.appendChild(wrapper.firstElementChild);
  const modalEl = document.getElementById("quizModal");
  const bsModal = new bootstrap.Modal(modalEl);
  modalEl.addEventListener("hidden.bs.modal", () => {
    modalEl.remove();
  });
  bsModal.show();
  // start button handler (placeholder)
  modalEl.querySelector("#startQuizBtn").addEventListener("click", () => {
    alert(
      "Starting quiz for: " + title + "\n(Quiz engine not implemented in demo)"
    );
  });
}

// notes modal state
let currentNotesTarget = null;

function openNotesModal(stepId, lecId) {
  const step = data.find((s) => s.id === stepId);
  const lec = step ? step.lectures.find((l) => l.id === lecId) : null;
  const titleEl = document.getElementById("notesLectureTitle");
  const ta = document.getElementById("notesTextarea");
  if (titleEl) titleEl.textContent = lec ? lec.title : "Notes";
  if (ta) ta.value = lec && lec.personalDoc ? lec.personalDoc : "";
  currentNotesTarget = lec ? { stepId, lecId } : null;
  const modalEl = document.getElementById("notesModal");
  if (!modalEl) {
    console.error("Notes modal element not found in DOM");
    alert("Notes modal is not available — please check the page markup.");
    return;
  }
  const bsModal = new bootstrap.Modal(modalEl);
  modalEl.addEventListener("hidden.bs.modal", function handler() {
    currentNotesTarget = null;
    modalEl.removeEventListener("hidden.bs.modal", handler);
  });
  bsModal.show();
}

function saveNotesFromModal() {
  if (!currentNotesTarget) return;
  const { stepId, lecId } = currentNotesTarget;
  const step = data.find((s) => s.id === stepId);
  const lec = step ? step.lectures.find((l) => l.id === lecId) : null;
  if (!lec) return;
  const ta = document.getElementById("notesTextarea");
  lec.personalDoc = ta ? ta.value : "";
  lec.notesLastModified = new Date().toLocaleString();
  saveData();
  renderAccordion();
  const modalEl = document.getElementById("notesModal");
  const bs = bootstrap.Modal.getInstance(modalEl);
  if (bs) bs.hide();
}

// init
window.addEventListener("DOMContentLoaded", () => {
  loadData();
  renderAccordion();
  const modalEl = document.getElementById("videoModal");
  modalEl.addEventListener("hidden.bs.modal", () => {
    const wrap = document.getElementById("videoWrap");
    wrap.innerHTML = "";
  });
  // save notes button handler
  const saveNotesBtn = document.getElementById("saveNotesBtn");
  if (saveNotesBtn) saveNotesBtn.addEventListener("click", saveNotesFromModal);
});
