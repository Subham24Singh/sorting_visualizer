# 🚌 Sorting Algorithm Journey Visualizer

An interactive web-based **Sorting Algorithm Visualizer** that makes sorting algorithms easier to understand through animations, visual comparisons, statistics, and complexity information.

The project provides a visual "journey" through an array while different sorting algorithms rearrange its elements. A moving bus animation represents the progress of the algorithm, while the bars below show the actual state of the array.

## ✨ Features

* 📊 Visualizes multiple sorting algorithms
* 🎨 Animated bar-based representation of array elements
* 🚌 Bus journey animation showing sorting progress
* ⚡ Adjustable animation speed
* 🔄 Generate a new random array using **Reset**
* 📈 Displays sorting statistics
* 🧮 Counts comparisons and array accesses
* 📚 Shows algorithm descriptions and complexity information
* 📱 Responsive layout for smaller screens
* 🌐 Runs directly in a web browser without a build system

## 🧠 Supported Algorithms

The visualizer currently supports five sorting algorithms:

| Algorithm      |  Best Case | Average Case | Worst Case |    Space |
| -------------- | ---------: | -----------: | ---------: | -------: |
| Bubble Sort    |       O(n) |        O(n²) |      O(n²) |     O(1) |
| Selection Sort |      O(n²) |        O(n²) |      O(n²) |     O(1) |
| Insertion Sort |       O(n) |        O(n²) |      O(n²) |     O(1) |
| Merge Sort     | O(n log n) |   O(n log n) | O(n log n) |     O(n) |
| Quick Sort     | O(n log n) |   O(n log n) |      O(n²) | O(log n) |

> The complexity information above is also displayed dynamically inside the application.

## 🎮 How It Works

When the application starts, it generates a random array containing 15 values.

Each value is represented by a vertical bar. The height of a bar corresponds to the value it represents.

During visualization:

* 🟦 **Default bars** represent elements that are not currently being processed.
* 🟨 **Highlighted comparison bars** represent elements currently being compared.
* 🟥 **Highlighted swap/update bars** represent elements being moved or changed.
* 🟩 **Green bars** indicate that sorting has completed.

The application also moves a bus along a visual road to represent the progress of the sorting process.

## 🖥️ User Interface

The interface contains four main sections:

### 1. Algorithm Controls

Select one of the available sorting algorithms:

* Bubble Sort
* Selection Sort
* Merge Sort
* Quick Sort
* Insertion Sort

You can also control the animation speed and start or reset the visualization.

### 2. Sorting Visualization

The array is displayed as a collection of vertical bars.

As the selected algorithm executes, the bars change position and color to make comparisons and modifications easier to follow.

### 3. Statistics

The application displays:

* **Algorithm** — currently selected sorting algorithm
* **Time Taken** — time required for the visualization
* **Comparisons** — number of comparisons performed
* **Array Accesses** — number of array operations tracked by the visualizer

### 4. Algorithm Information

When an algorithm is selected, the application displays:

* Algorithm name
* Description
* Best-case time complexity
* Average-case time complexity
* Worst-case time complexity
* Space complexity

## 🛠️ Technologies Used

This project is intentionally lightweight and uses standard web technologies.

* **HTML5** — application structure
* **CSS3** — styling, layout, animations, and responsive design
* **JavaScript (ES6+)** — sorting algorithms, visualization logic, statistics, and DOM manipulation
* **Google Fonts / Poppins** — application typography

No frontend framework or external JavaScript library is required.


```

### `index.html`

Contains the structure of the application, including:

* Algorithm selector
* Animation speed control
* Start and Reset buttons
* Sorting visualization area
* Statistics panel
* Algorithm information section

### `script.js`

Contains the core functionality of the application:

* Random array generation
* Bar rendering
* Animation handling
* Bus movement
* Statistics tracking
* Algorithm information
* Sorting algorithm implementations

The sorting implementations are asynchronous so that individual operations can be animated instead of sorting the entire array instantly.

### `styles.css`

Contains the visual design of the application, including:

* Responsive layout
* Control-panel styling
* Sorting bars
* Road and bus animation
* Statistics cards
* Algorithm information panel
* Mobile styling

## 🚀 Getting Started

### Prerequisites

You only need a modern web browser such as:

* Google Chrome
* Mozilla Firefox
* Microsoft Edge
* Safari

No Node.js installation or package manager is required.

### Run Locally

Clone the repository:

```bash
git clone https://github.com/Subham24Singh/sorting_visualizer.git
```

Navigate into the project:

```bash
cd sorting_visualizer
```

Then open `index.html` in your browser.

Alternatively, you can use a local development server.

For example, with Python:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## ▶️ Usage

1. Open the application.
2. Select a sorting algorithm from the dropdown.
3. Adjust the **Animation Speed** slider.
4. Click **Start Journey**.
5. Observe the algorithm as it compares and rearranges the array.
6. Monitor the comparison and array-access counters.
7. Read the complexity information for the selected algorithm.
8. Click **Reset** to generate a new random array.

## 🔍 Implementation Overview

The application maintains the array in JavaScript and renders each value as a DOM element.

The general visualization flow is:

```text
Generate Random Array
        │
        ▼
Render Array as Bars
        │
        ▼
Select Sorting Algorithm
        │
        ▼
Start Visualization
        │
        ├── Compare Elements
        │
        ├── Highlight Elements
        │
        ├── Modify / Swap Elements
        │
        ├── Update Statistics
        │
        └── Animate Progress
        │
        ▼
Sorted Array
        │
        ▼
Display Final Statistics
```


## 🎯 Learning Objectives

This project can be useful for students and developers who want to understand:

* How sorting algorithms work
* Differences between sorting approaches
* Divide-and-conquer algorithms
* Time and space complexity
* Array comparisons and swaps
* DOM manipulation with JavaScript
* Asynchronous JavaScript animations
* Interactive data-structure visualizations

