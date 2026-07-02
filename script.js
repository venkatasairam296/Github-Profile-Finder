const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const repos = document.getElementById("repos");
const proDetails = document.getElementById("profile-details");
const loading = document.getElementById("loading");

function showUserNotFound() {
  proDetails.innerHTML = `
    <div class="not-found">
      <h2>User Not Found</h2>
      <p>We couldn't find the GitHub user you're looking for.</p>
    </div>
  `;

  repos.innerHTML = "";
}

function renderRepo({name, description, stargazers_count, forks_count, language}){
  const repoCard = document.createElement("div");
  repoCard.classList.add("repo-card");
  const repoName = document.createElement("h3");
  repoName.classList.add("repo-name");
  repoName.textContent = `📁 ${name}`;
  const desc = document.createElement("p")
  desc.classList.add("repo-desc");
  if(description === null){
    desc.classList.add("hidden");
  }else{
    desc.textContent = `${description}`;
  }

  const repoStatus = document.createElement("div");
  repoStatus.classList.add("repo-status");
  const starCnt = document.createElement("span");
  starCnt.classList.add("star-cnt");
  starCnt.textContent = `⭐ ${stargazers_count}`;
  const forksCnt = document.createElement("span");
  forksCnt.classList.add("forks-cnt");
  forksCnt.textContent = `🍴 ${forks_count}`;
  const lang = document.createElement("span");
  lang.classList.add("language");
  lang.textContent = `[${language}]`;

  repoStatus.append(starCnt, forksCnt, lang);

  repoCard.append(repoName, desc, repoStatus);

  repos.appendChild(repoCard);
}

function repoUI(topRepos){
  topRepos.forEach((repo) => renderRepo(repo));
}

async function renderUI(data){
  try {
    const response = await fetch(`${data.repos_url}`);
    
    if (!response.ok) {
      showUserNotFound();
      loading.textContent = "";
      return;
    }

    const topRepos = await response.json();
    
    proDetails.innerHTML = `
      <div id="profile-info">
        <img src="${data.avatar_url}" alt="This is avatar of user." />

        <div id="profile-cont">
          <p class="name">${data.name ?? data.login}</p>
          <p class="user-name">@${data.login}</p>
          <p class="user-bio">${data.bio ?? "No bio available."}</p>
          </div>
          </div>
      <div id="status-info">
        <span class="repos">Repos: ${topRepos.length}</span>
        <span class="followers">Followers: ${data.followers}</span>
        <span class="following">Following: ${data.following}</span>
      </div>
      <div id="personal-info">    
          <p class="location">📍 ${data.location === null ? "No Location" : data.location}</p>
          <p class="portfolio">🔗 ${data.blog === "" ? "No Portfolio" : data.blog}</p>
          <p class="company">🏢 ${data.company === null ? "No Company" : data.company}</p>
      </div>
    `;

    topRepos.sort((a, b) => b.stargazers_count - a.stargazers_count);

    repoUI(topRepos);
  } catch (error) {
    alert(`${error.message}`);
  }
}

async function profileDetails(userName){
  try {
    proDetails.innerHTML = "";
    repos.innerHTML = "";

    loading.textContent = "Loading....";
    
    const res = await fetch(`https://api.github.com/users/${userName}`);

    if (!res.ok) {
      showUserNotFound();
      loading.textContent = "";
      return;
    }

    const data = await res.json();

    
    loading.textContent = "";
    renderUI(data);

    searchInput.value = "";
  } catch (error) {
    alert(`${error.message}`);
  }
}

searchBtn.addEventListener("click", () => {
  const userName = searchInput.value.trim();

  if(userName === ""){
    alert("Username should not be empty.");
    return;
  }

  profileDetails(userName);
})