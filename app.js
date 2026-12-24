// ===== aira landing page =====

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- header scroll elevation ---------- */
const siteHeader = document.querySelector('.site-header');
if (siteHeader) {
    let ticking = false;
    const applyScrollState = () => {
        siteHeader.classList.toggle('scrolled', window.scrollY > 8);
        ticking = false;
    };
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(applyScrollState);
            ticking = true;
        }
    }, { passive: true });
    applyScrollState();
}

/* ---------- sample voice exchange ---------- */
const demoOrbWrap = document.getElementById('demoOrbWrap');
const demoDot = document.getElementById('demoDot');
const demoStatus = document.getElementById('demoStatus');
const demoTranscript = document.getElementById('demoTranscript');
const demoAnswer = document.getElementById('demoAnswer');
const demoMeta = document.getElementById('demoMeta');
const demoSources = document.getElementById('demoSources');
const demoReplay = document.getElementById('demoReplay');

const DEMO_QUERY = 'What is RAG?';
const DEMO_ANSWER = 'Retrieval-Augmented Generation combines search with a language model. It retrieves verified passages, then grounds its answer in what it found.';
const DEMO_SOURCES = ['FAISS Vector Index', 'MSMARCO-XI Dataset'];
const STATUS_LABELS = {
    idle: 'Idle',
    listening: 'Listening',
    retrieving: 'Retrieving',
    complete: 'Complete',
};
const SKELETON_HTML =
    '<span class="sample-skel-line" style="width:100%"></span>' +
    '<span class="sample-skel-line" style="width:92%"></span>' +
    '<span class="sample-skel-line" style="width:72%"></span>';
const SOURCE_ICON_SVG =
    '<svg class="sample-source-icon" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
    '<path d="M4 2.5h5.5L12.5 5.5v8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>' +
    '<path d="M9.5 2.5v3h3M5.5 8.5h5M5.5 11h3.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>' +
    '</svg>';

let activeRunId = 0;

function setDemoState(state) {
    demoDot.className = 'sample-dot ' + state;
    demoOrbWrap.classList.toggle('listening', state === 'listening');
    demoStatus.textContent = STATUS_LABELS[state] || state;
}

function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function isStale(runId) {
    return runId !== activeRunId;
}

async function typeInto(el, text, speed, runId) {
    el.textContent = '';
    for (let i = 1; i <= text.length; i++) {
        if (isStale(runId)) return false;
        el.textContent = text.slice(0, i);
        await wait(speed);
    }
    return !isStale(runId);
}

function renderCompleteMeta() {
    demoMeta.innerHTML =
        '<span class="sample-pill sample-pill-success">Grounded</span>' +
        '<span class="sample-pill">178 ms total</span>';
}

function renderSources(animate) {
    demoSources.innerHTML = '';
    DEMO_SOURCES.forEach((sourceName, index) => {
        const item = document.createElement('li');
        item.className = animate ? 'sample-source-row' : 'sample-source-row show';
        item.innerHTML = SOURCE_ICON_SVG;
        const label = document.createElement('span');
        label.textContent = sourceName;
        item.appendChild(label);
        demoSources.appendChild(item);
        if (animate) {
            setTimeout(() => item.classList.add('show'), 110 * index);
        }
    });
}

function renderStaticComplete() {
    setDemoState('complete');
    demoTranscript.textContent = DEMO_QUERY;
    demoAnswer.textContent = DEMO_ANSWER;
    renderCompleteMeta();
    renderSources(false);
}

function resetDemoView() {
    setDemoState('idle');
    demoTranscript.innerHTML = '<span class="placeholder">Waiting for speech…</span>';
    demoAnswer.textContent = '';
    demoMeta.innerHTML = '';
    demoSources.innerHTML = '';
}

async function runDemoLoop(runId, skipInitialIdle = false) {
    let firstCycle = true;
    while (!isStale(runId)) {
        resetDemoView();
        if (!skipInitialIdle || !firstCycle) {
            await wait(1200);
            if (isStale(runId)) return;
        }
        firstCycle = false;

        setDemoState('listening');
        await wait(1400);
        if (isStale(runId)) return;

        setDemoState('retrieving');
        const transcriptOk = await typeInto(demoTranscript, DEMO_QUERY, 36, runId);
        if (!transcriptOk) return;

        demoAnswer.innerHTML = SKELETON_HTML;
        await wait(480);
        if (isStale(runId)) return;

        const answerOk = await typeInto(demoAnswer, DEMO_ANSWER, 14, runId);
        if (!answerOk) return;

        setDemoState('complete');
        renderCompleteMeta();
        renderSources(true);

        await wait(3800);
    }
}

if (demoOrbWrap) {
    if (reduceMotion) {
        renderStaticComplete();
    } else {
        activeRunId += 1;
        runDemoLoop(activeRunId);
    }

    if (demoReplay) {
        demoReplay.addEventListener('click', () => {
            if (reduceMotion) {
                renderStaticComplete();
                return;
            }
            activeRunId += 1;
            runDemoLoop(activeRunId, true);
        });
    }
}

/* ---------- progressive scroll reveal for pipeline stages ---------- */
const pipelineSteps = document.querySelectorAll('.pipeline-step');
if (pipelineSteps.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
        pipelineSteps.forEach((step) => step.classList.add('reveal'));
    } else {
        pipelineSteps.forEach((step) => step.classList.add('pre-reveal'));
        try {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const step = entry.target;
                        const index = Array.from(pipelineSteps).indexOf(step);
                        setTimeout(() => step.classList.add('reveal'), index * 70);
                        observer.unobserve(step);
                    }
                });
            }, { threshold: 0.2 });
            pipelineSteps.forEach((step) => observer.observe(step));
        } catch (err) {
            pipelineSteps.forEach((step) => step.classList.add('reveal'));
        }
        setTimeout(() => pipelineSteps.forEach((step) => step.classList.add('reveal')), 4000);
    }
}
