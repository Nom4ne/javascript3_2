
const token = "aOGADuDpYoFeSPOCmtsvAFmQWmkbucPI";

document.getElementById("queryForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const datasetid = document.getElementById("datasetid").value.trim();
  const locationid = document.getElementById("locationid").value.trim();
  const startdate = document.getElementById("startdate").value.trim();
  const enddate = document.getElementById("enddate").value.trim();
  const limit = document.getElementById("limit").value.trim();

  const loader = document.getElementById("loader");
  const tbody = document.querySelector("#resultsTable tbody");
  tbody.innerHTML = "";
  loader.textContent = "Ładowanie danych...";

  
  const params = new URLSearchParams({
    datasetid,
    locationid,
    startdate,
    enddate,
    limit
  });

  const url = `https://corsproxy.io/https://www.ncei.noaa.gov/cdo-web/api/v2/data?${params.toString()}`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: { token }
    });

    if (!response.ok) {
      throw new Error(`Błąd HTTP: ${response.status}`);
    }

    const data = await response.json();
    const results = data.results || [];
    loader.textContent = "";

    if (results.length === 0) {
      loader.textContent = "Brak danych dla podanych parametrów.";
      return;
    }

    results.forEach(record => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${record.date ? record.date.slice(0, 10) : ""}</td>
        <td>${record.station || ""}</td>
        <td>${record.datatype || ""}</td>
        <td>${record.value ?? ""}</td>
      `;
      tbody.appendChild(row);
    });

  } catch (error) {
    loader.textContent = "Błąd: " + error.message;
  }
});
