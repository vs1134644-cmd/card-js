const profiles = [
  {
    name: "TechGuru",
    role: "Developer & Mentor",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
    stats: ["60.4k","20k","12.4k"]
  },
  {
    name: "DesignPro",
    role: "UI/UX Designer",
    avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=400&auto=format&fit=crop",
    stats: ["45.1k","18k","9.2k"]
  },
  {
    name: "CodeMaster",
    role: "Full Stack Developer",
    avatar: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=400&auto=format&fit=crop",
    stats: ["72.3k","30k","15.8k"]
  },
  {
    name: "PhotoQueen",
    role: "Photographer",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop",
    stats: ["25k","10k","8.9k"]
  },
  {
    name: "MusicMan",
    role: "Singer & Composer",
    avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=400&auto=format&fit=crop",
    stats: ["38k","15k","11.2k"]
  },
  {
    name: "FoodieGirl",
    role: "Chef & Blogger",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop",
    stats: ["58.2k","21k","17.5k"]
  }
];

// brand color icons
const icons = {
  facebook: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/facebook.svg",
  twitter: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/twitter.svg",
  instagram: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/instagram.svg",
  youtube: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/youtube.svg"
};

// social colors
const colors = {
  facebook: "#1877F2",
  twitter: "#1DA1F2",
  instagram: "#E1306C",
  youtube: "#FF0000"
};

function createCard(profile){
  return `
  <div class="card">
    <div class="card__top">
      <div class="avatar" style="background-image:url('${profile.avatar}')"></div>
    </div>
    <div class="card__body">
      <h2 class="name">${profile.name}</h2>
      <div class="role">${profile.role}</div>
      <div class="socials">
        ${Object.keys(icons).map(key => `
          <a href="#" style="background:${colors[key]}">
            <img src="${icons[key]}" style="filter:invert(1)">
          </a>
        `).join("")}
      </div>
      <div class="actions">
        <button class="btn btn--primary">Subscribe</button>
        <button class="btn btn--ghost">Message</button>
      </div>
    </div>
    <div class="stats">
      <div class="stat"><strong>${profile.stats[0]}</strong>Subscribers</div>
      <div class="stat"><strong>${profile.stats[1]}</strong>Followers</div>
      <div class="stat"><strong>${profile.stats[2]}</strong>Likes</div>
    </div>
  </div>`;
}

document.getElementById("cardContainer").innerHTML = profiles.map(createCard).join("");