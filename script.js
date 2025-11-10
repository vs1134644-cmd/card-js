// Array of user data
const users = [
  {
    name: "CodingLab",
    role: "YouTuber & Blogger",
    photo: "https://cdn.pixabay.com/photo/2025/07/31/20/00/woman-9747618_1280.jpg",
    stats: ["60.4k", "20k", "12.4k"]
  },
  {
    name: "TechGuru",
    role: "Developer & Mentor",
    photo: "https://cdn.pixabay.com/photo/2023/10/24/14/59/woman-8338390_1280.jpg",
    stats: ["60.4k", "20k", "12.4k"]
  },
  {
    name: "CodeMaster",
    role: "Designer & Teacher",
    photo: "https://cdn.pixabay.com/photo/2021/04/17/18/26/woman-6186493_1280.jpg",
    stats: ["45.2k", "18k", "10.1k"]
  },
  {
    name: "DevQueen",
    role: "Frontend Engineer",
    photo: "https://cdn.pixabay.com/photo/2023/12/04/17/16/woman-8429860_1280.jpg",
    stats: ["50.1k", "15k", "8.5k"]
  }
];

// Select container
const container = document.getElementById("cardContainer");

// Generate cards dynamically
users.forEach(user => {
  const card = document.createElement("div");
  card.classList.add("profile-card");
  card.innerHTML = `
    <div class="cover"></div>
    <div class="profile-img">
      <img src="${user.photo}" alt="${user.name}">
    </div>
    <h2>${user.name}</h2>
    <p>${user.role}</p>
    <div class="social-links">
      <a href="#"><i class="fab fa-facebook-f"></i></a>
      <a href="#"><i class="fab fa-twitter"></i></a>
      <a href="#"><i class="fab fa-instagram"></i></a>
      <a href="#"><i class="fab fa-youtube"></i></a>
      
      
    </div>
    <div class="buttons">
      <button class="subscribe">Subscribe</button>
      <button class="message">Massage</button>
    </div>
    <div class="stats">
      <span>${user.stats[0]}</span>
      <span>${user.stats[1]}</span>
      <span>${user.stats[2]}</span>
    </div>
  `;
  container.appendChild(card);
});

