# GitHub Profile Finder

A responsive GitHub Profile Finder built with HTML, CSS, and JavaScript as part of my MERN stack learning journey.

This project allows users to search for a GitHub username and view the profile details, top repositories, and account stats in a clean card-based layout.

## Project Overview

The app fetches live data from the GitHub API and presents it in a visually organized profile view. It shows user information such as avatar, name, bio, followers, following, location, company, portfolio, and repositories.

## Features

- Search GitHub users by username
- Display profile avatar, name, bio, and username
- Show followers, following, and repository count
- List top repositories with stars, forks, and language
- Loading state while fetching data
- User-not-found handling
- Responsive layout for desktop and mobile
- Clean dark UI with modern card styling

## Tech Stack

- HTML5
- CSS3
- JavaScript
- GitHub API

## How It Works

- The user enters a GitHub username.
- JavaScript sends a `fetch()` request to the GitHub API.
- The profile data is displayed in the main profile card.
- The app fetches repository data from the user’s `repos_url`.
- Repositories are sorted by stars and rendered as cards.
- If the username is invalid, a friendly not-found message is shown.

## Screenshots

### Search View

![GitHub Profile Finder Screenshot 1](screenshots/github-profile-1.png)

### Profile Details View

![GitHub Profile Finder Screenshot 2](screenshots/github-profile-2.png)

### User Not Found View

![GitHub Profile Finder Screenshot 3](screenshots/github-profile-3.png)

## Project Structure

```text
Github Profile Finder/
├── index.html
├── script.js
├── style.css
├── README.md
├── projectdetails.md
└── screenshots/
    ├── github-profile-1.png
    ├── github-profile-2.png
    └── github-profile-3.png
```

## How to Run Locally

1. Open the `Github Profile Finder` folder in VS Code.
2. Open `index.html` in your browser.
3. Optional: Use Live Server for a smoother development experience.

## What I Learned

- How to work with the GitHub API
- How to fetch and render profile data dynamically
- How to sort repositories by stars
- How to build responsive profile and repository cards
- How to handle loading and empty states
- How to improve user experience with clear error messages

## Future Improvements

- Add search history
- Add filters for repositories
- Add dark/light theme toggle
- Add tabs for followers and following
- Add pagination for large repository lists

## Learning Journey

This project is part of my MERN stack learning journey, where I build and share small projects consistently to improve my frontend development skills, API handling, and JavaScript confidence.
