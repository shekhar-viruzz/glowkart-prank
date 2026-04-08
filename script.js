const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');
const prankCont = document.getElementById('prank-container');
const repairBtn = document.getElementById('repair-trigger');
const bar = document.getElementById('progress-bar');
const endBtn = document.getElementById('end-btn');
const terminal = document.getElementById('terminal');

// Matrix Effect
canvas.width = window.innerWidth; 
canvas.height = window.innerHeight;
const drops = Array(Math.floor(canvas.width / 16)).fill(1);

function drawMatrix() {
    ctx.fillStyle = "rgba(0,0,0,0.05)"; 
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = "#0f0"; 
    ctx.font = "16px monospace";
    drops.forEach((y, i) => {
        ctx.fillText(String.fromCharCode(Math.random()*128), i*16, y*16);
        if(y*16 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    });
}
setInterval(drawMatrix, 40);

const alarm = new Audio('https://www.myinstants.com/media/sounds/discord-notification.mp3');
const troll = new Audio('https://www.myinstants.com/media/sounds/trololo.mp3');

let isButtonRunning = true;

function initiate() {
    // Attempt to trap user in fullscreen
    if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(err => console.log("Fullscreen denied"));
    }

    document.getElementById('skincare-site').style.display = 'none';
    prankCont.style.display = 'flex';
}

document.querySelectorAll('.trigger').forEach(b => b.addEventListener('click', initiate));

// Fallback: If they don't click anything, run it after 12 seconds anyway
setTimeout(() => { if(prankCont.style.display !== 'flex') initiate(); }, 12000);

repairBtn.addEventListener('click', () => {
    repairBtn.style.display = 'none';
    terminal.style.display = 'block';
    terminal.classList.add('shaking'); // Add shake animation
    alarm.play();
    startHacking();
});

async function startHacking() {
    const msgs = [
        "> BYPASSING SECURITY...", 
        "> ACCESSING GALLERY...", 
        "> UPLOADING SENSITIVE DATA...", 
        "> CAMERA ON...", 
        "> TARGET FOUND."
    ];
    
    for (let i=0; i<msgs.length; i++) {
        let d = document.createElement('div'); 
        d.innerText = msgs[i];
        document.getElementById('logs').appendChild(d);
        bar.style.width = ((i+1) * 20) + "%";
        await new Promise(r => setTimeout(r, 800));
    }
    
    document.getElementById('camera-feed').style.display = 'block';
    endBtn.style.display = 'block';

    // Trigger the fake text file download
    const fakeData = "data:text/plain;charset=utf-8,BANK BALANCE: 0 RS ,JUST KIDDING****";
    const downloadLink = document.createElement('a');
    downloadLink.href = fakeData;
    downloadLink.download = "Extracted_Bank_Details.txt";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    
    // Set timer: Button runs away for 10 seconds, then stops
    setTimeout(() => {
        isButtonRunning = false;
        endBtn.innerText = "CLICK TO STOP HACK";
        endBtn.style.background = "#32CD32"; // Turns green when catchable
        terminal.classList.remove('shaking'); // Stop shaking when catchable
    }, 10000);
}

// Swipe logic
endBtn.addEventListener('mouseover', () => {
    if (!isButtonRunning) return; // Stop swiping after 10 seconds
    
    troll.play();
    const maxX = window.innerWidth - endBtn.offsetWidth;
    const maxY = window.innerHeight - endBtn.offsetHeight;
    
    endBtn.style.left = Math.random() * maxX + "px";
    endBtn.style.top = Math.random() * maxY + "px";
    endBtn.style.transform = "none";
});

endBtn.addEventListener('click', () => {
    if (isButtonRunning) return; // Prevent clicking while it's in "running" mode
    
    // Exit fullscreen if active
    if (document.fullscreenElement) {
        document.exitFullscreen().catch(err => console.log(err));
    }

    prankCont.style.display = 'none';
    document.getElementById('safe-screen').style.display = 'flex';
    troll.pause();
});