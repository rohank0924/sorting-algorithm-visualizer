# Sorting Algorithm Visualizer & Performance Analyzer (SortVision)

A premium, production-ready, interactive web dashboard built with HTML5, Vanilla CSS3, and ES6 JavaScript to visualize and analyze the execution of key sorting algorithms: **Bubble Sort**, **Insertion Sort**, and **Merge Sort**.

---

## 🌟 Features

- **Dynamic Visualization Engine**: Real-time rendering of sorting passes with custom microsecond color-coding (yellow for comparison, red for swaps/writes, emerald for sorted sweeps).
- **Comprehensive Control Panel**:
  - Speed configuration slider (ranging from 2ms delay to 1000ms delay).
  - Array size sizing slider (ranging from 5 to 100 elements).
  - Custom data loader: Parse your own comma-separated lists (e.g., `45, 12, 89, 23, 6`).
  - Sort direction triggers (Ascending and Descending toggle switches).
  - Control flow state triggers: **Start**, **Pause**, **Resume**, and **Reset/Abort** elements.
- **Microsecond Analytics**: Track comparisons, swaps, write operations, time elapsed, and visualizer state.
- **Complexity Deep-Dive**: Dedicated knowledge tab detailing descriptions, pros/cons, real-world usage, complexities, and pseudocode for all algorithms.
- **Comparison Matrix**: Complete side-by-side complexity and properties table.
- **Premium Glassmorphism Design**: Glow animations, smooth transitions, responsive sizing, and full Light/Dark mode transitions.

---

## 📂 Folder Structure

```text
Sorting-Algorithm-Visualizer/
│
├── index.html            # Main dashboard structural layouts & tabs
├── style.css             # Glassmorphic themes, sliders, animations, & variables
├── script.js             # UI controller, state machines, & visualizer callbacks
├── README.md             # Project documentation
│
├── assets/
│   ├── images/           # Application screenshots (placeholders)
│   └── icons/            # SVG static icon representations
│
└── algorithms/
    ├── bubbleSort.js     # Bubble Sort implementation
    ├── insertionSort.js  # Insertion Sort implementation
    └── mergeSort.js      # Merge Sort implementation
```

---

## 🚀 How to Run the Project in VS Code

Because this project uses native **ES6 modules** (`import`/`export` keywords in browser JavaScript) to ensure clean separation of concerns, the browser requires the files to be served via an HTTP protocol rather than raw filesystem loading (`file://`).

Follow these simple steps:
1. Open the project folder in **Visual Studio Code**.
2. Install the **Live Server** extension (by Ritwick Dey) if you haven't already.
3. Right-click `index.html` and choose **"Open with Live Server"** (or click the **"Go Live"** button at the bottom-right corner of VS Code).
4. The dashboard will launch instantly in your default web browser (usually at `http://127.0.5.1:5500/index.html`).

---

## 💻 Browser Requirements

Works optimally in all modern web browsers supporting ES6 Modules and backdrop filters:
- **Google Chrome** (Version 61+)
- **Microsoft Edge** (Version 79+)
- **Mozilla Firefox** (Version 60+)
- **Safari** (Version 11.1+)

*Note: Internet Explorer is not supported.*

---

## 📸 Screenshots

*(Screenshots can be stored in the `/assets/images` directory)*

### Light Theme Dashboard
![Light Theme Placeholder](assets/images/light_theme.png)

### Dark Theme Dashboard
![Dark Theme Placeholder](assets/images/dark_theme.png)

---

## 🔮 Future Scope

1. **Additional Algorithms**: Implement Quick Sort, Heap Sort, Radix Sort, and Shell Sort.
2. **Step-by-Step Debugger**: Introduce a mode that highlights the active line of pseudocode as the visualizer processes it.
3. **Sound Effects**: Add dynamic synthesizer audio feedback where pitch is determined by the value of the active element being compared.
4. **Compare Mode**: Enable two visualizers to run simultaneously side-by-side on the same random array to visually demonstrate the performance difference.
