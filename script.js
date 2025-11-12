const token = "aOGADuDpYoFeSPOCmtsvAFmQWmkbucPI";


const datasetid = "GSOM";          
const locationid = "FIPS:37";       
const datacategoryid = "TEMP";      
const limit = 20;


const params = new URLSearchParams({
  locationid,
  datacategoryid,
  limit
});

const url = `https://corsproxy.io/https://www.ncei.noaa.gov/cdo-web/api/v2/datasets/${datasetid}?${params.toString()}`;

async function fetchData() {
  const loader = document.getElementById("loader");
  const tbody = document.querySelector("#resultsTable tbody");

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: { token }
    });

    if (!response.ok) {
      throw new Error(`Błąd HTTP: ${response.status}`);
    }

    const data = await response.json();
    loader.textContent = "";

   
    const ds = data;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${ds.id || ""}</td>
      <td>${ds.name || ""}</td>
      <td>${ds.mindate || ""}</td>
      <td>${ds.maxdate || ""}</td>
      <td>${ds.datacoverage || ""}</td>
    `;
    tbody.appendChild(row);

  } catch (error) {
    loader.textContent = "Błąd: " + error.message;
  }
}

fetchData();
