// DX7 Museum 2.0 Core Logic
const PDF_URL = './docs/fm_synthesis_paper.pdf';

// Tab Navigation Logic removed for Hub Integration

// PDF.js Integration
let pdfDoc = null,
    pageNum = 1,
    pageIsRendering = false,
    pageNumIsPending = null;

const scale = 1.2,
    canvas = document.getElementById('pdf-render-canvas'),
    ctx = canvas.getContext('2d');

const renderPage = num => {
    pageIsRendering = true;

    // Fetch page
    pdfDoc.getPage(num).then(page => {
        const viewport = page.getViewport({ scale });
        canvas.height = viewport.height;
        canvas.width = viewport.width;

        const renderCtx = {
            canvasContext: ctx,
            viewport: viewport
        };

        page.render(renderCtx).promise.then(() => {
            pageIsRendering = false;

            if (pageNumIsPending !== null) {
                renderPage(pageNumIsPending);
                pageNumIsPending = null;
            }
        });

        document.getElementById('page-num').textContent = `PAGE ${num} / ${pdfDoc.numPages}`;
    });
};

const queueRenderPage = num => {
    if (pageIsRendering) {
        pageNumIsPending = num;
    } else {
        renderPage(num);
    }
};

const showPrevPage = () => {
    if (pageNum <= 1) return;
    pageNum--;
    queueRenderPage(pageNum);
};

const showNextPage = () => {
    if (pageNum >= pdfDoc.numPages) return;
    pageNum++;
    queueRenderPage(pageNum);
};

// Fetch Document
pdfjsLib.getDocument(PDF_URL).promise.then(pdfDoc_ => {
    pdfDoc = pdfDoc_;
    document.getElementById('page-num').textContent = `PAGE ${pageNum} / ${pdfDoc.numPages}`;
    renderPage(pageNum);
}).catch(err => {
    console.error('PDF Load Error:', err);
    ctx.font = '20px JetBrains Mono';
    ctx.fillStyle = '#ff3366';
    ctx.fillText('ERROR LOADING PDF. CHECK PATH.', 50, 50);
});

document.getElementById('prev-page').addEventListener('click', showPrevPage);
document.getElementById('next-page').addEventListener('click', showNextPage);


// --- FM Synthesis Simulator (Web Audio API & Canvas Oscilloscope) ---
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
let isPlaying = false;
let carrier, modulator, modGain;

// UI Elements
const btnAudio = document.getElementById('toggle-audio');
const sliderCF = document.getElementById('CF-slider');
const valCF = document.getElementById('CF-val');
const sliderCM = document.getElementById('CM-slider');
const valCM = document.getElementById('CM-val');
const sliderMI = document.getElementById('MI-slider');
const valMI = document.getElementById('MI-val');

// Visualizer Canvas
const waveCanvas = document.getElementById('wave-canvas');
const waveCtx = waveCanvas.getContext('2d');
const analyser = audioCtx.createAnalyser();
analyser.fftSize = 2048;
const bufferLength = analyser.frequencyBinCount;
const dataArray = new Uint8Array(bufferLength);

function initSynth() {
    // Carrier
    carrier = audioCtx.createOscillator();
    carrier.type = 'sine';

    // Modulator
    modulator = audioCtx.createOscillator();
    modulator.type = 'sine';

    // Modulator Gain (Index)
    modGain = audioCtx.createGain();

    // Main Volume
    const masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.5;

    // Connect FM patching
    modulator.connect(modGain);
    modGain.connect(carrier.frequency); // Modulates Hz!
    carrier.connect(masterGain);
    masterGain.connect(analyser);
    analyser.connect(audioCtx.destination);

    updateParams();

    modulator.start();
    carrier.start();
}

function updateParams() {
    if (!carrier) return;

    const cFreq = parseFloat(sliderCF.value);
    const mRatio = parseFloat(sliderCM.value);
    const mIndex = parseFloat(sliderMI.value); // Mod Index

    // Frequency of modulator = Carrier * Ratio
    const mFreq = cFreq * mRatio;

    valCF.innerText = cFreq;
    valCM.innerText = mRatio;
    valMI.innerText = mIndex;

    // Smooth transition
    carrier.frequency.setTargetAtTime(cFreq, audioCtx.currentTime, 0.05);
    modulator.frequency.setTargetAtTime(mFreq, audioCtx.currentTime, 0.05);

    // Deviation = Mod Index * Mod Freq
    // In actual DX7, they modulate phase, but here we do classic FM freq modulation for simplicity
    const deviation = mIndex * mFreq;
    modGain.gain.setTargetAtTime(deviation, audioCtx.currentTime, 0.05);
}

// Sliders Event
[sliderCF, sliderCM, sliderMI].forEach(el => {
    el.addEventListener('input', updateParams);
});

// Toggle Power
btnAudio.addEventListener('click', () => {
    if (!isPlaying) {
        audioCtx.resume().then(() => {
            initSynth();
            isPlaying = true;
            btnAudio.innerText = "AUDIO: ON";
            btnAudio.style.color = "#00dc82";
            btnAudio.style.borderColor = "#00dc82";
            drawWave();
        });
    } else {
        carrier.stop();
        modulator.stop();
        carrier.disconnect();
        isPlaying = false;
        btnAudio.innerText = "AUDIO: OFF";
        btnAudio.style.color = "#ff3366";
        btnAudio.style.borderColor = "#ff3366";
    }
});

// Draw Oscilloscope
function drawWave() {
    if (!isPlaying) return;
    requestAnimationFrame(drawWave);

    analyser.getByteTimeDomainData(dataArray);

    waveCtx.fillStyle = 'rgb(10, 10, 10)';
    waveCtx.fillRect(0, 0, waveCanvas.width, waveCanvas.height);

    waveCtx.lineWidth = 2;
    waveCtx.strokeStyle = '#00dc82';

    waveCtx.beginPath();

    const sliceWidth = waveCanvas.width * 1.0 / bufferLength;
    let x = 0;

    for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0;
        const y = v * waveCanvas.height / 2;

        if (i === 0) {
            waveCtx.moveTo(x, y);
        } else {
            waveCtx.lineTo(x, y);
        }
        x += sliceWidth;
    }

    waveCtx.lineTo(waveCanvas.width, waveCanvas.height / 2);
    waveCtx.stroke();
}

// Init Canvas dimensions
waveCanvas.width = waveCanvas.parentElement.clientWidth;
waveCanvas.height = 150;
