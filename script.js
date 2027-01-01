const doc = document;

const highlightBar = doc.querySelector(".highlight-bar");
const highlightBarText = highlightBar.querySelector("p");
const sourceNames = Array.from(doc.querySelectorAll(".source-name"));
let availableSourceNames = Array.from(doc.querySelectorAll(".source-name"));

while (highlightBarText.getBoundingClientRect().width < 1000) {
    if (availableSourceNames.length === 0) {
        availableSourceNames = Array.from(doc.querySelectorAll(".source-name")); 
    };
    const name = Math.floor(Math.random() * availableSourceNames.length);
    const text = availableSourceNames[name].innerText;
    highlightBarText.innerHTML = highlightBarText.innerText + text + " /&nbsp;";
    availableSourceNames.splice(name, 1);
};

/* ------------------------------- link hover ------------------------------- */

const links = Array.from(doc.querySelectorAll("a"));
let clientX;

function setClientX(e) {
    clientX = e.clientX;
}

doc.addEventListener("mousemove", e => {
    setClientX(e);
});

links.forEach(link => {
    link.addEventListener("mousemove", e => {
        const target = e.target;
        const width = target.getBoundingClientRect().width;
        const targetX = target.getBoundingClientRect().x;
        const relativeEnterPos = Math.round((clientX - targetX) / width * 100);
        link.style.setProperty("--position", `${relativeEnterPos}%`);
    });
});