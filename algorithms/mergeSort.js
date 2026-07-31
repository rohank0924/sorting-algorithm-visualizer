/**
 * Merge Sort algorithm implementation for the visualizer.
 * @param {number[]} arr - The array to sort.
 * @param {Object} helpers - Visualizer helper callbacks.
 * @param {Function} helpers.compareValues - Compares two values and highlights their visual indicators.
 * @param {Function} helpers.writeValue - Overwrites the value at a specific index in the DOM.
 */
export async function mergeSort(arr, helpers = {}) {
  const n = arr.length;

  const compareValues = helpers.compareValues || (async (_idx1, _idx2, val1, val2) => val1 <= val2);
  const writeValue = helpers.writeValue || (async (idx, val) => {
    arr[idx] = val;
  });

  async function merge(start, mid, end) {
    const left = arr.slice(start, mid + 1);
    const right = arr.slice(mid + 1, end + 1);
    let i = 0, j = 0, k = start;

    while (i < left.length && j < right.length) {
      const shouldTakeLeft = await compareValues(start + i, mid + 1 + j, left[i], right[j]);
      if (shouldTakeLeft) {
        await writeValue(k, left[i]);
        arr[k] = left[i];
        i++;
      } else {
        await writeValue(k, right[j]);
        arr[k] = right[j];
        j++;
      }
      k++;
    }

    while (i < left.length) {
      await writeValue(k, left[i]);
      arr[k] = left[i];
      i++;
      k++;
    }

    while (j < right.length) {
      await writeValue(k, right[j]);
      arr[k] = right[j];
      j++;
      k++;
    }
  }

  async function divide(start, end) {
    if (start >= end) return;
    const mid = Math.floor((start + end) / 2);
    await divide(start, mid);
    await divide(mid + 1, end);
    await merge(start, mid, end);
  }

  await divide(0, n - 1);
}
