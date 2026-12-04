"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function computeAverageOfNumbers(nums) {
    if (nums.length === 0) {
        return 0;
    }
    let sum = 0;
    for (const num of nums) {
        sum += num;
    }
    return sum / nums.length;
}
