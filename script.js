/*
const dangerOverlay = document.getElementById("dangerOverlay");
// MATRIX BACKGROUND EFFECT
const canvas = document.getElementById("matrixCanvas");
const ctx = canvas.getContext("2d");

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

const letters = "PHISHGUARD010101CYBERSECURITY";
const fontSize = 14;
const columns = canvas.width / fontSize;

const drops = [];
for (let i = 0; i < columns; i++) {
    drops[i] = 1;
}

function drawMatrix() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff88";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        const text = letters[Math.floor(Math.random() * letters.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975)
            drops[i] = 0;

        drops[i]++;
    }
}

setInterval(drawMatrix, 35);

// TERMINAL + THREAT SIMULATION
const terminal = document.getElementById("terminalOutput");
const threatLevel = document.getElementById("threatLevel");
const meterFill = document.getElementById("meterFill");
const systemStatus = document.getElementById("systemStatus");

function addTerminalLine(text) {
    const line = document.createElement("div");
    line.textContent = "> " + text;
    terminal.prepend(line);
}

function simulateThreat() {
    const random = Math.random();

    if (random < 0.7) {
        threatLevel.textContent = "SAFE";
        threatLevel.className = "safe";
        meterFill.style.width = "20%";
        meterFill.style.background = "#00ff88";
        addTerminalLine("Scan complete. No phishing signatures found.");
    } 
    else if (random < 0.9) {
        threatLevel.textContent = "SUSPICIOUS";
        threatLevel.className = "warning";
        meterFill.style.width = "60%";
        meterFill.style.background = "yellow";
        addTerminalLine("Suspicious URL pattern detected.");
    } 
    else {
    threatLevel.textContent = "HIGH RISK";
    threatLevel.className = "danger";
    meterFill.style.width = "95%";
    meterFill.style.background = "red";
    addTerminalLine("!!! CRITICAL PHISHING ATTEMPT BLOCKED !!!");

    // Activate danger effects
    dangerOverlay.classList.add("danger-active");
    document.body.classList.add("shake");

    setTimeout(() => {
        dangerOverlay.classList.remove("danger-active");
        document.body.classList.remove("shake");
    }, 1000);
}
}

systemStatus.textContent = "Active Threat Monitoring Enabled";

setInterval(simulateThreat, 4000);

const circle = document.getElementById("progressCircle");
const aiText = document.getElementById("aiText");
const popup = document.getElementById("attackerPopup");

function simulateScan() {
    let risk = Math.floor(Math.random() * 100);
    let confidence = Math.floor(Math.random() * 40) + 60;

    let offset = 440 - (440 * confidence) / 100;
    circle.style.strokeDashoffset = offset;
    aiText.innerText = "AI Confidence: " + confidence + "%";

    if (risk > 70) {
        document.body.classList.add("alertFlash");
        popup.style.display = "block";
        setTimeout(() => {
            popup.style.display = "none";
            document.body.classList.remove("alertFlash");
        }, 3000);
    }
}

document.addEventListener("DOMContentLoaded", function () {

    const canvas = document.getElementById("attackChart");
    const ctx = canvas.getContext("2d");

    new Chart(ctx, {
        type: "line",
        data: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
            datasets: [{
                label: "Blocked Attacks",
                data: [5, 12, 8, 15, 10],
                borderColor: "#00ff88",
                backgroundColor: "rgba(0,255,136,0.2)",
                borderWidth: 3,
                tension: 0.4,
                pointBackgroundColor: "#00ff88",
                pointRadius: 5,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    ticks: { color: "#00ff88" },
                    grid: { color: "rgba(0,255,136,0.1)" }
                },
                y: {
                    ticks: { color: "#00ff88" },
                    grid: { color: "rgba(0,255,136,0.1)" }
                }
            },
            plugins: {
                legend: {
                    labels: { color: "#00ff88" }
                }
            }
        }
    });

});
*/
/* 
ALL YOUR OLD CODE IS HERE
NOT DELETED
*/

document.addEventListener("DOMContentLoaded", function () {

    const canvas = document.getElementById("attackChart");
    const ctx = canvas.getContext("2d");

    const chart = new Chart(ctx, {
        type: "line",
        data: {
            labels: [],
            datasets: [{
                label: "Live Threat Detections",
                data: [],
                borderWidth: 2,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: false,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });

    function updateGraph() {
        try {
            const time = new Date().toLocaleTimeString();
            const randomValue = Math.floor(Math.random() * 20);

            totalAttacks += randomValue;
document.getElementById("totalCount").innerText = totalAttacks;

            chart.data.labels.push(time);
            chart.data.datasets[0].data.push(randomValue);

            if (randomValue > 15) {
                document.querySelector(".project-logo").classList.add("attack-glow");
    chart.data.datasets[0].borderColor = "red";
} else if (randomValue > 8) {
    chart.data.datasets[0].borderColor = "yellow";
} else {
    document.querySelector(".project-logo").classList.remove("attack-glow");
    chart.data.datasets[0].borderColor = "#00ff88";
}
if (randomValue > 15) {
    //alert("⚠ HIGH SEVERITY CYBER ATTACK DETECTED!");
    showCyberAlert();
}
if (randomValue > 15) {
    document.querySelector(".analytics").style.boxShadow = "0 0 30px red";
} else {
    document.querySelector(".analytics").style.boxShadow = "0 0 15px #00ff88";
}

            if (chart.data.labels.length > 15) {
                chart.data.labels.shift();
                chart.data.datasets[0].data.shift();
            }

            chart.update();

        } catch (error) {
            console.error("Graph error:", error);
        }
    }
    let totalAttacks = 0;

    setInterval(updateGraph, 1000);

});
function fetchAttackData() {
    fetch("/api/attacks")
        .then(res => res.json())
        .then(data => {
            console.log("Future backend data:", data);
        })
        .catch(err => console.log("Backend not connected yet"));
}
function showCyberAlert() {
    const alertBox = document.getElementById("cyberAlert");
    alertBox.classList.add("active");

    setTimeout(() => {
        alertBox.classList.remove("active");
    }, 3000);
}
