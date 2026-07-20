// public/dashboard_project.js
// this allows to runs the browser. it talks to my express api to load and add tasks
// and updates the page.

// grab the elements from the page
const greetingBanner = document.getElementById('greeting');
const itemsContainer = document.getElementById('items');
const loading = document.getElementById('loading');
const errorBox = document.getElementById('error');
const form = document.getElementById('item-form');
const nameInput = document.getElementById('item-name');
const noteInput = document.getElementById('item-note');

// profile card stuff from my earlier project
const profileForm = document.getElementById('profile-form');
const displayName = document.getElementById('display-name');
const displayEmail = document.getElementById('display-email');
const badgeStripe = document.getElementById('badge-stripe');
const avatar = document.getElementById('avatar');

// little helpers

// show or hide the loading text
function setLoading(isLoading) {
  loading.style.display = isLoading ? 'block' : 'none';
}

// show an error to the user
function showError(message) {
  errorBox.textContent = message;
  errorBox.style.display = 'block';
}

// hide the error
function clearError() {
  errorBox.style.display = 'none';
}

// make one task card
function makeCard(item) {
  const card = document.createElement('div');
  card.className = 'item-card';
  card.innerHTML = `
    <h3>${item.name}</h3>
    <p>${item.note || ''}</p>
  `;
  return card;
}

// draw all the tasks on the page
function renderItems(list) {
  itemsContainer.innerHTML = ''; // clear it out first
  list.forEach(item => {
    itemsContainer.appendChild(makeCard(item));
  });
}

// talking to the api 

// get the greeting from my env variable route and put it in the banner
async function loadGreeting() {
  try {
    const res = await fetch('/api/config');
    const data = await res.json();
    greetingBanner.textContent = data.greeting;
  } catch (err) {
    // not a big deal if this fails, just log it
    console.log('Could not load greeting', err);
  }
}

// load all my tasks from the back end
async function loadItems() {
  clearError();
  setLoading(true);
  try {
    const res = await fetch('/api/items');
    if (!res.ok) {
      throw new Error('Server responded with an error');
    }
    const data = await res.json();
    renderItems(data);
  } catch (err) {
    showError('Could not load tasks. Please try again later.');
    console.log(err);
  } finally {
    // hide the loading text no matter what
    setLoading(false);
  }
}

// send a new task to the back end with a post
async function addItem(name, note) {
  clearError();
  try {
    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, note }),
    });
    if (!res.ok) {
      throw new Error('Could not add task');
    }
    // reload so the new card shows up
    await loadItems();
  } catch (err) {
    showError('Something went wrong adding your task.');
    console.log(err);
  }
}


// events 

// add task form
form.addEventListener('submit', event => {
  event.preventDefault(); // stop the page from reloading
  const name = nameInput.value.trim();
  const note = noteInput.value.trim();
  if (!name) {
    showError('Please enter a task name.');
    return;
  }
  addItem(name, note);
  form.reset();
});

// profile card form includes name, email, and favorite color
profileForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('profile-name').value.trim();
  const email = document.getElementById('profile-email').value.trim();
  const color = document.getElementById('profile-color').value.trim();

  // quick check for a name and a real looking email
  if (!name || !email.includes('@')) {
    showError('Please enter a valid name and email.');
    return;
  }
  clearError();

  displayName.textContent = name;
  displayEmail.textContent = email;
  avatar.textContent = name.charAt(0).toUpperCase(); // first letter for the avatar

  // use the favorite color on the badge, but only if its a real color
  const test = new Option().style;
  test.color = color;
  if (test.color !== '') {
    badgeStripe.style.background = color;
    avatar.style.background = color;
  }
});

// run this when the page loads 
loadGreeting();
loadItems();