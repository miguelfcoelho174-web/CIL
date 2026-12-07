
// =================================
// CIL - LEVEL SEARCH AND SORT
// =================================

const searchInput = document.getElementById("level-search");
const levelList = document.querySelector(".level-list");
const resultCounter = document.getElementById("result-counter");
const sortSelect = document.getElementById("level-sort");

const levelEntries = Array.from(
    document.querySelectorAll(".level-entry")
);


// EMPTY RESULTS MESSAGE

const emptyMessage = document.createElement("div");

emptyMessage.className = "empty-results";

emptyMessage.innerHTML = `
    <h3>No levels found</h3>
    <p>Try searching for another level or creator.</p>
`;

emptyMessage.style.display = "none";

levelList.appendChild(emptyMessage);


// SEARCH FUNCTION

function searchLevels() {

    const searchText = searchInput.value.trim().toLowerCase();

    let visibleLevels = 0;

    levelEntries.forEach(level => {

        const levelName = level.querySelector("h3").textContent.toLowerCase();

        const creatorName = level.querySelector(".level-information p").textContent.toLowerCase();

        const matches =
            levelName.includes(searchText) ||
            creatorName.includes(searchText);

        level.style.display = matches ? "flex" : "none";

        if (matches) {
            visibleLevels++;
        }

    });

    resultCounter.textContent = visibleLevels + " results";

    emptyMessage.style.display =
        visibleLevels === 0 ? "block" : "none";

}


// SORT FUNCTION

function sortLevels() {

    const direction = sortSelect.value;

    const sortedLevels = [...levelEntries].sort((a, b) => {

        const positionA = parseInt(
            a.querySelector(".level-position").textContent.replace("#", "")
        );

        const positionB = parseInt(
            b.querySelector(".level-position").textContent.replace("#", "")
        );

        if (direction === "ascending") {
            return positionA - positionB;
        }

        return positionB - positionA;

    });

    sortedLevels.forEach(level => {
        levelList.appendChild(level);
    });

    levelList.appendChild(emptyMessage);

}


// EVENT LISTENERS

searchInput.addEventListener("input", searchLevels);

sortSelect.addEventListener("change", sortLevels);
