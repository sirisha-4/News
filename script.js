let apiKey = "7d93f45ec4034e06b59960f394e2be38";

function getNews() {
    let query = document.getElementById("search").value || "india";
    let url = `https://newsapi.org/v2/everything?q=${query}&apiKey=${apiKey}`;
    fetchNews(url);
}

function getCategory(category) {
    let url = `https://newsapi.org/v2/top-headlines?country=in&category=${category}&apiKey=${apiKey}`;
    fetchNews(url);
}

function fetchNews(url) {
    fetch(url)
        .then(res => res.json())
        .then(data => {
            let output = "";
            data.articles.forEach(news => {
                if (news.urlToImage) {
                    output += `
                        <div class="news-card">
                            <img src="${news.urlToImage}">
                            <h3>${news.title}</h3>
                            <p>${news.description || ""}</p>
                            <a href="${news.url}" target="_blank">Read more</a>
                        </div>
                    `;
                }
            });
            document.getElementById("news").innerHTML = output;
        });
}

function toggleDark() {
    document.body.classList.toggle("dark");
}