const API_URL = "http://localhost:3000";

let submissions = [];

document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const area = document.getElementById("area").value;
  const challenge = document.getElementById("challenge").value;
  const solution = document.getElementById("solution").value;

  if (!name || !area || !challenge || !solution) {
    alert("Please fill in all fields");
    return;
  }

  const newSubmission = {
    id: submissions.length + 1,
    name: name,
    area: area,
    challenge: challenge,
    solution: solution,
  };

  console.log("Submitting:", newSubmission);

  submissions.push(newSubmission);
  console.log("Total submissions in array:", submissions.length);

  submissions.forEach((sub, index) => {
    console.log(`Submission ${index + 1}: ${sub.name} from ${sub.area}`);
  });

  const namesOnly = submissions.map((sub) => sub.name);
  console.log("All submitter names:", namesOnly);

  fetch(`${API_URL}/submissions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newSubmission),
  })
    .then((response) => response.json())
    .then((data) => {
      alert("✅ Saved! Array now has " + submissions.length + " submissions");
      document.querySelector("form").reset();

      const recentSubs = submissions.filter((sub) => {
        return (
          new Date(sub.timestamp) > new Date(Date.now() - 24 * 60 * 60 * 1000)
        );
      });
      console.log("Submissions from last 24 hours:", recentSubs.length);
    })
    .catch((error) => {
      alert(" Error: " + error.message);
    });
});

document.querySelector(".problems").addEventListener("click", function (e) {
  if (e.target.closest(".problems div")) {
    const div = e.target.closest(".problems div");
    div.style.backgroundColor = "#e6f7ff";
    setTimeout(() => (div.style.backgroundColor = ""), 300);

    console.log("Current submissions count:", submissions.length);
  }
});

document.addEventListener("DOMContentLoaded", function () {
  fetch(`${API_URL}/submissions`)
    .then((response) => response.json())
    .then((data) => {
      submissions = data;
      submissions.forEach((sub, index) => {
        console.log(`Loaded submission ${index + 1}: ${sub.name}`);
      });
    });
});
