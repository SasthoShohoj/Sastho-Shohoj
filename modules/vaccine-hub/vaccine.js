
// ========================================
// SHASTHO SHOHOJ - VACCINE HUB
// Existing UI preserved
// Updated vaccine information + auto scheduling
// ========================================

const vaccineData = [
  {
    id: "BCG",
    name: "BCG",
    bn: "বিসিজি",
    category: "EPI",
    description: "BCG helps protect against severe forms of tuberculosis, especially severe childhood TB.",
    purpose: "Protection against severe tuberculosis, including TB meningitis.",
    target: "Usually given at birth or as early as possible.",
    doses: "1 dose",
    interval: "Single dose",
    route: "Intradermal",
    dosePlan: [{ label: "Dose 1", age: "At birth", days: 0 }],
    notes: "If missed, ask an authorized vaccination provider about catch-up guidance."
  },
  {
    id: "Pentavalent",
    name: "Pentavalent Vaccine",
    bn: "পেন্টাভ্যালেন্ট টিকা",
    category: "EPI",
    description: "A combination vaccine protecting against diphtheria, pertussis, tetanus, hepatitis B and Haemophilus influenzae type b (Hib).",
    purpose: "Protection against five serious infections.",
    target: "Infants under Bangladesh's routine EPI schedule.",
    doses: "3 doses",
    interval: "At least 4 weeks between doses",
    route: "Intramuscular",
    dosePlan: [
      { label: "Dose 1", age: "6 weeks", days: 42 },
      { label: "Dose 2", age: "10 weeks", days: 70 },
      { label: "Dose 3", age: "14 weeks", days: 98 }
    ],
    autoIntervalsDays: [28, 28],
    notes: "Routine target ages are 6, 10 and 14 weeks. A delayed or missed dose needs advice from a vaccination provider."
  },
  {
    id: "OPV",
    name: "Oral Polio Vaccine (OPV)",
    bn: "ওরাল পোলিও টিকা",
    category: "EPI",
    description: "OPV is an oral vaccine that helps protect against poliovirus and polio paralysis.",
    purpose: "Protection against poliomyelitis (polio).",
    target: "Infants under the routine EPI schedule. Campaign doses may also be offered.",
    doses: "3 routine primary doses",
    interval: "At least 4 weeks between routine primary doses",
    route: "Oral",
    dosePlan: [
      { label: "Dose 1", age: "6 weeks", days: 42 },
      { label: "Dose 2", age: "10 weeks", days: 70 },
      { label: "Dose 3", age: "14 weeks", days: 98 }
    ],
    autoIntervalsDays: [28, 28],
    notes: "Additional doses may be offered during national or local campaigns. Follow the instructions at the vaccination centre."
  },
  {
    id: "IPV",
    name: "Inactivated Polio Vaccine (IPV)",
    bn: "ইনঅ্যাক্টিভেটেড পোলিও টিকা",
    category: "EPI",
    description: "IPV is an injectable vaccine that helps protect against poliovirus.",
    purpose: "Protection against poliomyelitis.",
    target: "Infants under Bangladesh's routine EPI schedule.",
    doses: "Check current EPI schedule",
    interval: "Schedule depends on the current national programme.",
    route: "Injection",
    dosePlan: [
      { label: "Dose 1", age: "14 weeks", days: 98 }
    ],
    notes: "The formulation and schedule should be confirmed with the vaccination provider."
  },
  {
    id: "PCV",
    name: "Pneumococcal Conjugate Vaccine (PCV)",
    bn: "নিউমোকক্কাল কনজুগেট টিকা",
    category: "EPI",
    description: "PCV helps protect against infections caused by pneumococcal bacteria, including pneumonia and meningitis.",
    purpose: "Protection against pneumococcal disease.",
    target: "Infants under Bangladesh's routine EPI schedule.",
    doses: "3 doses",
    interval: "Follow the national EPI schedule.",
    route: "Intramuscular",
    dosePlan: [
      { label: "Dose 1", age: "6 weeks", days: 42 },
      { label: "Dose 2", age: "10 weeks", days: 70 },
      { label: "Dose 3", age: "18 weeks", days: 126 }
    ],
    autoIntervalsDays: [28, 56],
    notes: "The routine target dates shown are based on the Bangladesh immunization schedule. Confirm the current schedule with an EPI centre."
  },
  {
    id: "MR",
    name: "Measles-Rubella Vaccine",
    bn: "হাম-রুবেলা টিকা",
    category: "EPI",
    description: "The MR vaccine helps protect against measles and rubella.",
    purpose: "Prevention of measles and rubella and their complications.",
    target: "Children under Bangladesh's EPI schedule.",
    doses: "2 doses",
    interval: "Given at scheduled ages",
    route: "Subcutaneous",
    dosePlan: [
      { label: "Dose 1", age: "9 months", months: 9 },
      { label: "Dose 2", age: "15 months", months: 15 }
    ],
    notes: "The routine target ages are 9 and 15 months. Confirm the current local schedule."
  },
  {
    id: "TCV",
    name: "Typhoid Conjugate Vaccine (TCV)",
    bn: "টাইফয়েড কনজুগেট টিকা",
    category: "EPI",
    description: "TCV helps protect against typhoid fever.",
    purpose: "Prevention of typhoid fever.",
    target: "Bangladesh's routine EPI programme includes a dose at 15 months of age.",
    doses: "1 routine dose",
    interval: "Single routine dose",
    route: "Intramuscular",
    dosePlan: [
      { label: "Dose 1", age: "15 months", months: 15 }
    ],
    notes: "Bangladesh announced routine TCV vaccination for eligible children from August 2026. Check the vaccination card and confirm eligibility with an EPI centre."
  },
  {
    id: "Td",
    name: "Tetanus-Diphtheria (Td) Vaccine",
    bn: "টিটেনাস-ডিফথেরিয়া টিকা",
    category: "EPI",
    description: "Td helps protect against tetanus and diphtheria.",
    purpose: "Prevention of tetanus and diphtheria.",
    target: "Bangladesh's Td schedule includes women aged 15–49 years.",
    doses: "5 doses in the schedule",
    interval: "Intervals vary between doses.",
    route: "Intramuscular",
    dosePlan: [],
    autoIntervalsDays: [28, 180, 365, 365],
    notes: "The schedule starts at age 15. The minimum intervals described in the Bangladesh Health Bulletin are 4 weeks after Td1, 6 months after Td2, then 1 year after Td3 and Td4. Confirm the correct dose number and dates with a provider."
  },
  {
    id: "HPV",
    name: "Human Papillomavirus (HPV) Vaccine",
    bn: "হিউম্যান প্যাপিলোমাভাইরাস টিকা",
    category: "EPI / Programme",
    description: "HPV vaccines protect against HPV types associated with cervical cancer and other HPV-related diseases.",
    purpose: "Prevention of HPV infection and certain HPV-related diseases.",
    target: "Eligibility depends on age and current Bangladesh programme guidance.",
    doses: "Programme-specific",
    interval: "Confirm with an authorized provider.",
    route: "Usually intramuscular",
    dosePlan: [],
    notes: "No automatic schedule is generated because eligibility and programme details can vary."
  },
  {
    id: "COVID-19",
    name: "COVID-19 Vaccine",
    bn: "কোভিড-১৯ টিকা",
    category: "Additional",
    description: "COVID-19 vaccines help reduce the risk of severe illness caused by COVID-19.",
    purpose: "Reduction of severe COVID-19 illness.",
    target: "Recommendations depend on current public-health guidance and individual circumstances.",
    doses: "Guidance-dependent",
    interval: "Check current official guidance.",
    route: "Depends on product",
    dosePlan: [],
    notes: "No automatic schedule is generated. Check current official guidance or ask a healthcare professional."
  },

  // ADDITIONAL VACCINES AVAILABLE THROUGH PRIVATE PROVIDERS
  {
    id: "Hepatitis-A",
    name: "Hepatitis A Vaccine",
    bn: "হেপাটাইটিস এ টিকা",
    category: "Private / Additional",
    description: "Helps protect against hepatitis A, a viral infection affecting the liver.",
    purpose: "Prevention of hepatitis A.",
    target: "Children and adults, depending on product and individual needs.",
    doses: "Product-dependent",
    interval: "Confirm the product schedule with a provider.",
    route: "Usually intramuscular",
    dosePlan: [],
    notes: "Different products and age groups can have different schedules. No automatic dates are generated."
  },
  {
    id: "Hepatitis-B",
    name: "Hepatitis B Vaccine",
    bn: "হেপাটাইটিস বি টিকা",
    category: "Private / Additional",
    description: "Helps protect against hepatitis B, a viral infection that affects the liver.",
    purpose: "Prevention of hepatitis B infection.",
    target: "Children and adults according to vaccination history and provider guidance.",
    doses: "Product-dependent",
    interval: "Confirm the product schedule with a provider.",
    route: "Intramuscular",
    dosePlan: [],
    notes: "Hepatitis B is also included in Bangladesh's Pentavalent vaccine. A separate vaccine schedule should be confirmed with a provider."
  },
  {
    id: "Varicella",
    name: "Varicella (Chickenpox) Vaccine",
    bn: "চিকেনপক্স টিকা",
    category: "Private / Additional",
    description: "Helps protect against chickenpox caused by the varicella-zoster virus.",
    purpose: "Prevention of chickenpox and related complications.",
    target: "Eligibility depends on age, previous infection and vaccination history.",
    doses: "Product and age-dependent",
    interval: "Confirm with a provider.",
    route: "Usually subcutaneous",
    dosePlan: [],
    notes: "A provider should confirm eligibility and the correct product-specific schedule."
  },
  {
    id: "MMR",
    name: "MMR Vaccine",
    bn: "এমএমআর টিকা",
    category: "Private / Additional",
    description: "MMR helps protect against measles, mumps and rubella.",
    purpose: "Prevention of measles, mumps and rubella.",
    target: "Children and other eligible people according to vaccination history.",
    doses: "Schedule-dependent",
    interval: "Confirm with a provider.",
    route: "Usually subcutaneous",
    dosePlan: [],
    notes: "Bangladesh's routine EPI uses MR. MMR is an additional vaccine option; do not assume it replaces an EPI dose."
  },
  {
    id: "Influenza",
    name: "Seasonal Influenza Vaccine",
    bn: "মৌসুমি ইনফ্লুয়েঞ্জা টিকা",
    category: "Private / Additional",
    description: "Helps protect against seasonal influenza (flu).",
    purpose: "Reduction of influenza illness and complications.",
    target: "Recommendations depend on age, health circumstances and seasonal guidance.",
    doses: "Seasonal",
    interval: "Usually reviewed each flu season; confirm current guidance.",
    route: "Usually intramuscular",
    dosePlan: [],
    notes: "Vaccine formulation changes by season. Ask a provider which formulation and schedule are appropriate."
  },
  {
    id: "Meningococcal",
    name: "Meningococcal Vaccine",
    bn: "মেনিনগোকক্কাল টিকা",
    category: "Private / Travel",
    description: "Helps protect against certain types of meningococcal bacteria that can cause serious infections.",
    purpose: "Protection against meningococcal disease.",
    target: "Eligibility depends on age, risk factors, travel plans and vaccine type.",
    doses: "Product-dependent",
    interval: "Confirm with a provider.",
    route: "Usually intramuscular",
    dosePlan: [],
    notes: "Different meningococcal vaccines cover different groups of bacteria. Check travel and product requirements with a provider."
  },
  {
    id: "Rabies",
    name: "Rabies Vaccine",
    bn: "জলাতঙ্কের টিকা",
    category: "Private / Travel",
    description: "Rabies vaccine helps protect against rabies infection.",
    purpose: "Prevention of rabies before or after a possible exposure.",
    target: "The appropriate use depends on exposure history and professional assessment.",
    doses: "Exposure-specific or product-specific",
    interval: "Must be determined by a healthcare professional.",
    route: "Depends on product and protocol",
    dosePlan: [],
    notes: "After a possible animal exposure, seek urgent medical assessment. This app does not calculate rabies vaccination schedules."
  },
  {
    id: "Yellow-Fever",
    name: "Yellow Fever Vaccine",
    bn: "ইয়েলো ফিভার টিকা",
    category: "Private / Travel",
    description: "Helps protect against yellow fever, a mosquito-borne viral disease.",
    purpose: "Prevention of yellow fever.",
    target: "Some international travel destinations require or recommend it.",
    doses: "Travel and eligibility dependent",
    interval: "Confirm current travel requirements with an authorized centre.",
    route: "Subcutaneous",
    dosePlan: [],
    notes: "Travel requirements and medical eligibility must be checked before vaccination."
  },
  {
    id: "Japanese-Encephalitis",
    name: "Japanese Encephalitis Vaccine",
    bn: "জাপানিজ এনসেফালাইটিস টিকা",
    category: "Private / Travel",
    description: "Helps protect against Japanese encephalitis, a mosquito-borne viral infection.",
    purpose: "Prevention of Japanese encephalitis.",
    target: "Depends on travel, location, age and exposure risk.",
    doses: "Product-dependent",
    interval: "Confirm with a provider.",
    route: "Depends on product",
    dosePlan: [],
    notes: "The schedule varies by vaccine product and age. No automatic schedule is generated."
  },
  {
    id: "Cholera",
    name: "Cholera Vaccine",
    bn: "কলেরা টিকা",
    category: "Private / Travel",
    description: "Oral cholera vaccines help protect against cholera.",
    purpose: "Reduction of cholera risk.",
    target: "Eligibility depends on product, age and exposure risk.",
    doses: "Product-dependent",
    interval: "Confirm with a provider.",
    route: "Oral",
    dosePlan: [],
    notes: "Different oral cholera vaccine products have different instructions. Follow the product and provider guidance."
  },
  {
    id: "Rotavirus",
    name: "Rotavirus Vaccine",
    bn: "রোটাভাইরাস টিকা",
    category: "Additional",
    description: "Helps protect infants against rotavirus diarrhoea, which can cause severe dehydration.",
    purpose: "Prevention of severe rotavirus gastroenteritis.",
    target: "Infants; strict age limits depend on the product.",
    doses: "2 or 3 doses, product-dependent",
    interval: "Confirm urgently with a provider because age limits apply.",
    route: "Oral",
    dosePlan: [],
    notes: "Rotavirus vaccine is not listed as a routine Bangladesh EPI dose in the cited WHO schedule. Confirm local availability and product-specific age limits with a provider."
  }
];

const STORAGE_KEY = "shasthoShohojVaccineEntries";
const PROFILE_KEY = "shasthoShohojVaccineProfile";

let currentLanguage = "en";
let selectedVaccine = "BCG";
let currentFilter = "all";
let vaccineEntries = [];

// Load saved entries
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  vaccineEntries = Array.isArray(saved) ? saved : [];
} catch (error) {
  vaccineEntries = [];
}

// HELPERS
const byId = id => document.getElementById(id);
const todayISO = () => {
  const date = new Date();
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

const addDays = (dateString, days) => {
  const date = new Date(`${dateString}T12:00:00`);
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

const addMonths = (dateString, months) => {
  const date = new Date(`${dateString}T12:00:00`);
  const originalDay = date.getDate();
  date.setDate(1);
  date.setMonth(date.getMonth() + months);
  const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  date.setDate(Math.min(originalDay, lastDay));
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

const formatDate = value => {
  if (!value) return "—";
  return new Date(`${value}T12:00:00`).toLocaleDateString(
    currentLanguage === "bn" ? "bn-BD" : "en-GB",
    { day: "numeric", month: "short", year: "numeric" }
  );
};

const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}[char]));

function saveEntries() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(vaccineEntries));
  } catch (error) {
    alert("Could not save entries in this browser. Check available browser storage.");
  }
  renderSchedule();
  renderRecords();
  renderReminderBanner();
}

function getVaccine(id) {
  return vaccineData.find(item => item.id === id);
}

function getVaccineName(id) {
  const vaccine = getVaccine(id);
  if (!vaccine) return id;
  return currentLanguage === "bn" ? vaccine.bn : vaccine.name;
}

function getEntryStatus(entry) {
  if (entry.status === "completed") return "completed";

  const today = todayISO();

  if (entry.date < today) return "overdue";

  const soon = addDays(today, 7);
  if (entry.date <= soon) return "due-soon";

  return "upcoming";
}

// AUTOMATIC NEXT-DOSE SCHEDULING
function getDoseNumber(entry) {
  if (entry.doseNumber) return Number(entry.doseNumber);

  const match = String(entry.note || "").match(/(?:dose|td)\s*[-#]?\s*(\d+)/i);
  return match ? Number(match[1]) : 1;
}

function scheduleNextDose(completedEntry) {
  const vaccine = getVaccine(completedEntry.vaccine);

  if (!vaccine || !Array.isArray(vaccine.autoIntervalsDays)) return;

  const currentDose = getDoseNumber(completedEntry);
  const interval = vaccine.autoIntervalsDays[currentDose - 1];

  // No next dose is configured for this dose.
  if (!interval) return;

  const nextDoseNumber = currentDose + 1;
  const nextDate = addDays(completedEntry.completedDate, interval);

  const nextId = `auto-${completedEntry.id}-dose-${nextDoseNumber}`;

  // Prevent duplicate next-dose entries.
  if (vaccineEntries.some(entry => entry.id === nextId)) return;

  // Avoid creating another follow-up if the same dose already exists.
  const alreadyExists = vaccineEntries.some(entry =>
    entry.vaccine === vaccine.id &&
    getDoseNumber(entry) === nextDoseNumber &&
    entry.status !== "completed"
  );

  if (alreadyExists) return;

  vaccineEntries.push({
    id: nextId,
    vaccine: vaccine.id,
    note: `Dose ${nextDoseNumber} (automatically scheduled)`,
    doseNumber: nextDoseNumber,
    date: nextDate,
    status: "upcoming",
    generated: false,
    autoFollowUp: true,
    sourceEntryId: completedEntry.id
  });
}

// PAGE NAVIGATION
function showPage(pageId) {
  document.querySelectorAll(".vh-page").forEach(page => {
    page.classList.remove("active");
  });

  const target = byId(pageId);
  if (!target) return;

  target.classList.add("active");

  document.querySelectorAll(".vh-nav-btn").forEach(button => {
    button.classList.toggle("active", button.dataset.page === pageId);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".vh-nav-btn").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.page));
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.go));
});

// LANGUAGE
function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;

  document.querySelectorAll("[data-en][data-bn]").forEach(element => {
    element.textContent = language === "bn"
      ? element.dataset.bn
      : element.dataset.en;
  });

  byId("language-en").classList.toggle("active", language === "en");
  byId("language-bn").classList.toggle("active", language === "bn");

  byId("vaccine-search").placeholder =
    language === "bn" ? "টিকা খুঁজুন..." : "Search vaccines...";

  renderVaccineList();
  renderVaccineDetail();
  populateVaccineSelect();
  renderSchedule();
  renderRecords();
  renderReminderBanner();
}

byId("language-en").addEventListener("click", () => setLanguage("en"));
byId("language-bn").addEventListener("click", () => setLanguage("bn"));

// VACCINE INFORMATION
function renderVaccineList() {
  const list = byId("vaccine-list");
  const search = byId("vaccine-search").value.trim().toLowerCase();

  list.innerHTML = "";

  const matches = vaccineData.filter(vaccine =>
    vaccine.name.toLowerCase().includes(search) ||
    vaccine.id.toLowerCase().includes(search) ||
    vaccine.bn.includes(search) ||
    vaccine.category.toLowerCase().includes(search)
  );

  matches.forEach(vaccine => {
    const button = document.createElement("button");
    button.className = "vh-vaccine-item";
    button.classList.toggle("active", selectedVaccine === vaccine.id);
    button.textContent = getVaccineName(vaccine.id);

    button.addEventListener("click", () => {
      selectedVaccine = vaccine.id;
      renderVaccineList();
      renderVaccineDetail();
    });

    list.appendChild(button);
  });

  if (!matches.length) {
    const empty = document.createElement("p");
    empty.className = "vh-empty";
    empty.textContent = currentLanguage === "bn"
      ? "কোনো টিকা পাওয়া যায়নি।"
      : "No vaccines found.";

    list.appendChild(empty);
  }
}

function renderVaccineDetail() {
  const vaccine = getVaccine(selectedVaccine);
  const detail = byId("vaccine-detail");

  if (!vaccine) return;

  const doseRows = vaccine.dosePlan.length
    ? vaccine.dosePlan.map(dose =>
        `<li><strong>${escapeHTML(dose.label)}</strong> — ${escapeHTML(dose.age)}</li>`
      ).join("")
    : `<li>${escapeHTML(vaccine.notes)}</li>`;

  detail.innerHTML = `
    <div class="vh-empty-icon">💉</div>
    <h2>${escapeHTML(getVaccineName(vaccine.id))}</h2>
    <p>${escapeHTML(vaccine.description)}</p>

    <div class="vh-detail-block">
      <h3>Category</h3>
      <p>${escapeHTML(vaccine.category)}</p>
    </div>

    <div class="vh-detail-block">
      <h3>Purpose / What it protects against</h3>
      <p>${escapeHTML(vaccine.purpose)}</p>
    </div>

    <div class="vh-detail-block">
      <h3>Dose schedule</h3>
      <p><strong>${escapeHTML(vaccine.doses)}</strong> · ${escapeHTML(vaccine.interval)}</p>
      <ul>${doseRows}</ul>
    </div>

    <div class="vh-detail-block">
      <h3>Target group and route</h3>
      <p>${escapeHTML(vaccine.target)}</p>
      <p><strong>Route:</strong> ${escapeHTML(vaccine.route)}</p>
    </div>

    <div class="vh-detail-block">
      <h3>Important notes</h3>
      <p>${escapeHTML(vaccine.notes)}</p>
    </div>

    <p class="vh-source-note">
      Vaccine information is general. Confirm eligibility, product and timing
      with an authorized vaccination provider.
    </p>
  `;
}

byId("vaccine-search").addEventListener("input", renderVaccineList);

// GENERATE ROUTINE SCHEDULE FROM DATE OF BIRTH
function generateSchedule() {
  const dob = byId("profile-dob").value;

  if (!dob) {
    alert("Please enter the date of birth first.");
    return;
  }

  if (dob > todayISO()) {
    alert("Date of birth cannot be in the future.");
    return;
  }

  localStorage.setItem(PROFILE_KEY, JSON.stringify({ dob }));

  const planned = [];

  vaccineData.forEach(vaccine => {
    vaccine.dosePlan.forEach((dose, index) => {
      planned.push({
        id: `plan-${vaccine.id}-${index + 1}`,
        vaccine: vaccine.id,
        note: dose.label,
        doseNumber: index + 1,
        date: dose.months !== undefined
          ? addMonths(dob, dose.months)
          : addDays(dob, dose.days || 0),
        status: "upcoming",
        generated: true
      });
    });
  });

  const completed = vaccineEntries.filter(
    entry => entry.status === "completed"
  );

  const manual = vaccineEntries.filter(
    entry => !entry.generated &&
      !entry.autoFollowUp &&
      entry.status !== "completed"
  );

  const autoFollowUps = vaccineEntries.filter(
    entry => entry.autoFollowUp &&
      entry.status !== "completed"
  );

  const completedKeys = new Set(
    completed.map(entry => `${entry.vaccine}-${entry.note}`)
  );

  const freshPlans = planned.filter(entry =>
    !completedKeys.has(`${entry.vaccine}-${entry.note}`)
  );

  vaccineEntries = [
    ...completed,
    ...manual,
    ...autoFollowUps,
    ...freshPlans
  ];

  saveEntries();

  alert(
    "Routine vaccine target dates have been added. Confirm the schedule with an authorized vaccination provider."
  );
}

byId("generate-schedule-btn").addEventListener("click", generateSchedule);

try {
  const profile = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null");

  if (profile && profile.dob) {
    byId("profile-dob").value = profile.dob;
  }
} catch (error) {
  // Ignore invalid saved profile data.
}

// ADD / EDIT MANUAL ENTRY MODAL
function populateVaccineSelect() {
  const select = byId("entry-vaccine");
  const previous = select.value;

  select.innerHTML = "";

  vaccineData.forEach(vaccine => {
    const option = document.createElement("option");
    option.value = vaccine.id;
    option.textContent = getVaccineName(vaccine.id);
    select.appendChild(option);
  });

  if (vaccineData.some(vaccine => vaccine.id === previous)) {
    select.value = previous;
  }
}

function openEntryModal() {
  populateVaccineSelect();
  byId("entry-date").value = todayISO();

  byId("entry-modal").classList.add("show");
  byId("entry-modal").setAttribute("aria-hidden", "false");
}

function closeEntryModal() {
  byId("entry-modal").classList.remove("show");
  byId("entry-modal").setAttribute("aria-hidden", "true");
  byId("entry-form").reset();
}

byId("add-entry-btn").addEventListener("click", openEntryModal);
byId("close-modal").addEventListener("click", closeEntryModal);
byId("cancel-entry").addEventListener("click", closeEntryModal);

byId("entry-modal").addEventListener("click", event => {
  if (event.target.id === "entry-modal") {
    closeEntryModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeEntryModal();
});

byId("entry-form").addEventListener("submit", event => {
  event.preventDefault();

  const entry = {
    id: `manual-${Date.now()}`,
    vaccine: byId("entry-vaccine").value,
    note: byId("entry-note").value.trim(),
    date: byId("entry-date").value,
    status: byId("entry-status").value,
    generated: false
  };

  if (!entry.note || !entry.date) {
    alert("Please complete all fields.");
    return;
  }

  if (entry.date > todayISO() && entry.status === "completed") {
    alert("A completed vaccination cannot have a future date.");
    return;
  }

  if (entry.status === "completed") {
    entry.completedDate = entry.date;
    entry.doseNumber = getDoseNumber(entry);
    vaccineEntries.push(entry);
    scheduleNextDose(entry);
  } else {
    vaccineEntries.push(entry);
  }

  saveEntries();
  closeEntryModal();
});

// SCHEDULE DISPLAY
function renderSchedule() {
  const tbody = byId("schedule-body");
  const empty = byId("schedule-empty");

  tbody.innerHTML = "";

  const entries = vaccineEntries
    .filter(entry =>
      currentFilter === "all" ||
      (
        currentFilter === "completed"
          ? entry.status === "completed"
          : entry.status !== "completed"
      )
    )
    .sort((a, b) => a.date.localeCompare(b.date));

  entries.forEach(entry => {
    const row = document.createElement("tr");

    const vaccineCell = document.createElement("td");
    vaccineCell.textContent = getVaccineName(entry.vaccine);

    const noteCell = document.createElement("td");
    noteCell.textContent = entry.note;

    const dateCell = document.createElement("td");
    dateCell.textContent = formatDate(entry.date);

    const statusCell = document.createElement("td");
    const status = getEntryStatus(entry);

    const badge = document.createElement("span");

    badge.className =
      `vh-status ${
        status === "completed" ? "completed" :
        status === "overdue" ? "overdue" :
        status === "due-soon" ? "due-soon" : ""
      }`;

    badge.textContent =
      status === "completed" ? "Completed" :
      status === "overdue" ? "Overdue" :
      status === "due-soon" ? "Due soon" : "Upcoming";

    statusCell.appendChild(badge);

    const actionCell = document.createElement("td");
    const actions = document.createElement("div");
    actions.className = "vh-dose-actions";

    if (entry.status !== "completed") {
      const complete = document.createElement("button");
      complete.type = "button";
      complete.textContent = "Mark completed";

      complete.addEventListener("click", () => {
        if (
          confirm(
            `Mark ${getVaccineName(entry.vaccine)} — ${entry.note} as completed today?`
          )
        ) {
          entry.status = "completed";
          entry.completedDate = todayISO();
          entry.date = entry.completedDate;

          if (!entry.doseNumber) {
            entry.doseNumber = getDoseNumber(entry);
          }

          scheduleNextDose(entry);
          saveEntries();
        }
      });

      actions.appendChild(complete);
    }

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "vh-delete";
    remove.textContent = "Delete";

    remove.addEventListener("click", () => {
      if (confirm("Delete this entry?")) {
        vaccineEntries = vaccineEntries.filter(
          item => item.id !== entry.id
        );
        saveEntries();
      }
    });

    actions.appendChild(remove);
    actionCell.appendChild(actions);

    row.append(
      vaccineCell,
      noteCell,
      dateCell,
      statusCell,
      actionCell
    );

    tbody.appendChild(row);
  });

  empty.hidden = entries.length > 0;
  renderReminderBanner();
}

document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    document.querySelectorAll("[data-filter]").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    renderSchedule();
  });
});

// VACCINE-WISE RECORD GROUPS
function renderRecords() {
  const container = byId("records-groups");
  const empty = byId("records-empty");

  if (!container) return;

  container.innerHTML = "";

  const completed = vaccineEntries.filter(
    entry => entry.status === "completed"
  );

  vaccineData.forEach(vaccine => {
    const records = completed
      .filter(entry => entry.vaccine === vaccine.id)
      .sort((a, b) => a.date.localeCompare(b.date));

    if (!records.length) return;

    const card = document.createElement("article");
    card.className = "vh-record-card";

    const heading = document.createElement("h3");
    heading.textContent = getVaccineName(vaccine.id);

    card.appendChild(heading);

    records.forEach(entry => {
      const item = document.createElement("div");
      item.className = "vh-record-item";

      const dose = document.createElement("strong");
      dose.textContent = entry.note;

      const date = document.createElement("span");
      date.textContent =
        `Completed · ${formatDate(entry.completedDate || entry.date)}`;

      item.append(dose, date);
      card.appendChild(item);
    });

    container.appendChild(card);
  });

  empty.hidden = container.children.length > 0;
}

// REMINDERS
function getUpcomingReminders() {
  const today = todayISO();
  const limit = addDays(today, 7);

  return vaccineEntries
    .filter(entry =>
      entry.status !== "completed" &&
      entry.date >= today &&
      entry.date <= limit
    )
    .sort((a, b) => a.date.localeCompare(b.date));
}

function renderReminderBanner() {
  let banner = byId("vh-reminder-banner");
  const setup = document.querySelector(".vh-schedule-setup");

  if (!setup) return;

  if (!banner) {
    banner = document.createElement("div");
    banner.id = "vh-reminder-banner";
    banner.className = "vh-reminder-banner";
    setup.insertAdjacentElement("afterend", banner);
  }

  const reminders = getUpcomingReminders();

  if (!reminders.length) {
    banner.hidden = true;
    return;
  }

  banner.hidden = false;

  const first = reminders[0];

  banner.textContent =
    `Reminder: ${getVaccineName(first.vaccine)} — ${first.note} is due on ${formatDate(first.date)}. Please confirm the appointment with your vaccination provider.`;
}

byId("enable-reminders-btn").addEventListener("click", async () => {
  if (!("Notification" in window)) {
    alert(
      "This browser does not support web notifications. In-app reminders will still appear here."
    );
    return;
  }

  const permission = await Notification.requestPermission();

  if (permission === "granted") {
    alert(
      "Browser notification permission enabled. Reminders can appear while this page is open."
    );
    sendDueSoonNotifications();
  } else {
    alert(
      "Notification permission was not enabled. In-app reminders will still appear when you open this page."
    );
  }
});

function sendDueSoonNotifications() {
  if (
    !("Notification" in window) ||
    Notification.permission !== "granted"
  ) return;

  const reminders = getUpcomingReminders();
  if (!reminders.length) return;

  const key = `vaccineReminderShown-${todayISO()}`;

  if (sessionStorage.getItem(key)) return;

  const first = reminders[0];

  new Notification("Vaccine dose coming up", {
    body: `${getVaccineName(first.vaccine)} — ${first.note} is due ${formatDate(first.date)}.`
  });

  sessionStorage.setItem(key, "yes");
}

// PRINT RECORDS
byId("print-records").addEventListener("click", () => {
  showPage("records");
  window.print();
});

// INITIALIZE
populateVaccineSelect();
renderVaccineList();
renderVaccineDetail();
renderSchedule();
renderRecords();
renderReminderBanner();
sendDueSoonNotifications();
