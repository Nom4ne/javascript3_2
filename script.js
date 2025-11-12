const token = "aOGADuDpYoFeSPOCmtsvAFmQWmkbucPI";
const url = "https://corsproxy.io/https://www.ncei.noaa.gov/cdo-web/api/v2/stations";

async function fetchStations() {
  const loader = document.getElementById("loader");
  const tbody = document.querySelector("#stationsTable tbody");

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        token: token
      }
    });

    if (!response.ok) {
      throw new Error(`Błąd HTTP: ${response.status}`);
    }

    const data = await response.json();
    const stations = data.results || [];

    loader.textContent = "";

    stations.forEach(station => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${station.id || ""}</td>
        <td>${station.name || ""}</td>
        <td>${station.latitude || ""}</td>
        <td>${station.longitude || ""}</td>
      `;
      tbody.appendChild(row);
    });
  } catch (error) {
    loader.textContent = "Błąd: " + error.message;
  }
}

fetchStations();
