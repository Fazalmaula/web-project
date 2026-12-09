const username = "fazalmaula";

// Fetch GitHub profile
fetch(`https://api.github.com/users/${username}`)
    .then(response => response.json())
    .then(user => {

        document.getElementById("avatar").src = user.avatar_url;

        document.getElementById("name").textContent =
            user.name || user.login;

        document.getElementById("username").textContent =
            "@" + user.login;

        document.getElementById("bio").textContent =
            user.bio || "No bio available";

        document.getElementById("followers").textContent =
            user.followers + " Followers";

        document.getElementById("following").textContent =
            user.following + " Following";

        document.getElementById("repos-count").textContent =
            user.public_repos + " Repositories";

        document.getElementById("github-link").href =
            user.html_url;

    })
    .catch(error => console.log("Profile Error:", error));


// Fetch GitHub repositories
fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`)
    .then(response => response.json())
    .then(repos => {

        const container = document.getElementById("repositories");

        container.innerHTML = "";

        repos.forEach(repo => {

            const div = document.createElement("div");

            div.className = "repo";

            div.innerHTML = `
                <h3>${repo.name}</h3>

                <p>${repo.description || "No description available"}</p>

                <p>Language: ${repo.language || "Not specified"}</p>

                <p>⭐ ${repo.stargazers_count} Stars</p>

                <a href="${repo.html_url}" target="_blank">
                    View Repository →
                </a>
            `;

            container.appendChild(div);

        });

    })
    .catch(error => {
        document.getElementById("repositories").textContent =
            "Unable to load repositories.";
        console.log("Repository Error:", error);
    });