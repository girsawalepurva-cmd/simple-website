function generatePlan() {
  let subjects = document.getElementById("subjects").value.split(",");
  let hours = document.getElementById("hours").value;

  let perSubject = (hours / subjects.length).toFixed(1);
  let result = "<h3>Your Study Plan</h3>";

  subjects.forEach(sub => {
    result += `<p>${sub.trim()} : ${perSubject} hours</p>`;
  });

  document.getElementById("output").innerHTML = result;
}