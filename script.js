import { bubbleSort } from './algorithms/bubbleSort.js';
import { insertionSort } from './algorithms/insertionSort.js';
import { mergeSort } from './algorithms/mergeSort.js';

// Global Visualizer State
let array = [];
let initialArray = [];
let state = 'idle'; // 'idle' | 'sorting' | 'paused' | 'completed' | 'stopped'
let delay = 100; // ms
let size = 50;
let direction = 'asc'; // 'asc' | 'desc'
let selectedAlgorithm = 'bubble';

// Statistics
let comparisons = 0;
let swaps = 0;
let startTime = 0;
let totalElapsed = 0; // Cumulative time in milliseconds
let timerInterval = null;

// DOM Elements cache
const els = {
  // Navigation
  navLinks: document.querySelectorAll('.nav-link'),
  sections: document.querySelectorAll('main > section'),
  startVisualizerBtn: document.getElementById('hero-start-btn'),
  
  // Theme
  themeToggleBtn: document.getElementById('theme-toggle-btn'),
  
  // Controls
  algoSelect: document.getElementById('algo-select'),
  sizeSlider: document.getElementById('size-slider'),
  sizeValue: document.getElementById('size-value'),
  speedSlider: document.getElementById('speed-slider'),
  speedValue: document.getElementById('speed-value'),
  directionAsc: document.getElementById('dir-asc'),
  directionDesc: document.getElementById('dir-desc'),
  customInput: document.getElementById('custom-array-input'),
  
  // Control Actions
  generateBtn: document.getElementById('generate-btn'),
  startBtn: document.getElementById('start-btn'),
  pauseBtn: document.getElementById('pause-btn'),
  resumeBtn: document.getElementById('resume-btn'),
  resetBtn: document.getElementById('reset-btn'),
  
  // Visualization Container
  visualizerContainer: document.getElementById('visualizer-container'),
  
  // Stats
  stateDisplay: document.getElementById('state-display'),
  timeDisplay: document.getElementById('time-display'),
  comparisonsDisplay: document.getElementById('comparisons-display'),
  swapsDisplay: document.getElementById('swaps-display'),
  sizeDisplay: document.getElementById('size-display'),
  selectedAlgoDisplay: document.getElementById('selected-algo-display'),
  
  // Tabs (Algorithm Info)
  tabBtns: document.querySelectorAll('.tab-btn'),
  tabPanes: document.querySelectorAll('.tab-pane')
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  setupNavigation();
  setupEventListeners();
  updateSpeed(parseInt(els.speedSlider.value));
  updateSize(parseInt(els.sizeSlider.value));
  generateRandomArray();
  syncAlgorithmDetailsTab();
});

// ==========================================
// 1. Theme Management
// ==========================================
function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
}

// ==========================================
// 2. Navigation & Tab Routing
// ==========================================
function setupNavigation() {
  // Navigation links
  els.navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetSectionId = link.getAttribute('href').substring(1);
      switchSection(targetSectionId);
    });
  });

  // Hero Landing "Start Visualizer" CTA button
  if (els.startVisualizerBtn) {
    els.startVisualizerBtn.addEventListener('click', () => {
      switchSection('visualizer-section');
    });
  }

  // Algorithm Detail Tabs
  els.tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetAlgo = btn.getAttribute('data-algo');
      switchInfoTab(targetAlgo);
    });
  });
}

function switchSection(sectionId) {
  // Update nav link active state
  els.navLinks.forEach(link => {
    if (link.getAttribute('href') === `#${sectionId}`) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Toggle sections
  els.sections.forEach(sec => {
    if (sec.id === sectionId) {
      sec.classList.add('active');
    } else {
      sec.classList.remove('active');
    }
  });

  // Smooth scroll to top of page
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function switchInfoTab(algoName) {
  els.tabBtns.forEach(btn => {
    if (btn.getAttribute('data-algo') === algoName) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  els.tabPanes.forEach(pane => {
    if (pane.id === `${algoName}-info`) {
      pane.classList.add('active');
    } else {
      pane.classList.remove('active');
    }
  });
}

function syncAlgorithmDetailsTab() {
  switchInfoTab(selectedAlgorithm);
}

// ==========================================
// 3. Event Listeners for Controls
// ==========================================
function setupEventListeners() {
  // Theme toggle
  els.themeToggleBtn.addEventListener('click', toggleTheme);

  // Algorithm Select
  els.algoSelect.addEventListener('change', (e) => {
    selectedAlgorithm = e.target.value;
    els.selectedAlgoDisplay.textContent = e.target.options[e.target.selectedIndex].text;
    syncAlgorithmDetailsTab();
  });

  // Size Slider
  els.sizeSlider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    els.sizeValue.textContent = val;
    updateSize(val);
    generateRandomArray();
  });

  // Speed Slider
  els.speedSlider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    // Visual text mapping: lower speed slider val (e.g. 1) = slow, higher = fast
    // Let's print the actual delay on the label
    updateSpeed(val);
  });

  // Direction Radio Buttons
  const handleDirectionChange = (e) => {
    direction = e.target.value;
  };
  els.directionAsc.addEventListener('change', handleDirectionChange);
  els.directionDesc.addEventListener('change', handleDirectionChange);

  // Action Buttons
  els.generateBtn.addEventListener('click', () => {
    els.customInput.value = '';
    generateRandomArray();
  });
  
  els.customInput.addEventListener('input', () => {
    if (els.customInput.value.trim() !== '') {
      parseCustomArray();
    } else {
      generateRandomArray();
    }
  });

  els.startBtn.addEventListener('click', startSorting);
  els.pauseBtn.addEventListener('click', pauseSorting);
  els.resumeBtn.addEventListener('click', resumeSorting);
  els.resetBtn.addEventListener('click', resetSorting);
}

// ==========================================
// 4. Visualizer Configuration Helpers
// ==========================================
function updateSize(newSize) {
  size = newSize;
  els.sizeDisplay.textContent = size;
}

function updateSpeed(sliderValue) {
  // Invert slider: slide right (higher number) = faster sorting (lower delay)
  // Let's set delay in a non-linear way for better user control:
  // Slider ranges from 1 (slowest, 1000ms) to 100 (fastest, 2ms)
  const maxDelay = 1000;
  const minDelay = 2;
  
  // Calculate logarithmic-ish/exponential speed curve
  // If slider is 1: delay = 1000ms
  // If slider is 100: delay = 2ms
  const percentage = (sliderValue - 1) / 99; // 0 to 1
  delay = Math.round(maxDelay - percentage * (maxDelay - minDelay));
  
  // If delay is < 50ms, let's turn off DOM transition animation for smoother render
  if (delay < 45) {
    els.visualizerContainer.classList.add('fast-render');
  } else {
    els.visualizerContainer.classList.remove('fast-render');
  }

  els.speedValue.textContent = `${delay}ms`;
}

// ==========================================
// 5. Array Initialization & Drawing
// ==========================================
function generateRandomArray() {
  if (state === 'sorting' || state === 'paused') return;
  
  array = [];
  // Min value is 5 to ensure visible bars, Max is 100
  for (let i = 0; i < size; i++) {
    array.push(Math.floor(Math.random() * 95) + 5);
  }
  
  initialArray = [...array];
  renderBars();
  resetStats();
}

function parseCustomArray() {
  if (state === 'sorting' || state === 'paused') return;

  const valueStr = els.customInput.value;
  // Parse comma separated values
  const parsed = valueStr.split(',')
    .map(x => parseInt(x.trim()))
    .filter(x => !isNaN(x) && x > 0);

  if (parsed.length > 0) {
    // Limit custom array size to 100 for safety and visualization limits
    array = parsed.slice(0, 100).map(val => Math.min(val, 100));
    size = array.length;
    els.sizeSlider.value = size;
    els.sizeValue.textContent = size;
    els.sizeDisplay.textContent = size;
    
    initialArray = [...array];
    renderBars();
    resetStats();
  }
}

function renderBars() {
  els.visualizerContainer.innerHTML = '';
  const maxVal = Math.max(...array, 1);
  const containerWidth = els.visualizerContainer.clientWidth;
  
  // Calculate gap and width
  // Total margin inside container is distributed
  const barMargin = size > 50 ? 1 : (size > 20 ? 3 : 6);
  
  array.forEach((val, index) => {
    const bar = document.createElement('div');
    bar.className = 'sorting-bar';
    bar.style.height = `${(val / maxVal) * 100}%`;
    bar.style.margin = `0 ${barMargin}px`;
    
    // Add value text label inside/above the bar if small size
    if (size <= 25) {
      const label = document.createElement('span');
      label.className = 'bar-value';
      label.textContent = val;
      bar.appendChild(label);
    }
    
    els.visualizerContainer.appendChild(bar);
  });
}

// Re-render bars on window resize to ensure fluid layouts
window.addEventListener('resize', () => {
  if (array.length > 0) {
    renderBars();
  }
});

// ==========================================
// 6. Visualizer Control Loop (State Engine)
// ==========================================
async function startSorting() {
  if (state === 'sorting' || state === 'paused') return;
  
  // Prepare execution state
  state = 'sorting';
  updateUIForState();
  
  // Reset counters but preserve the array
  comparisons = 0;
  swaps = 0;
  totalElapsed = 0;
  els.comparisonsDisplay.textContent = '0';
  els.swapsDisplay.textContent = '0';
  els.timeDisplay.textContent = '0.00s';
  
  // Capture initial state to allow resets
  initialArray = [...array];
  
  // Start high-precision timer
  startTime = performance.now();
  startTimer();
  
  // Load algorithm modules
  let sortFn;
  switch (selectedAlgorithm) {
    case 'bubble':
      sortFn = bubbleSort;
      break;
    case 'insertion':
      sortFn = insertionSort;
      break;
    case 'merge':
      sortFn = mergeSort;
      break;
    default:
      sortFn = bubbleSort;
  }
  
  try {
    // Run the sorting algorithm passing the visualization helper callbacks
    await sortFn(array, getVisualizerHelpers());
    
    // Check if we finished without being stopped
    if (state === 'sorting') {
      stopTimer();
      state = 'completed';
      updateUIForState();
      await animateSortedCompletion();
    }
  } catch (error) {
    stopTimer();
    if (error.message === 'SORT_STOPPED') {
      // Revert to initial array
      array = [...initialArray];
      renderBars();
      state = 'idle';
      updateUIForState();
      resetStats();
    } else {
      console.error(error);
      state = 'idle';
      updateUIForState();
    }
  }
}

function pauseSorting() {
  if (state !== 'sorting') return;
  state = 'paused';
  updateUIForState();
  
  // Pause the timer, save elapsed
  stopTimer();
  totalElapsed += performance.now() - startTime;
}

function resumeSorting() {
  if (state !== 'paused') return;
  state = 'sorting';
  updateUIForState();
  
  // Resume the timer
  startTime = performance.now();
  startTimer();
}

function resetSorting() {
  // If actively running, setting state to 'stopped' triggers an error inside await loops,
  // aborting the execution thread cleanly.
  if (state === 'sorting' || state === 'paused') {
    state = 'stopped';
  } else {
    // Revert state
    array = [...initialArray];
    renderBars();
    state = 'idle';
    updateUIForState();
    resetStats();
  }
}

// Update DOM inputs enable/disable status
function updateUIForState() {
  els.stateDisplay.textContent = state.toUpperCase();
  
  // State styling classes
  els.stateDisplay.className = 'stat-value';
  if (state === 'sorting') {
    els.stateDisplay.style.color = 'var(--color-compare-start)';
  } else if (state === 'paused') {
    els.stateDisplay.style.color = 'var(--color-swap-start)';
  } else if (state === 'completed') {
    els.stateDisplay.style.color = 'var(--color-sorted-start)';
  } else {
    els.stateDisplay.style.color = 'var(--text-primary)';
  }

  switch (state) {
    case 'sorting':
      // Button displays
      els.startBtn.style.display = 'none';
      els.pauseBtn.style.display = 'flex';
      els.resumeBtn.style.display = 'none';
      els.resetBtn.style.display = 'flex';
      els.resetBtn.querySelector('span').textContent = 'Abort & Reset';
      
      // Disable Configuration Elements
      els.algoSelect.disabled = true;
      els.sizeSlider.disabled = true;
      els.directionAsc.disabled = true;
      els.directionDesc.disabled = true;
      els.customInput.disabled = true;
      els.generateBtn.disabled = true;
      break;
      
    case 'paused':
      // Button displays
      els.startBtn.style.display = 'none';
      els.pauseBtn.style.display = 'none';
      els.resumeBtn.style.display = 'flex';
      els.resetBtn.style.display = 'flex';
      els.resetBtn.querySelector('span').textContent = 'Abort & Reset';
      
      // Disable Configuration Elements
      els.algoSelect.disabled = true;
      els.sizeSlider.disabled = true;
      els.directionAsc.disabled = true;
      els.directionDesc.disabled = true;
      els.customInput.disabled = true;
      els.generateBtn.disabled = true;
      break;
      
    case 'completed':
    case 'idle':
    default:
      // Button displays
      els.startBtn.style.display = 'flex';
      els.pauseBtn.style.display = 'none';
      els.resumeBtn.style.display = 'none';
      els.resetBtn.style.display = 'flex';
      els.resetBtn.querySelector('span').textContent = 'Reset Array';
      
      // Re-enable Configuration Elements
      els.algoSelect.disabled = false;
      els.sizeSlider.disabled = false;
      els.directionAsc.disabled = false;
      els.directionDesc.disabled = false;
      els.customInput.disabled = false;
      els.generateBtn.disabled = false;
      break;
  }
}

// ==========================================
// 7. Visualization Helper Callbacks
// ==========================================
function getVisualizerHelpers() {
  return {
    compare: async (idx1, idx2) => {
      await checkInterruptState();
      
      highlightBar(idx1, 'comparing');
      highlightBar(idx2, 'comparing');
      
      comparisons++;
      els.comparisonsDisplay.textContent = comparisons;
      
      await runDelay();
      
      const v1 = array[idx1];
      const v2 = array[idx2];
      
      removeHighlight(idx1, 'comparing');
      removeHighlight(idx2, 'comparing');
      
      // Return true if ordering is incorrect (needs swap)
      return direction === 'asc' ? v1 > v2 : v1 < v2;
    },
    
    compareWithValue: async (idx, val) => {
      await checkInterruptState();
      
      highlightBar(idx, 'comparing');
      
      comparisons++;
      els.comparisonsDisplay.textContent = comparisons;
      
      await runDelay();
      
      const valAtIdx = array[idx];
      
      removeHighlight(idx, 'comparing');
      
      // For insertion sort: returns true if array value needs to shift past key
      return direction === 'asc' ? valAtIdx > val : valAtIdx < val;
    },
    
    compareValues: async (idx1, idx2, val1, val2) => {
      await checkInterruptState();
      
      highlightBar(idx1, 'comparing');
      highlightBar(idx2, 'comparing');
      
      comparisons++;
      els.comparisonsDisplay.textContent = comparisons;
      
      await runDelay();
      
      removeHighlight(idx1, 'comparing');
      removeHighlight(idx2, 'comparing');
      
      // Stable check: returns true if val1 should sit left of val2
      return direction === 'asc' ? val1 <= val2 : val1 >= val2;
    },
    
    swap: async (idx1, idx2) => {
      await checkInterruptState();
      
      highlightBar(idx1, 'swapping');
      highlightBar(idx2, 'swapping');
      
      // Perform the swap
      const temp = array[idx1];
      array[idx1] = array[idx2];
      array[idx2] = temp;
      
      // Visual Swap in DOM heights
      updateDOMBarHeight(idx1, array[idx1]);
      updateDOMBarHeight(idx2, array[idx2]);
      
      swaps++;
      els.swapsDisplay.textContent = swaps;
      
      await runDelay();
      
      removeHighlight(idx1, 'swapping');
      removeHighlight(idx2, 'swapping');
    },
    
    writeValue: async (idx, val) => {
      await checkInterruptState();
      
      highlightBar(idx, 'swapping');
      
      // Perform overwrite
      array[idx] = val;
      updateDOMBarHeight(idx, val);
      
      swaps++;
      els.swapsDisplay.textContent = swaps;
      
      await runDelay();
      
      removeHighlight(idx, 'swapping');
    }
  };
}

// ==========================================
// 8. Visualizer Control Loop Operations
// ==========================================
async function checkInterruptState() {
  if (state === 'stopped') {
    throw new Error('SORT_STOPPED');
  }
  while (state === 'paused') {
    await new Promise(resolve => setTimeout(resolve, 50));
    if (state === 'stopped') {
      throw new Error('SORT_STOPPED');
    }
  }
}

async function runDelay() {
  await new Promise(resolve => setTimeout(resolve, delay));
}

// ==========================================
// 9. DOM Manipulation Helpers
// ==========================================
function highlightBar(index, className) {
  const bars = els.visualizerContainer.children;
  if (bars[index]) {
    bars[index].classList.add(className);
  }
}

function removeHighlight(index, className) {
  const bars = els.visualizerContainer.children;
  if (bars[index]) {
    bars[index].classList.remove(className);
  }
}

function updateDOMBarHeight(index, value) {
  const bars = els.visualizerContainer.children;
  const maxVal = Math.max(...array, 1);
  if (bars[index]) {
    bars[index].style.height = `${(value / maxVal) * 100}%`;
    const textLabel = bars[index].querySelector('.bar-value');
    if (textLabel) {
      textLabel.textContent = value;
    }
  }
}

async function animateSortedCompletion() {
  const bars = els.visualizerContainer.children;
  
  // Sweep green effect from left to right
  // Speed is relative to the size to keep it snappy
  const sweepDelay = Math.max(5, Math.min(50, 400 / size));
  for (let i = 0; i < bars.length; i++) {
    bars[i].classList.add('sorted');
    await new Promise(resolve => setTimeout(resolve, sweepDelay));
  }
  
  // Wait a moment then fade the sorted highlight out
  await new Promise(resolve => setTimeout(resolve, 600));
  for (let i = 0; i < bars.length; i++) {
    bars[i].classList.remove('sorted');
  }
}

// ==========================================
// 10. Timer and Stats Trackers
// ==========================================
function startTimer() {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    const elapsed = totalElapsed + (performance.now() - startTime);
    els.timeDisplay.textContent = `${(elapsed / 1000).toFixed(2)}s`;
  }, 10);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function resetStats() {
  comparisons = 0;
  swaps = 0;
  totalElapsed = 0;
  els.comparisonsDisplay.textContent = '0';
  els.swapsDisplay.textContent = '0';
  els.timeDisplay.textContent = '0.00s';
  stopTimer();
}
