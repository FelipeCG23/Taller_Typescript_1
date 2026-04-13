import { series } from "./data.js";
import { Serie } from "./Serie.js";
const tableBody = document.getElementById("series-table-body");
const averageSeasonsElement = document.getElementById("average-seasons");
const listView = document.getElementById("list-view");
const detailView = document.getElementById("detail-view");
const detailName = document.getElementById("detail-name");
const detailChannel = document.getElementById("detail-channel");
const detailSeasons = document.getElementById("detail-seasons");
const detailDescription = document.getElementById("detail-description");
const detailWebPage = document.getElementById("detail-webpage");
const detailImage = document.getElementById("detail-image");
const backButton = document.getElementById("back-button");
function renderSerieRow(serie) {
    return `
    <tr>
      <th scope="row">${serie.id}</th>
      <td><a href="#serie-${serie.id}" data-serie-id="${serie.id}">${serie.name}</a></td>
      <td>${serie.channel}</td>
      <td>${serie.seasons}</td>
    </tr>
  `;
}
function calculateAverageSeasons(data) {
    const totalSeasons = data.reduce((sum, serie) => sum + serie.seasons, 0);
    return totalSeasons / data.length;
}
function showListView() {
    if (listView instanceof HTMLElement) {
        listView.classList.remove("d-none");
    }
    if (detailView instanceof HTMLElement) {
        detailView.classList.add("d-none");
    }
}
function showDetailView(serie) {
    if (!(detailName instanceof HTMLHeadingElement) ||
        !(detailChannel instanceof HTMLSpanElement) ||
        !(detailSeasons instanceof HTMLSpanElement) ||
        !(detailDescription instanceof HTMLSpanElement) ||
        !(detailWebPage instanceof HTMLAnchorElement) ||
        !(detailImage instanceof HTMLImageElement)) {
        return;
    }
    detailName.textContent = serie.name;
    detailChannel.textContent = serie.channel;
    detailSeasons.textContent = `${serie.seasons}`;
    detailDescription.textContent = serie.description;
    detailWebPage.textContent = serie.webPage;
    detailWebPage.href = serie.webPage;
    detailImage.src = serie.image;
    detailImage.alt = serie.name;
    if (listView instanceof HTMLElement) {
        listView.classList.add("d-none");
    }
    if (detailView instanceof HTMLElement) {
        detailView.classList.remove("d-none");
    }
}
function findSerieFromHash() {
    const match = window.location.hash.match(/^#serie-(\d+)$/);
    if (!match) {
        return undefined;
    }
    return series.find((serie) => serie.id === Number(match[1]));
}
function syncViewWithHash() {
    const selectedSerie = findSerieFromHash();
    if (selectedSerie) {
        showDetailView(selectedSerie);
        return;
    }
    showListView();
}
if (tableBody instanceof HTMLTableSectionElement) {
    tableBody.innerHTML = series.map(renderSerieRow).join("");
    tableBody.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) {
            return;
        }
        const link = target.closest("a[data-serie-id]");
        if (!(link instanceof HTMLAnchorElement)) {
            return;
        }
        event.preventDefault();
        window.location.hash = `serie-${link.dataset.serieId}`;
    });
}
if (averageSeasonsElement instanceof HTMLParagraphElement) {
    averageSeasonsElement.textContent = `Seasons average: ${calculateAverageSeasons(series)}`;
}
if (backButton instanceof HTMLButtonElement) {
    backButton.addEventListener("click", () => {
        window.location.hash = "";
    });
}
window.addEventListener("hashchange", syncViewWithHash);
syncViewWithHash();
//# sourceMappingURL=main.js.map