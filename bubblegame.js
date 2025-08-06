let bubble = document.querySelector(".pbottom");
let hit = document.querySelector("#hit");
let h;
let score = 0;
let interval; // Store the interval ID here

function createbubble() {
    let cur = "";
    for (let i = 1; i <= 65; i++) {
        cur += `<div class="bubble">${Math.floor(Math.random() * 15)}</div>`;
    }
    bubble.innerHTML = cur;
}

// timerstart
let t = 31;
function timer() {
    let time = document.querySelector("#time");
    interval = setInterval(() => {
        if (t > 0) {
            t--;
            time.innerHTML = t;
        } else {
            clearInterval(interval);
            bubble.innerHTML = `<h1>Game Over</h1>`;
            let div = document.createElement("div");
            div.setAttribute("class", "scorediv");
            div.innerHTML = `Your Score = ${score}`;
            bubble.append(div);
            let reset = document.createElement("button");
            reset.textContent = "Restart";
            reset.classList.add("button");
            bubble.appendChild(reset);
            document.querySelector(".button").addEventListener("click", () => {
                window.location.reload();
            });
        }
    }, 1000);
}

// it gives a new hit
function getnewhit() {
    h = Math.floor(Math.random() * 15);
    hit.innerHTML = h;
}

// it increases the score by 10
function incrScore() {
    let s = document.querySelector("#score"); 
    score += 10;
    s.innerHTML = score;
}

// check function for bubble click
function check() {
    bubble.addEventListener("click", function (detail) {
        let click = Number(detail.target.innerHTML);
        if (click === h) {
            incrScore();
            getnewhit();
            createbubble();
        } else if (click) {
            clearInterval(interval); // correct the timer clear here
            bubble.innerHTML = `<h1>Wrong hit! Game Over</h1>`;
            let div = document.createElement("div");
            div.setAttribute("class", "scorediv");
            div.innerHTML = `Your Score = ${score}`;
            bubble.append(div);
            let reset = document.createElement("button");
            reset.textContent = "Restart";
            reset.classList.add("button");
            bubble.appendChild(reset);
            document.querySelector(".button").addEventListener("click", () => {
                window.location.reload();
            });
        }
    });
}

check();
createbubble();
timer();
getnewhit();
