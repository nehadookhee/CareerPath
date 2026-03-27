/* Jobs API */

function loadJobs() {
  fetch('jobs.json')
    .then(response => response.json())
    .then(data => {

      const container = document.getElementById("jobs-list");

      data.forEach(job => {
        const jobCard = document.createElement("div");
        jobCard.classList.add("job-card");

        jobCard.innerHTML = `
          <div class="job-info">
              <h3>${job.title}</h3>
              <p>${job.description}</p>
          </div>
          <button class="btn-learn">Learn More</button>
        `;

        container.appendChild(jobCard); // ✅ FIXED
      });

    });
}

/* Contact Us API */

const messages = [];

document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const firstName = document.getElementById("first-name").value;
  const lastName = document.getElementById("last-name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const message = document.getElementById("message").value;

  const newMessage = {
    firstName: firstName,
    lastName: lastName,
    email: email,
    phone: phone,
    message: message
  };

  messages.push(newMessage);

  document.getElementById("success-msg").style.display = "block";

  document.getElementById("contact-form").reset();
});