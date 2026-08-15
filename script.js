const joinUrl = [
    "https://www.chess.com",
    "/club/shonen-nexus/join",
    "?utm_campaign=club_invite_link",
    "&utm_source=chesscom",
    "&utm_medium=copy"
].join("");

const joinButton = document.getElementById("joinButton");

joinButton.addEventListener("click", function (event) {
    event.preventDefault();

    this.querySelector("span").textContent = "ENTERING THE NEXUS";
    this.querySelector("b").textContent = "→";

    this.style.pointerEvents = "none";

    setTimeout(() => {
        window.location.href = joinUrl;
    }, 350);
});


const revealElements = document.querySelectorAll(
    ".chapter, .anime-card, .name-part, .name-result, .question-box, .join-section"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});


const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12
    }
);

revealElements.forEach(element => {
    observer.observe(element);
});


const cards = document.querySelectorAll(".anime-card");

cards.forEach(card => {

    card.addEventListener("mousemove", event => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -2;
        const rotateY = ((x - centerX) / centerX) * 2;

        card.style.transform =
            `translateY(-8px) perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
    });
});


let idleTime = 0;

setInterval(() => {

    idleTime++;

    if (idleTime === 12) {

        const message = document.createElement("div");

        message.textContent =
            "you've been staring at this page for a while.";

        message.style.cssText = `
            position:fixed;
            bottom:25px;
            right:25px;
            z-index:9999;
            padding:12px 16px;
            border:1px solid #26343a;
            background:#071017;
            color:#718188;
            font-family:"Space Mono",monospace;
            font-size:9px;
            letter-spacing:1px;
            opacity:0;
            transition:opacity .5s;
        `;

        document.body.appendChild(message);

        requestAnimationFrame(() => {
            message.style.opacity = "1";
        });

        setTimeout(() => {
            message.style.opacity = "0";

            setTimeout(() => {
                message.remove();
            }, 500);

        }, 3500);

        idleTime = 0;
    }

}, 1000);


["mousemove", "scroll", "keydown", "click"].forEach(event => {
    window.addEventListener(event, () => {
        idleTime = 0;
    });
});


window.addEventListener("scroll", () => {

    const scroll = window.scrollY;

    document.documentElement.style.setProperty(
        "--scroll-position",
        `${scroll}px`
    );

});