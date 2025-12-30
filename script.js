// DOM elements
const barContainer = document.getElementById("bar-container");
const road = document.getElementById('road');
const bus = document.getElementById('bus');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const algorithmSelect = document.getElementById('algorithm');
const speedControl = document.getElementById('speed');

// Stats elements
const algoNameEl = document.getElementById('algo-name');
const timeTakenEl = document.getElementById('time-taken');
const comparisonsEl = document.getElementById('comparisons');
const arrayAccessesEl = document.getElementById('array-accesses');

// Info elements
const infoTitleEl = document.getElementById('info-title');
const infoDescriptionEl = document.getElementById('info-description');
const complexityInfoEl = document.getElementById('complexity-info');

// Global variables
let array = [];
let isSorting = false;
let roadWidth = road.offsetWidth;
const busWidth = bus.offsetWidth;
const animationSpeed = () => (101 - speedControl.value) * 2;

// Algorithm information
const algorithmInfo = {
  bubble: {
    name: "Bubble Sort",
    description: "Bubble Sort is a simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted.",
    complexity: {
      "Time (Best)": "O(n)",
      "Time (Average)": "O(n²)",
      "Time (Worst)": "O(n²)",
      "Space": "O(1)"
    }
  },
  selection: {
    name: "Selection Sort",
    description: "Selection Sort divides the input list into two parts: a sorted sublist and an unsorted sublist. The algorithm repeatedly finds the minimum element from the unsorted part and moves it to the end of the sorted part.",
    complexity: {
      "Time (Best)": "O(n²)",
      "Time (Average)": "O(n²)",
      "Time (Worst)": "O(n²)",
      "Space": "O(1)"
    }
  },
  merge: {
    name: "Merge Sort",
    description: "Merge Sort is a divide-and-conquer algorithm that divides the input array into two halves, recursively sorts each half, and then merges the two sorted halves.",
    complexity: {
      "Time (Best)": "O(n log n)",
      "Time (Average)": "O(n log n)",
      "Time (Worst)": "O(n log n)",
      "Space": "O(n)"
    }
  },
  quick: {
    name: "Quick Sort",
    description: "Quick Sort is a divide-and-conquer algorithm that picks an element as pivot and partitions the array around the pivot, placing smaller elements before it and larger elements after it. The process is repeated recursively for the sub-arrays.",
    complexity: {
      "Time (Best)": "O(n log n)",
      "Time (Average)": "O(n log n)",
      "Time (Worst)": "O(n²)",
      "Space": "O(log n)"
    }
  },
  insertion: {
    name: "Insertion Sort",
    description: "Insertion Sort builds the final sorted array one item at a time by repeatedly taking the next item and inserting it into the correct position in the already-sorted part of the array.",
    complexity: {
      "Time (Best)": "O(n)",
      "Time (Average)": "O(n²)",
      "Time (Worst)": "O(n²)",
      "Space": "O(1)"
    }
  }
};

// Initialize the visualization
function init() {
  updateAlgorithmInfo();
  generateNewArray();
  window.addEventListener('resize', () => {
    roadWidth = road.offsetWidth;
  });
}

// Update algorithm information display
function updateAlgorithmInfo() {
  const algo = algorithmSelect.value;
  const info = algorithmInfo[algo];
  
  infoTitleEl.textContent = info.name;
  infoDescriptionEl.textContent = info.description;
  
  let complexityHTML = '<h4>Complexity:</h4><ul>';
  for (const [key, value] of Object.entries(info.complexity)) {
    complexityHTML += `<li><strong>${key}:</strong> ${value}</li>`;
  }
  complexityHTML += '</ul>';
  
  complexityInfoEl.innerHTML = complexityHTML;
  algoNameEl.textContent = info.name;
}

// Generate a new random array
function generateNewArray(length = 15) {
  array = Array.from({ length }, () => Math.floor(Math.random() * 100) + 5);
  renderBars();
}

// Render the bars in the bar container
function renderBars() {
  barContainer.innerHTML = '';
  const maxHeight = Math.max(...array);
  
  array.forEach((value, index) => {
    const bar = document.createElement('div');
    bar.className = 'bar';
    bar.style.height = `${(value / maxHeight) * 100}%`;
    
    const label = document.createElement('div');
    label.className = 'bar-label';
    label.textContent = value;
    
    bar.appendChild(label);
    barContainer.appendChild(bar);
  });
}

// Update the bars visualization
async function updateBars(highlightIndices = [], compareIndices = []) {
  const bars = document.querySelectorAll('.bar');
  const maxHeight = Math.max(...array);
  
  // Reset all bars to default color
  bars.forEach(bar => {
    bar.style.background = 'linear-gradient(to top, var(--primary-color), var(--accent-color))';
  });
  
  // Highlight bars being compared
  compareIndices.forEach(i => {
    if (bars[i]) {
      bars[i].style.background = 'linear-gradient(to top, var(--warning-color), #ffc107)';
    }
  });
  
  // Highlight bars being swapped
  highlightIndices.forEach(i => {
    if (bars[i]) {
      bars[i].style.background = 'linear-gradient(to top, var(--danger-color), #f44336)';
    }
  });
  
  // Update heights and labels
  array.forEach((value, index) => {
    if (bars[index]) {
      bars[index].style.height = `${(value / maxHeight) * 100}%`;
      bars[index].querySelector('.bar-label').textContent = value;
    }
  });
  
  await sleep(animationSpeed());
}

// Animate the bus movement
async function animateBus(progress) {
  const newLeft = (progress / 100) * (roadWidth - busWidth);
  bus.style.left = `${newLeft}px`;
  await sleep(animationSpeed() / 2);
}

// Helper function for sleep
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Reset the visualization
function resetVisualization() {
  if (isSorting) return;
  
  generateNewArray();
  bus.style.left = '0px';
  
  // Reset stats
  timeTakenEl.textContent = '0s';
  comparisonsEl.textContent = '0';
  arrayAccessesEl.textContent = '0';
}

// Start the visualization
async function startVisualization() {
  if (isSorting) return;
  
  isSorting = true;
  startBtn.disabled = true;
  resetBtn.disabled = true;
  
  // Reset bus position
  bus.style.left = '0px';
  
  // Reset stats
  let comparisons = 0;
  let arrayAccesses = 0;
  const startTime = performance.now();
  
  // Get selected algorithm
  const algorithm = algorithmSelect.value;
  
  // Perform sorting based on selected algorithm
  switch (algorithm) {
    case 'bubble':
      await bubbleSort();
      break;
    case 'selection':
      await selectionSort();
      break;
    case 'merge':
      await mergeSort();
      break;
    case 'quick':
      await quickSort();
      break;
    case 'insertion':
      await insertionSort();
      break;
  }
  
  // Complete the bus journey
  await animateBus(100);
  
  // Calculate and display stats
  const endTime = performance.now();
  const duration = ((endTime - startTime) / 1000).toFixed(2);
  timeTakenEl.textContent = `${duration}s`;
  comparisonsEl.textContent = comparisons;
  arrayAccessesEl.textContent = arrayAccesses;
  
  // Highlight all bars as sorted
  const bars = document.querySelectorAll('.bar');
  for (const bar of bars) {
    bar.style.background = 'linear-gradient(to top, var(--success-color), #4caf50)';
    await sleep(20);
  }
  
  isSorting = false;
  startBtn.disabled = false;
  resetBtn.disabled = false;
  
  // Helper functions for counting comparisons and accesses
  function compare() {
    comparisons++;
    comparisonsEl.textContent = comparisons;
  }
  
  function access() {
    arrayAccesses++;
    arrayAccessesEl.textContent = arrayAccesses;
  }
  
  // Sorting algorithms implementation
  async function bubbleSort() {
    let n = array.length;
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        access();
        access();
        compare();
        await updateBars([], [j, j + 1]);
        await animateBus((j / (n - i - 1)) * 100);
        
        if (array[j] > array[j + 1]) {
          [array[j], array[j + 1]] = [array[j + 1], array[j]];
          await updateBars([j, j + 1], []);
        }
      }
    }
  }
  
  async function selectionSort() {
    let n = array.length;
    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < n; j++) {
        access();
        access();
        compare();
        await updateBars([], [minIdx, j]);
        await animateBus((j / n) * 100);
        
        if (array[j] < array[minIdx]) {
          minIdx = j;
        }
      }
      if (minIdx !== i) {
        [array[i], array[minIdx]] = [array[minIdx], array[i]];
        await updateBars([i, minIdx], []);
      }
    }
  }
  
  async function mergeSort() {
    await mergeSortHelper(0, array.length - 1);
    
    async function mergeSortHelper(l, r) {
      if (l >= r) return;
      
      const m = Math.floor((l + r) / 2);
      await mergeSortHelper(l, m);
      await mergeSortHelper(m + 1, r);
      await merge(l, m, r);
    }
    
    async function merge(l, m, r) {
      const n1 = m - l + 1;
      const n2 = r - m;
      
      const L = new Array(n1);
      const R = new Array(n2);
      
      for (let i = 0; i < n1; i++) {
        L[i] = array[l + i];
        access();
      }
      for (let j = 0; j < n2; j++) {
        R[j] = array[m + 1 + j];
        access();
      }
      
      let i = 0, j = 0, k = l;
      
      while (i < n1 && j < n2) {
        compare();
        await updateBars([], [l + i, m + 1 + j]);
        await animateBus((k / array.length) * 100);
        
        if (L[i] <= R[j]) {
          array[k] = L[i];
          i++;
        } else {
          array[k] = R[j];
          j++;
        }
        access();
        k++;
        await updateBars([k - 1], []);
      }
      
      while (i < n1) {
        array[k] = L[i];
        i++;
        k++;
        access();
        await updateBars([k - 1], []);
      }
      
      while (j < n2) {
        array[k] = R[j];
        j++;
        k++;
        access();
        await updateBars([k - 1], []);
      }
    }
  }
  
  async function quickSort() {
    await quickSortHelper(0, array.length - 1);
    
    async function quickSortHelper(low, high) {
      if (low < high) {
        const pi = await partition(low, high);
        await quickSortHelper(low, pi - 1);
        await quickSortHelper(pi + 1, high);
      }
    }
    
    async function partition(low, high) {
      const pivot = array[high];
      access();
      let i = low - 1;
      
      for (let j = low; j < high; j++) {
        access();
        compare();
        await updateBars([], [j, high]);
        await animateBus((j / array.length) * 100);
        
        if (array[j] < pivot) {
          i++;
          [array[i], array[j]] = [array[j], array[i]];
          await updateBars([i, j], []);
        }
      }
      
      [array[i + 1], array[high]] = [array[high], array[i + 1]];
      await updateBars([i + 1, high], []);
      return i + 1;
    }
  }
  
  async function insertionSort() {
    for (let i = 1; i < array.length; i++) {
      let key = array[i];
      access();
      let j = i - 1;
      
      while (j >= 0 && array[j] > key) {
        access();
        compare();
        await updateBars([], [j, j + 1]);
        await animateBus((i / array.length) * 100);
        
        array[j + 1] = array[j];
        j--;
        await updateBars([j + 1], []);
      }
      
      array[j + 1] = key;
      await updateBars([j + 1], []);
    }
  }
}

// Event listeners
algorithmSelect.addEventListener('change', updateAlgorithmInfo);

// Initialize the app
init();