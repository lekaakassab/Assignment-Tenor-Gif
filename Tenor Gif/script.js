var button = document.getElementById("searchBtn");

button.addEventListener("click", getGifs);

function getGifs() {
    var word = document.getElementById("wordInput").value;
    var gifBox = document.getElementById("gifBox");

    if (word.trim() === "") {
        alert("Write something first");
        return;
    }

    gifBox.innerHTML = "";

    var apiKey = "LIVDSRZULELA";
    var apiUrl = "https://api.tenor.com/v1/search?q=" + word + "&key=" + apiKey + "&limit=8";

    var xhr = new XMLHttpRequest();
    xhr.open("GET", apiUrl, true);

    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            var info = JSON.parse(xhr.responseText);

            for (var i = 0; i < info.results.length; i++) {
                var imageUrl = info.results[i].media[0].gif.url;

                gifBox.innerHTML +=
                    "<div class='gif-item'>" +
                    "<img src='" + imageUrl + "' alt='gif'>" +
                    "</div>";
            }
        }
    };

    xhr.send();
}