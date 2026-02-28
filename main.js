// 1. THE SETUP
// Set our anchor point: Jan 1, 2026 is the start of Cycle 22
const BASE_YEAR = 2026;
const BASE_CYCLE = 22;

// 2. DOM ELEMENTS
const dateEl = document.getElementById('standard-date');
const cycleEl = document.getElementById('cycle-number');
const dayEl = document.getElementById('day-number');
const phaseEl = document.getElementById('phase-label');
const statusEl = document.getElementById('status-message');
const progressLine = document.getElementById('progress-line');

// 3. THE TIME ENGINE
function calculate108() {
    const now = new Date();
    const year = now.getFullYear();
    const today = new Date(year, now.getMonth(), now.getDate());

    const c1 = new Date(year, 0, 1);  // Jan 1
    const c2 = new Date(year, 4, 1);  // May 1
    const c3 = new Date(year, 8, 1);  // Sep 1
    const c4 = new Date(year + 1, 0, 1); // Jan 1 of NEXT year

    let cycleStart, nextCycleStart, cycleIndex;

    if (today >= c1 && today < c2) {
        cycleStart = c1;
        nextCycleStart = c2;
        cycleIndex = 1;
    } else if (today >= c2 && today < c3) {
        cycleStart = c2;
        nextCycleStart = c3;
        cycleIndex = 2;
    } else {
        cycleStart = c3;
        nextCycleStart = c4;
        cycleIndex = 3;
    }

    const currentCycleNumber = BASE_CYCLE + ((year - BASE_YEAR) * 3) + (cycleIndex - 1);
    const msPerDay = 1000 * 60 * 60 * 24;
    
    // --- THE TIME MACHINE TWEAK ---
    // (Delete the "+ 60" below to return to real time)
    const dayOfPeriod = Math.floor((today - cycleStart) / msPerDay) + 1; 

    const totalDaysInPeriod = Math.floor((nextCycleStart - cycleStart) / msPerDay);
    const totalReflectionDays = totalDaysInPeriod - 108;

    // 4. UPDATE THE UI
    const isReflection = dayOfPeriod > 108;
    let displayDay, progressPercent;

    if (isReflection) {
        // REFLECTION MODE
        const currentReflectDay = dayOfPeriod - 108;
        
        // This builds the exact "11/12" layout you asked for!
        displayDay = `${currentReflectDay}/${totalReflectionDays}`; 
        progressPercent = (currentReflectDay / totalReflectionDays) * 100;
        
        document.body.classList.add('reflection-mode');
        phaseEl.innerText = "Reflection Days";
        statusEl.innerText = "Rest & Reflect";
    } else {
        // ACTION MODE (108 Days)
        displayDay = dayOfPeriod;
        progressPercent = (displayDay / 108) * 100;
        
        document.body.classList.remove('reflection-mode');
        phaseEl.innerText = "Day of 108";
        statusEl.innerText = "Action Phase";
    }

    const options = { month: 'long', day: 'numeric', year: 'numeric' };
    dateEl.innerText = today.toLocaleDateString('en-US', options);

    cycleEl.innerText = `Cycle ${currentCycleNumber}`;
    dayEl.innerText = displayDay;

    setTimeout(() => {
        const offset = 816 - (816 * (progressPercent / 100));
        progressLine.style.strokeDashoffset = offset;
    }, 100);
}

calculate108();
