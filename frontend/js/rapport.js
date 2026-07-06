async function getRapports() {
    const response = await fetch("http://localhost:3001/api/rapports");

    const data = await response.json();

    console.log(data);

    const tbody = document.getElementById("table-rapports");

    tbody.innerHTML = data.map(r => `
        <tr>
            <td>${r.titre}</td>
            <td>${r.description}</td>
            <td>${r.quartier_id}</td>
        </tr>
    `).join("");
}

getRapports();