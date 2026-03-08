const searchBtn = document.getElementById("searchBtn");
const wordInput = document.getElementById("wordInput");
const gifBox = document.getElementById("gifBox");

searchBtn.addEventListener("click", getGifs);

function getGifs() {
    const word = wordInput.value.trim();

    if (word === "") {
        alert("Please type a word");
        return;
    }

    gifBox.innerHTML = "";

    const apiKey = "LIVDSRZULELA";
    const url = `https://api.tenor.com/v1/search?q=${encodeURIComponent(word)}&key=${apiKey}&limit=8`;

    const request = new XMLHttpRequest();
    request.open("GET", url, true);

    request.onreadystatechange = function () {
        if (request.readyState === 4) {
            if (request.status === 200) {
                const data = JSON.parse(request.responseText);
                const results = data.results;

                for (let i = 0; i < results.length; i++) {
                    const gifUrl = results[i].media[0].gif.url;

                    gifBox.innerHTML += `
                        <div class="gif-item">
                            <img src="${gifUrl}" alt="gif image">
                        </div>
                    `;
                }
            } else {
                gifBox.innerHTML = "<p>Something went wrong</p>";
            }
        }
    };

    request.send();
}