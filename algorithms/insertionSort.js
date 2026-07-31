/**
 * Insertion Sort algorithm implementation for the visualizer.
 * @param {number[]} arr - The array to sort.
 * @param {Object} helpers - Visualizer helper callbacks.
 * @param {Function} helpers.compareWithValue - Compares array value at index with a target value.
 * @param {Function} helpers.writeValue - Overwrites the value at a specific index in the DOM.
 */
export async function insertionSort(arr, helpers) {
  const n = arr.length;
  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;
    
    // Compare element at j with key. 
    // Returns true if arr[j] > key (ascending) or arr[j] < key (descending)
    while (j >= 0 && await helpers.compareWithValue(j, key)) {
      // Shift element at j to j + 1
      await helpers.writeValue(j + 1, arr[j]);
      arr[j + 1] = arr[j];
      j--;
    }
    // Place key in its sorted position
    await helpers.writeValue(j + 1, key);
    arr[j + 1] = key;
  }
}
