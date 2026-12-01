// Fetch public GitHub profile information and display it on the About page.
const githubStatus = document.querySelector('#github-status');
const githubDetails = document.querySelector('#github-details');
const githubRefresh = document.querySelector('#github-refresh');
let githubLoading = false;

async function loadGitHubProfile() {
  if (githubLoading) return;
  githubLoading = true;
  githubStatus.textContent = 'Loading GitHub profile...';
  githubDetails.hidden = true;
  try {
    const response = await fetch('https://api.github.com/users/AbderrachidElhimeur');
    if (!response.ok) {
      throw new Error('GitHub request failed: ' + response.status);
    }
    const profile = await response.json();
    if (!profile.login || typeof profile.public_repos !== 'number' ||
        typeof profile.followers !== 'number') {
      throw new Error('Unexpected profile data');
    }
    document.querySelector('#github-name').textContent = profile.name || profile.login;
    document.querySelector('#github-login').textContent = '@' + profile.login;
    document.querySelector('#github-repos').textContent = profile.public_repos;
    document.querySelector('#github-followers').textContent = profile.followers;
    githubDetails.hidden = false;
    githubStatus.textContent = 'Live GitHub profile loaded.';
  } catch (error) {
    githubStatus.textContent = 'Unable to load the GitHub profile right now. Please try refreshing the profile or use the profile link below.';
  } finally {
    githubLoading = false;
  }
}

githubRefresh.addEventListener('click', loadGitHubProfile);
loadGitHubProfile();
