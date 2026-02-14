// Age Category Checker
function checkAgeCategory(age) {
  if (age < 0) {
    return "Invalid age";
  } else if (age <= 12) {
    return "Child";
  } else if (age <= 17) {
    return "Teenager";
  } else {
    return "Adult";
  }
}
console.log(checkAgeCategory(10));
