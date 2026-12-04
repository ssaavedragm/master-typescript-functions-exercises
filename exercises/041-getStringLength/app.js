"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getStringLength(string) {
    let count = 0;
    while (string[count] !== undefined) {
        count++;
    }
    return count;
}
