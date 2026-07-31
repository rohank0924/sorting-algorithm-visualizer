/**
 * Bubble Sort algorithm implementation for the visualizer.
 * @param {number[]} arr - The array to sort.
 * @param {Object} helpers - Visualizer helper callbacks.
 * @param {Function} helpers.compare - Visualizer comparison helper. Returns true if elements need swapping.
 * @param {Function} helpers.swap - Visualizer swap helper. Updates UI.
 */
export async function bubbleSort(arr, helpers) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      // compare(idx1, idx2) returns true if elements are in incorrect order
      if (await helpers.compare(j, j + 1)) {
        await helpers.swap(j, j + 1);
        swapped = true;
      }
    }
    // If no elements were swapped in this pass, the array is sorted
    if (!swapped) break;
  }
}
