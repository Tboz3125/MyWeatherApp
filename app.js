const API_KEY = '1fccc052cc5e4166af6191151251809'; 
const WEATHER_API_URL = 'https://api.weatherapi.com/v1/current.json';

// Check if user is logged in
function isLoggedIn() {
  return localStorage.getItem('username') !== null;
}

// Show or hide the login/signup and weather sections based on login status
function checkLoginStatus() {
  if (isLoggedIn()) {
    document.getElementById('auth').style.display = 'none';
    document.getElementById('weather-section').style.display = 'block';
  } else {
    document.getElementById('auth').style.display = 'block';
    document.getElementById('weather-section').style.display = 'none';
  }
}

// Toggle between sign-up and login forms
function toggleForms() {
  const signupForm = document.getElementById('signup-form');
  const loginForm = document.getElementById('login-form');
  signupForm.style.display = signupForm.style.display === 'none' ? 'block' : 'none';
  loginForm.style.display = loginForm.style.display === 'none' ? 'block' : 'none';
}

// Sign up user and store data in localStorage
function signup() {
  const username = document.getElementById('signup-username').value.trim();
  const password = document.getElementById('signup-password').value.trim();

  if (username && password) {
    const userData = { username, password };
    localStorage.setItem('user', JSON.stringify(userData)); // Store user data
    alert('Sign-up successful!');
    toggleForms();
  } else {
    alert('Please enter a valid username and password');
  }
}

// Login user and validate credentials
function login() {
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value.trim();

  const savedUser = JSON.parse(localStorage.getItem('user'));

  if (savedUser && savedUser.username === username && savedUser.password === password) {
    localStorage.setItem('username', username); // Save logged-in state
    alert('Login successful!');
    checkLoginStatus();
  } else {
    alert('Invalid username or password');
  }
}

// Log out user
function logout() {
  localStorage.removeItem('username'); // Remove login state
  checkLoginStatus();
}

// Fetch weather for a city
function getWeather() {
  const city = document.getElementById('city').value.trim();
  if (!city) {
    alert('Please enter a city');
    return;
  }

  const url = `${WEATHER_API_URL}?key=${API_KEY}&q=${encodeURIComponent(city)}`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error('City not found');
      }
      return response.json();
    })
    .then(data => {
      const weatherData = `
        <p><strong>City:</strong> ${data.location.name}, ${data.location.country}</p>
        <p><strong>Temperature:</strong> ${data.current.temp_c}°C</p>
        <p><strong>Condition:</strong> ${data.current.condition.text}</p>
        <p><strong>Humidity:</strong> ${data.current.humidity}%</p>
        <p><strong>Wind:</strong> ${data.current.wind_kph} kph</p>
        <img src="https:${data.current.condition.icon}" alt="Weather icon" />
      `;
      document.getElementById('weather-info').innerHTML = weatherData;
    })
    .catch(error => {
      document.getElementById('weather-info').innerHTML = `<p style="color:red;">${error.message}</p>`;
      console.error(error);
    });
}

// Initialize and check login status
checkLoginStatus();
