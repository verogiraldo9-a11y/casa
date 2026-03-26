const door = document.getElementById("door");
const person = document.getElementById("person");
const message = document.getElementById("message");
const music = document.getElementById("music");
const light = document.getElementById("light");

door.addEventListener("click", () => {
    door.classList.add("open");
    person.classList.add("enter");

    light.style.opacity = "1";

    // Música
    music.src += "&autoplay=1&mute=0";

    setTimeout(() => {
        message.classList.add("show");
    }, 2200);
});

/* estrellas */
for (let i = 0; i < 80; i++) {
    let star = document.createElement("div");
    star.classList.add("star");
    star.style.top = Math.random() * 100 + "%";
    star.style.left = Math.random() * 100 + "%";
    document.body.appendChild(star);
}
