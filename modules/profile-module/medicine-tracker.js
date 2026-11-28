(function (global) {
  "use strict";

  const STORAGE_KEY = "sasthoMedicineTracker.v1";
  const MONTHS = {
    jan: 0, january: 0, feb: 1, february: 1, mar: 2, march: 2, apr: 3, april: 3,
    may: 4, jun: 5, june: 5, jul: 6, july: 6, aug: 7, august: 7, sep: 8, sept: 8,
    september: 8, oct: 9, october: 9, nov: 10, november: 10, dec: 11, december: 11
  };
  const WORD_COUNTS = { once: 1, one: 1, twice: 2, two: 2, thrice: 3, three: 3, four: 4 };

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[character]));
  }

  function parseDate(value) {
    const isoDate = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || "");
    if (isoDate) {
      const date = new Date(Number(isoDate[1]), Number(isoDate[2]) - 1, Number(isoDate[3]));
      if (date.getFullYear() === Number(isoDate[1]) && date.getMonth() === Number(isoDate[2]) - 1 && date.getDate() === Number(isoDate[3])) return value;
      return "";
    }
    const match = /^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/.exec((value || "").trim());
    if (!match || MONTHS[match[2].toLowerCase()] === undefined) return "";
    const date = new Date(Number(match[3]), MONTHS[match[2].toLowerCase()], Number(match[1]));
    if (date.getFullYear() !== Number(match[3]) || date.getMonth() !== MONTHS[match[2].toLowerCase()] || date.getDate() !== Number(match[1])) return "";
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }

  function parseFrequency(instruction) {
    if (/\b(as needed|when needed|if needed|prn)\b/i.test(instruction)) {
      return { timesPerDay: 0, asNeeded: true };
    }

    const numeric = /\b(\d+)\s+times?\s+(?:a|per)?\s*day\b/i.exec(instruction);
    if (numeric) {
      const count = Number(numeric[1]);
      return { timesPerDay: count >= 1 && count <= 4 ? count : null, asNeeded: false };
    }

    const word = /\b(once|one|twice|two|thrice|three|four)\s+(?:daily|times?\s+(?:a|per)?\s*day)\b/i.exec(instruction);
    if (word) return { timesPerDay: WORD_COUNTS[word[1].toLowerCase()], asNeeded: false };
    if (/\bonce\s+(?:a|per)\s+day\b/i.test(instruction)) return { timesPerDay: 1, asNeeded: false };
    return { timesPerDay: null, asNeeded: false };
  }

  function parseMedicationLine(line, prescription, prescriptionIndex, medicineIndex) {
    const match = /^\s*[•*-]\s*(.*?)\s+[—–-]\s*(.*?)\s+[—–-]\s*(\d+)\s+days?\s*$/i.exec(line);
    if (!match) return null;

    const medicineWithStrength = match[1].trim();
    const strengthMatch = /^(.*?)\s+(\d+(?:\.\d+)?\s*(?:mg|mcg|µg|g|ml|mL|tablet|tablets|capsule|capsules))\b/i.exec(medicineWithStrength);
    const medicineName = strengthMatch ? strengthMatch[1].trim() : medicineWithStrength;
    const dosage = strengthMatch ? strengthMatch[2].trim() : "";
    const instruction = match[2].trim();
    const frequency = parseFrequency(instruction);
    const durationDays = Number(match[3]);
    const date = parseDate(prescription.date);

    return {
      id: `${prescriptionIndex}:${medicineIndex}:${medicineName.toLowerCase()}`,
      medicineName,
      dosage,
      instruction,
      durationDays,
      timesPerDay: frequency.timesPerDay,
      asNeeded: frequency.asNeeded,
      prescriptionTitle: prescription.title || "Prescription",
      prescriptionDate: prescription.date || "",
      prescriptionDateISO: date,
      facility: prescription.facility || "",
      trackable: Boolean(date && durationDays > 0 && (frequency.asNeeded || frequency.timesPerDay))
    };
  }

  function readState() {
    try {
      const stored = JSON.parse(global.localStorage.getItem(STORAGE_KEY) || "{}");
      if (!stored || typeof stored !== "object" || Array.isArray(stored)) throw new Error("Stored tracker data has an invalid format.");
      if (stored.courses != null && (typeof stored.courses !== "object" || Array.isArray(stored.courses))) throw new Error("Stored courses have an invalid format.");
      const courses = {};
      let error = "";
      Object.entries(stored.courses || {}).forEach(([id, course]) => {
        if (!course || typeof course !== "object" || Array.isArray(course) || !parseDate(course.startDate)) {
          error = "Some saved medicine tracking data was invalid and has been skipped.";
          return;
        }
        courses[id] = {
          startDate: course.startDate,
          doses: course.doses && typeof course.doses === "object" && !Array.isArray(course.doses) ? course.doses : {}
        };
      });
      return { courses, error };
    } catch (error) {
      return { courses: {}, error: "Saved medicine tracking data could not be read. New tracking progress will be saved separately." };
    }
  }

  function localDateString(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }

  function addDays(dateString, days) {
    const date = new Date(`${dateString}T00:00:00`);
    date.setDate(date.getDate() + days);
    return localDateString(date);
  }

  function formatDate(dateString) {
    if (!dateString) return "Not available";
    return new Date(`${dateString}T00:00:00`).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  }

  function recognizedTimes(medicine) {
    if (medicine.timesPerDay === 1 && /\bat night\b/i.test(medicine.instruction)) return ["At night"];
    if (medicine.timesPerDay === 1 && /\bbefore breakfast\b/i.test(medicine.instruction)) return ["Before breakfast"];
    if (medicine.timesPerDay === 1 && /\b(after|with)\s+(breakfast|lunch|dinner|food|meal)\b/i.test(medicine.instruction)) {
      return [medicine.instruction.match(/\b(after|with)\s+(breakfast|lunch|dinner|food|meal)\b/i)[0]];
    }
    return Array.from({ length: medicine.timesPerDay }, (_, index) => `Dose ${index + 1}`);
  }

  function createTracker(options) {
    const container = options.container;
    const medicines = [];
    (options.prescriptions || []).forEach((prescription, prescriptionIndex) => {
      const lines = String(prescription.body || "").split(/\r?\n/);
      lines.forEach(line => {
        const medicine = parseMedicationLine(line, prescription, prescriptionIndex, medicines.length);
        if (medicine) medicines.push(medicine);
      });
    });

    const stateResult = readState();
    let courses = stateResult.courses;
    let stateError = stateResult.error;

    function save() {
      try {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify({ courses }));
        stateError = "";
      } catch (error) {
        stateError = "Your tracking update could not be saved in this browser. Check available storage and try again.";
      }
    }

    function renderMedicine(medicine) {
      const course = courses[medicine.id];
      const today = localDateString(new Date());
      const times = medicine.asNeeded ? [] : recognizedTimes(medicine);
      let courseStatus = "Not tracking";
      let dayNumber = 0;
      let todaySchedule = "";

      if (course) {
        const endDate = addDays(course.startDate, medicine.durationDays - 1);
        dayNumber = Math.floor((new Date(`${today}T00:00:00`) - new Date(`${course.startDate}T00:00:00`)) / 86400000) + 1;
        if (today < course.startDate) courseStatus = "Starts later";
        else if (today > endDate) courseStatus = "Course complete";
        else courseStatus = "In progress";

        if (courseStatus === "In progress" && !medicine.asNeeded) {
          const checked = course.doses && course.doses[today] ? course.doses[today] : [];
          todaySchedule = `<div class="medicine-dose-list"><h4>Today's doses</h4>${times.map((time, index) => `
            <label class="medicine-dose">
              <input type="checkbox" data-dose-index="${index}" ${checked[index] ? "checked" : ""}>
              <span><strong>${escapeHtml(time)}</strong><small>${escapeHtml(medicine.dosage || "Dose amount not specified in prescription")}</small></span>
            </label>`).join("")}</div>`;
        } else if (courseStatus === "In progress") {
          todaySchedule = '<p class="medicine-prn-note">As needed. The prescription does not specify fixed daily doses, so no dose reminders are generated.</p>';
        }
      }

      const statusClass = courseStatus === "In progress" ? "active" : courseStatus === "Course complete" ? "complete" : "pending";
      const scheduleNote = medicine.asNeeded
        ? "As-needed instruction; no fixed daily schedule"
        : medicine.timesPerDay ? `${medicine.timesPerDay} dose${medicine.timesPerDay === 1 ? "" : "s"} per day` : "Frequency needs clarification";
      const action = course
        ? `<p class="medicine-course-meta">${courseStatus === "Course complete" ? `Course ended ${formatDate(addDays(course.startDate, medicine.durationDays - 1))}` : courseStatus === "Starts later" ? `Starts ${formatDate(course.startDate)}` : `Day ${dayNumber} of ${medicine.durationDays} · Started ${formatDate(course.startDate)}`}</p>`
        : medicine.trackable
          ? `<form class="medicine-start-form" data-medicine-start="${escapeHtml(medicine.id)}">
              <label class="medicine-field">Course start date<input type="date" name="startDate" value="${localDateString(new Date())}" required></label>
              <label class="medicine-confirm"><input type="checkbox" name="confirmed" required> I have verified this is a current prescription and the start date is correct.</label>
              <button class="button button-primary" type="submit">Start tracking</button>
            </form>`
          : `<p class="medicine-review-note">A schedule could not be generated from this text. Check the original prescription or ask your prescriber/pharmacist; no dose times have been assumed.</p>`;

      return `<article class="medicine-course" data-medicine-id="${escapeHtml(medicine.id)}">
        <div class="medicine-course-heading">
          <div><p class="eyebrow">PRESCRIBED MEDICINE</p><h3>${escapeHtml(medicine.medicineName)}</h3></div>
          <span class="medicine-status ${statusClass}">${courseStatus}</span>
        </div>
        <dl class="medicine-details">
          <div><dt>Dose</dt><dd>${escapeHtml(medicine.dosage || "Not specified in prescription")}</dd></div>
          <div><dt>Directions</dt><dd>${escapeHtml(medicine.instruction)}</dd></div>
          <div><dt>Course length</dt><dd>${medicine.durationDays} days</dd></div>
          <div><dt>Schedule</dt><dd>${escapeHtml(scheduleNote)}</dd></div>
        </dl>
        <p class="medicine-prescription-source">From ${escapeHtml(medicine.prescriptionTitle)} · ${escapeHtml(medicine.prescriptionDate)}${medicine.facility ? ` · ${escapeHtml(medicine.facility)}` : ""}</p>
        ${action}${todaySchedule}
      </article>`;
    }

    function render() {
      if (!container) return;
      if (!medicines.length) {
        container.innerHTML = '<div class="medicine-empty panel">No prescription medicines were found. Add prescription details in Medical records before creating a tracker.</div>';
        return;
      }
      container.innerHTML = `
        <aside class="medicine-safety-note" role="note">
          <strong>Check before starting:</strong> Prescription text may be incomplete or historical. Confirm the prescription, dose, and start date with your clinician or pharmacist. This tracker does not provide medical advice or reminders.
        </aside>
        ${stateError ? `<p class="medicine-storage-error" role="alert">${escapeHtml(stateError)}</p>` : ""}
        <div class="medicine-course-list">${medicines.map(renderMedicine).join("")}</div>`;
    }

    function onSubmit(event) {
      const form = event.target.closest("[data-medicine-start]");
      if (!form) return;
      event.preventDefault();
      const medicine = medicines.find(item => item.id === form.dataset.medicineStart);
      const data = new FormData(form);
      const startDate = data.get("startDate");
      if (!medicine || !startDate || !data.get("confirmed")) return;
      courses[medicine.id] = { startDate, doses: {} };
      save();
      render();
    }

    function onChange(event) {
      const checkbox = event.target.closest("[data-dose-index]");
      if (!checkbox) return;
      const card = checkbox.closest("[data-medicine-id]");
      const course = card && courses[card.dataset.medicineId];
      if (!course) return;
      const today = localDateString(new Date());
      if (!course.doses) course.doses = {};
      if (!course.doses[today]) course.doses[today] = [];
      course.doses[today][Number(checkbox.dataset.doseIndex)] = checkbox.checked;
      save();
      if (stateError) render();
    }

    container.addEventListener("submit", onSubmit);
    container.addEventListener("change", onChange);
    document.addEventListener("visibilitychange", render);

    render();
    return {
      destroy() {
        container.removeEventListener("submit", onSubmit);
        container.removeEventListener("change", onChange);
        document.removeEventListener("visibilitychange", render);
        container.innerHTML = "";
      }
    };
  }

  let instance = null;
  global.SasthoMedicineTracker = {
    init(options) {
      if (instance) instance.destroy();
      instance = createTracker(options || {});
      return instance;
    },
    destroy() {
      if (instance) instance.destroy();
      instance = null;
    }
  };
}(window));
