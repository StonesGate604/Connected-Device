let temp = 0;
let humidity = 0;
let glowAlpha = 0;
let startTime = 0;
let isWarning = false;

const API_URL = "http://34.61.122.32:3000/latest";

const thresholdTemp = 60;      
const thresholdHumidity = 30;  
const alertDelay = 3000;      

function setup() {
    let canvas = createCanvas(windowWidth, windowHeight*0.8);
    canvas.parent('pan-container');
    canvas.style('z-index', '1');
}

function draw() {
    clear(); 

    updateTime();

    if (temp > thresholdTemp && humidity < thresholdHumidity) {
        glowAlpha = lerp(glowAlpha, 255, 0.05);
        
        if (startTime === 0) {
            startTime = millis();
        }
        
        if (millis() - startTime > alertDelay) {
            setAlarmState(true);
        }

    } else {
        glowAlpha = lerp(glowAlpha, 0, 0.1);
        startTime = 0; 
        setAlarmState(false);
    }

    if (glowAlpha > 0) {
        drawGlow(width * 0.7, height * 0.45, 500);
    }
    drawPan(width * 0.7, height * 0.45);
}


async function fetchLatestData() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (data.length > 0) {
            const latest = JSON.parse(data[data.length - 1].message);
            temp = parseFloat(latest.temperature);
            humidity = parseFloat(latest.humidity);

            document.getElementById('temp-display').innerText = temp.toFixed(1);
            document.getElementById('hum-display').innerText = humidity.toFixed(0);
        }
    } catch (error) {
        console.error("read fail plz check the status of the server:", error);
    }
}

setInterval(fetchLatestData, 2000);

function updateTime() {
    let h = hour();
    let m = minute();
    let timeStr = nf(h, 2) + ":" + nf(m, 2);
    document.getElementById('current-time').innerText = timeStr;
}

function setAlarmState(state) {
    if (state) {
        document.body.classList.add('warning-active'); 
    } else {
        document.body.classList.remove('warning-active');
    }
}

function drawGlow(x, y, d) {
    push();
    noStroke();
    for (let r = d; r > 0; r -= 10) {
        let inter = map(r, 0, d, 0, 1);
        let c = color(255, 150, 0, glowAlpha * (1 - inter) * 0.6);
        fill(c);
        ellipse(x, y, r, r);
    }
    pop();
}

function drawPan(x, y) {
    push();
    translate(x, y);
    stroke(0, 80);
    fill(180, 140, 100);
    rect(-15, 120, 30, 200, 10);
    fill(50);
    ellipse(0, 0, 320, 320);
    fill(100);
    ellipse(0, 0, 300, 300);
    pop();
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}
