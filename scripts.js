function showAkanName() {
  let dayInput = document.getElementById("day");
  let monthInput = document.getElementById("month");
  let yearInput = document.getElementById("year");
  let genderInput = document.querySelector('input[name="gender"]:checked');

  if (!dayInput || !monthInput || !yearInput) {
    alert("Check that your input fields have the correct IDs: day, month, year");
    return;
  }

  let day = parseInt(dayInput.value);
  let month = parseInt(monthInput.value);
  let year = parseInt(yearInput.value);
  let gender = genderInput ? genderInput.value : null;

  if (!gender) {
    alert("Please select a gender");
    return;
  }

  let akanName = getAkanName(day, month, year, gender);
  document.getElementById("result").innerText = "Your Akan name is: " + akanName;
}