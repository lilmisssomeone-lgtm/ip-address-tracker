const apiKey = 'at_w3K9bkzd7pxnsXdLZ8WzYASHVnf4z';

// Select all the elements we need to change
const ipDisplay = document.getElementById('ip-display');
const locationDisplay = document.getElementById('location-display');
const timezoneDisplay = document.getElementById('timezone-display');
const ispDisplay = document.getElementById('isp-display');
const searchInput = document.getElementById('search-input');
const searchForm = document.getElementById('search-form');

// 1. Initialize Map with a placeholder (0,0)
const map = L.map('map').setView([0, 0], 13);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
}).addTo(map);

const myIcon = L.icon({
    iconUrl: './images/icon-location.svg',
    iconSize: [46, 56],
    iconAnchor: [23, 56],
});
const marker = L.marker([0, 0], {icon: myIcon}).addTo(map);

// 2. The main function to get data
async function getIPData(query = '') {
  try {
    // If query is empty, it gets the user's current IP
    const response = await fetch(`https://geo.ipify.org/api/v2/country,city?apiKey=${apiKey}&ipAddress=${query}&domain=${query}`);
    const data = await response.json();

    // 3. Update the text on the screen
    ipDisplay.innerText = data.ip;
    locationDisplay.innerText = `${data.location.city}, ${data.location.region} ${data.location.postalCode}`;
    timezoneDisplay.innerText = `UTC ${data.location.timezone}`;
    ispDisplay.innerText = data.isp;

    // 4. Update the Map position
    const { lat, lng } = data.location;
    map.setView([lat, lng], 13);
    marker.setLatLng([lat, lng]);

  } catch (error) {
    alert("Oops! Make sure you entered a valid IP address or domain.");
    console.error(error);
  }
}

// 5. Run when user clicks search button
searchForm.addEventListener('submit', (e) => {
  e.preventDefault(); 
  getIPData(searchInput.value);
});

// 6. Run on initial page load
getIPData();