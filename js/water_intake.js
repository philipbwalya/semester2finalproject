document.addEventListener("DOMContentLoaded", function () {
  const age = document.getElementById("age");
  const weight = document.getElementById("weight");
  const gender = document.getElementById("gender");
  const activity = document.getElementById("activity");
  const climate = document.getElementById("climate");
  const result = document.getElementById("waterResult");
  const calcBtn = document.querySelector(".calc-btn");

  calcBtn.addEventListener("click", function () {
    let w = parseFloat(weight.value);

    if (!w || w <= 0) {
      result.innerHTML = "Please enter a valid weight.";
      return;
    }

    // 1. Base water intake (liters)
    let baseWater = (w * 35) / 1000;

    // 2. Gender
    let genderAdd = 0;
    if (gender.value === "male") genderAdd = 0.5;

    // 3. Activity Level
    let activityAdd = 0;
    if (activity.value === "medium") activityAdd = 0.3;
    if (activity.value === "high") activityAdd = 0.7;

    // 4. Climate
    let climateAdd = 0;
    if (climate.value === "normal") climateAdd = 0.2;
    if (climate.value === "hot") climateAdd = 0.5;

    // Final Result
    let total = baseWater + genderAdd + activityAdd + climateAdd;

    result.innerHTML = `
            <strong>${total.toFixed(2)} Liters/day</strong><br>
            <small>Based on your weight, gender, activity level and climate</small>
        `;
  });
});

function toggleMoreTips() {
  const section = document.getElementById("moreTips");

  if (section.classList.contains("hidden")) {
    section.classList.remove("hidden");
  } else {
    section.classList.add("hidden");
  }
}
