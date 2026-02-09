const home = document.getElementById("home")
const main = document.getElementById("main")
const classStory = document.getElementsByClassName("story")
const create = document.getElementById("create")
const news = document.getElementById("new")

async function getData() {
    if (localStorage.getItem("data")) {
        // localStorage.clear()
        createHome(JSON.parse(localStorage.getItem("data")))
        console.log("hi");
    } else {
        const url = "https://gnews.io/api/v4/top-headlines?category=general&lang=he&country=il&max=10&apikey=b22df7e3417be4880f45fcf8fdd63827";
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }
            const result = await response.json();
            localStorage.setItem("data", JSON.stringify(result.articles));
            createHome(result.articles)
        } catch (error) {
            console.error(error.message);
        }
    }
}


function createHome(data) {
    data.forEach(story => {
        let element = document.createElement("div")
        element.innerHTML = `
        <div class="square">
        <h4>${story.source.name}</h4>
        <img src="${story.image}" alt="">
        <h3>${story.title}</h3>
        <p>${story.description}</p>
        </div>`
        element.addEventListener("click", () => {
            let storyc = document.createElement("div")
            storyc.innerHTML = `
            <div class="story">
            <img src="${story.image}" alt="">
            <h3>${story.title}</h3>
            <p>${story.content}</p>
            </div>`
            main.appendChild(storyc)
            home.style.display = "none"
        })
        home.appendChild(element)
    });
}

getData()

function gohome() {
    home.style.display = "grid"
    create.style.display = "none"
    if (classStory[0]) {
        classStory[0].remove()
    }
}

function gostory() {
    home.style.display = "none"
    create.style.display = "flex"
    if (classStory[0]) {
        classStory[0].remove()
    }

}


news.addEventListener("submit", (event) => {
    event.preventDefault();
    let data = JSON.parse(localStorage.getItem("data"));
    let n= Object.fromEntries(new FormData(news).entries())
    n.source = {"name":n.name}
    data.push(n)
    localStorage.setItem("data", JSON.stringify(data))
    window.location.reload()
})