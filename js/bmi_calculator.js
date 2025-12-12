// Elements
const ageEl = document.getElementById("age");
const weightEl = document.getElementById("weight");
const heightEl = document.getElementById("height");
const calcBtn = document.getElementById("calcBtn");
const clearBtn = document.getElementById("clearBtn");
const bmiValueEl = document.getElementById("bmiValue");
const catWrap = document.getElementById("catWrap");
const extraNote = document.getElementById("extraNote");

function resetResult() {
  bmiValueEl.textContent = "—";
  catWrap.innerHTML = "";
  extraNote.textContent =
    "Enter your details and click Calculate BMI to see results.";
  clearBtn.style.display = "none";
}

function showCategoryBadge(text, cls) {
  catWrap.innerHTML = `<span class="bmi-category ${cls}">${text}</span>`;
}

function classifyAdultBMI(bmi) {
  // Uses the WHO table supplied
  if (bmi < 16) return { label: "Severe Thinness", cls: "cat-under" };
  if (bmi >= 16 && bmi < 17)
    return { label: "Moderate Thinness", cls: "cat-under" };
  if (bmi >= 17 && bmi < 18.5)
    return { label: "Mild Thinness", cls: "cat-under" };
  if (bmi >= 18.5 && bmi < 25) return { label: "Normal", cls: "cat-normal" };
  if (bmi >= 25 && bmi < 30) return { label: "Overweight", cls: "cat-over" };
  if (bmi >= 30 && bmi < 35)
    return { label: "Obese Class I", cls: "cat-obese" };
  if (bmi >= 35 && bmi < 40)
    return { label: "Obese Class II", cls: "cat-obese" };
  return { label: "Obese Class III", cls: "cat-obese" };
}

calcBtn.addEventListener("click", () => {
  const age = parseFloat(ageEl.value);
  const weight = parseFloat(weightEl.value);
  const heightCm = parseFloat(heightEl.value);

  // Basic validation
  if (!age || age < 2 || age > 120) {
    alert("Please enter a valid age (2 - 120).");
    ageEl.focus();
    return;
  }
  if (!weight || weight <= 0) {
    alert("Please enter a valid weight (kg).");
    weightEl.focus();
    return;
  }
  if (!heightCm || heightCm <= 0) {
    alert("Please enter a valid height (cm).");
    heightEl.focus();
    return;
  }

  // Calculate BMI
  const heightM = heightCm / 100;
  const bmi = +(weight / (heightM * heightM)).toFixed(1);
  bmiValueEl.textContent = `BMI = ${bmi}`;

  // Behavior for children/teens
  if (age < 20) {
    // Option A approach: show BMI and explain percentiles required
    catWrap.innerHTML = ""; // no single category shown
    extraNote.innerHTML = `
          This result is for age < 20. BMI interpretation for children and teens (ages 2–19)
          uses percentile charts (CDC). Please consult a health professional for an accurate
          assessment. <br><br>
          <strong>Your BMI value:</strong> ${bmi}
        `;
  } else {
    // Adult classification using WHO table
    const cls = classifyAdultBMI(bmi);
    showCategoryBadge(cls.label, cls.cls);

    // provide a helpful extra note including healthy range & simple guidance
    extraNote.innerHTML = `
          <strong>Interpretation:</strong> ${cls.label}. <br>
          Healthy adult BMI range is 18.5 – 25 kg/m². Use this information as a guide — for
          personalised advice, consult a healthcare professional.
        `;
  }

  clearBtn.style.display = "inline-block";
});

clearBtn.addEventListener("click", () => {
  ageEl.value = "";
  weightEl.value = "";
  heightEl.value = "";
  resetResult();
});

// init
resetResult();
function toggleMenu() {
  let menu = document.getElementById("menuLinks");
  menu.style.display = menu.style.display === "flex" ? "none" : "flex";
}
