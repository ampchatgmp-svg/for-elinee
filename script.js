/* =====================================================
   ELINEE — WEBSITE SYSTEM
   FIXED & STABLE VERSION
===================================================== */


/* =====================================================
   ELEMENTS
===================================================== */

const introMusic = document.getElementById("introMusic");
const finalMusic = document.getElementById("finalMusic");
const begin = document.getElementById("begin");
const rotateScreen = document.getElementById("rotateScreen");
const navNumber = document.getElementById("navNumber");
const canvas = document.getElementById("particles");

const ctx = canvas ? canvas.getContext("2d") : null;


/* =====================================================
   AUDIO
===================================================== */

let experienceStarted = false;
let finalMusicStarted = false;

if (introMusic) {
    introMusic.volume = 0.55;
}

if (finalMusic) {
    finalMusic.volume = 0.45;
}


/* =====================================================
   VISIBLE ERROR MESSAGE (no need to open console)
===================================================== */

function showMusicError(message) {

    let box = document.getElementById("musicErrorBox");

    if (!box) {

        box = document.createElement("div");
        box.id = "musicErrorBox";

        box.style.position = "fixed";
        box.style.bottom = "20px";
        box.style.left = "50%";
        box.style.transform = "translateX(-50%)";
        box.style.background = "rgba(0,0,0,0.85)";
        box.style.color = "#fff";
        box.style.padding = "12px 20px";
        box.style.borderRadius = "8px";
        box.style.fontSize = "14px";
        box.style.zIndex = "9999";
        box.style.maxWidth = "90%";
        box.style.textAlign = "center";

        document.body.appendChild(box);

    }

    box.textContent = message;

}


/* =====================================================
   BEGIN BUTTON
===================================================== */

if (begin) {

    begin.addEventListener("click", async function () {

        /* Start experience */
        experienceStarted = true;

        document.body.classList.add("musicPlaying");


        /* -------------------------------------------------
           START MUSIC
        ------------------------------------------------- */

        if (introMusic) {

            try {

                introMusic.currentTime = 0;

                await introMusic.play();

                console.log("Intro music started.");

            } catch (error) {

                console.log(
                    "Music could not start:",
                    error
                );

                showMusicError(
                    "La musica non è partita. Controlla che il file 'music/heaven-can-wait.mp3' esista."
                );

            }

        }


        /* -------------------------------------------------
           CHANGE BUTTON
        ------------------------------------------------- */

        begin.innerHTML = `
            <span>WELCOME, ELINEE</span>
            <b>✦</b>
        `;


        begin.classList.add("started");


        /* -------------------------------------------------
           GO TO INTRO
        ------------------------------------------------- */

        setTimeout(function () {

            const intro =
                document.getElementById("intro");

            if (intro) {

                intro.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        }, 700);

    });

}


/* =====================================================
   ORIENTATION
===================================================== */

function checkOrientation() {

    if (!rotateScreen) return;


    const isPortrait =
        window.innerHeight > window.innerWidth;


    const isSmallDevice =
        window.innerWidth <= 900 ||
        window.innerHeight <= 700;


    if (isPortrait && isSmallDevice) {

        rotateScreen.style.display = "flex";

        document.body.style.overflow = "hidden";

    }

    else {

        rotateScreen.style.display = "none";

        document.body.style.overflow = "";

    }

}


window.addEventListener(
    "resize",
    checkOrientation
);


window.addEventListener(
    "orientationchange",
    checkOrientation
);


checkOrientation();


/* =====================================================
   FINAL MUSIC
===================================================== */

const finalSection =
    document.getElementById("final");


if (finalSection) {

    const finalObserver =
        new IntersectionObserver(
            async function (entries) {

                for (const entry of entries) {

                    if (
                        entry.isIntersecting &&
                        experienceStarted &&
                        !finalMusicStarted
                    ) {

                        finalMusicStarted = true;


                        /* Stop intro music */

                        if (introMusic) {

                            introMusic.pause();

                            introMusic.currentTime = 0;

                        }


                        /* Start final music */

                        if (finalMusic) {

                            try {

                                finalMusic.currentTime = 0;

                                await finalMusic.play();

                                console.log(
                                    "Final music started."
                                );

                            }

                            catch (error) {

                                console.log(
                                    "Final music could not start:",
                                    error
                                );

                                showMusicError(
                                    "La musica finale non è partita. Controlla che il file 'music/pluto-projector.mp3' esista."
                                );

                            }

                        }

                    }

                }

            },
            {
                threshold: 0.35
            }
        );


    finalObserver.observe(finalSection);

}


/* =====================================================
   PARTICLES
===================================================== */

let particles = [];


function resizeCanvas() {

    if (!canvas) return;

    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;

}


if (canvas && ctx) {

    resizeCanvas();


    window.addEventListener(
        "resize",
        resizeCanvas
    );


    class Particle {

        constructor() {

            this.reset();

            this.y =
                Math.random() *
                canvas.height;

        }


        reset() {

            this.x =
                Math.random() *
                canvas.width;


            this.y =
                canvas.height + 20;


            this.size =
                Math.random() *
                1.5 +
                0.4;


            this.speed =
                Math.random() *
                0.3 +
                0.05;


            this.opacity =
                Math.random() *
                0.6 +
                0.1;


            this.blue =
                Math.random() > 0.5;

        }


        update() {

            this.y -= this.speed;


            if (this.y < -20) {

                this.reset();

            }

        }


        draw() {

            ctx.beginPath();


            ctx.arc(
                this.x,
                this.y,
                this.size,
                0,
                Math.PI * 2
            );


            if (this.blue) {

                ctx.fillStyle =
                    `rgba(65, 105, 225, ${this.opacity})`;

            }

            else {

                ctx.fillStyle =
                    `rgba(217, 22, 61, ${this.opacity})`;

            }


            ctx.fill();

        }

    }


    function createParticles() {

        particles = [];


        const amount =
            Math.min(
                120,
                Math.floor(
                    window.innerWidth / 10
                )
            );


        for (
            let i = 0;
            i < amount;
            i++
        ) {

            particles.push(
                new Particle()
            );

        }

    }


    createParticles();


    window.addEventListener(
        "resize",
        createParticles
    );


    function animateParticles() {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );


        particles.forEach(
            function (particle) {

                particle.update();

                particle.draw();

            }
        );


        requestAnimationFrame(
            animateParticles
        );

    }


    animateParticles();

}


/* =====================================================
   NAVIGATION NUMBER
===================================================== */

const sections =
    document.querySelectorAll(
        ".section"
    );


if (navNumber && sections.length > 0) {

    const sectionObserver =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(
                    function (entry) {

                        if (
                            entry.isIntersecting
                        ) {

                            const index =
                                Array.from(
                                    sections
                                ).indexOf(
                                    entry.target
                                ) + 1;


                            if (index > 0) {

                                navNumber.textContent =
                                    String(index)
                                        .padStart(
                                            2,
                                            "0"
                                        );

                            }

                        }

                    }
                );

            },
            {
                threshold: 0.55
            }
        );


    sections.forEach(
        function (section) {

            sectionObserver.observe(
                section
            );

        }
    );

}


/* =====================================================
   REVEAL ANIMATIONS
===================================================== */

const revealItems =
    document.querySelectorAll(
        `
        .colorCard,
        .glassCard,
        .timelineItem,
        .letterPaper,
        .distanceContent
        `
    );


revealItems.forEach(
    function (element, index) {

        element.style.opacity = "0";

        element.style.transform =
            "translateY(35px)";

        element.style.transition =
            "opacity 1s ease, transform 1s ease";

        element.style.transitionDelay =
            `${(index % 4) * 0.12}s`;

    }
);


if (revealItems.length > 0) {

    const revealObserver =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(
                    function (entry) {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.style.opacity =
                                "1";

                            entry.target.style.transform =
                                "translateY(0)";

                        }

                    }
                );

            },
            {
                threshold: 0.15
            }
        );


    revealItems.forEach(
        function (element) {

            revealObserver.observe(
                element
            );

        }
    );

}


/* =====================================================
   DISTANCE ANIMATION
===================================================== */

const pointMe =
    document.querySelector(".pointMe");


const pointYou =
    document.querySelector(".pointYou");


let distanceTime = 0;


function animateDistance() {

    distanceTime += 0.012;


    if (pointMe) {

        pointMe.style.transform =
            `translateY(${Math.sin(distanceTime) * 8}px)`;

    }


    if (pointYou) {

        pointYou.style.transform =
            `translateY(${Math.cos(distanceTime) * 8}px)`;

    }


    requestAnimationFrame(
        animateDistance
    );

}


if (pointMe || pointYou) {

    animateDistance();

}


/* =====================================================
   MOUSE MOVEMENT
===================================================== */

window.addEventListener(
    "mousemove",
    function (event) {

        const x =
            event.clientX /
            window.innerWidth -
            0.5;


        const y =
            event.clientY /
            window.innerHeight -
            0.5;


        const symbol =
            document.querySelector(
                ".heroSymbol"
            );


        const ring =
            document.querySelector(
                ".ringOne"
            );


        if (symbol) {

            symbol.style.transform =
                `
                translate(
                    ${x * 12}px,
                    ${y * 12}px
                )
                `;

        }


        if (ring) {

            ring.style.transform =
                `
                rotate(45deg)
                translate(
                    ${x * 8}px,
                    ${y * 8}px
                )
                `;

        }

    }
);


/* =====================================================
   INTRO MUSIC LOOP
===================================================== */

if (introMusic) {

    introMusic.addEventListener(
        "ended",
        function () {

            if (
                !finalMusicStarted &&
                experienceStarted
            ) {

                introMusic.currentTime = 0;

                introMusic.play().catch(
                    function () {}
                );

            }

        }
    );

}


/* =====================================================
   QUESTION EFFECT
===================================================== */

const question =
    document.getElementById(
        "question"
    );


if (question) {

    const questionObserver =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(
                    function (entry) {

                        if (
                            entry.isIntersecting
                        ) {

                            question.classList.add(
                                "active"
                            );

                        }

                    }
                );

            },
            {
                threshold: 0.35
            }
        );


    questionObserver.observe(
        question
    );

}


/* =====================================================
   FINAL EFFECT
===================================================== */

const finalNames =
    document.querySelector(
        ".finalNames"
    );


if (finalNames) {

    finalNames.addEventListener(
        "mouseenter",
        function () {

            finalNames.style.transform =
                "scale(1.08)";

        }
    );


    finalNames.addEventListener(
        "mouseleave",
        function () {

            finalNames.style.transform =
                "scale(1)";

        }
    );

}


/* =====================================================
   SYSTEM READY
===================================================== */

console.log(
    "✦ Elinee website system loaded successfully."
);

console.log(
    "Begin button:",
    begin ? "FOUND" : "NOT FOUND"
);

console.log(
    "Intro music:",
    introMusic ? "FOUND" : "NOT FOUND"
);

console.log(
    "Particles canvas:",
    canvas ? "FOUND" : "NOT FOUND"
);
