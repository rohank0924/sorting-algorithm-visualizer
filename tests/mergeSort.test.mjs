import assert from 'node:assert/strict';
import { mergeSort } from '../algorithms/mergeSort.js';

const sample = [38, 27, 43, 3, 9, 82, 10];
const sorted = [...sample].sort((a, b) => a - b);

await mergeSort(sample);
assert.deepEqual(sample, sorted, 'mergeSort should sort an array without visualizer helpers');

console.log('mergeSort regression test passed');
