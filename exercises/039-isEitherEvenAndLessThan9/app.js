"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function isEitherEvenAndLessThan9(num1, num2) {
    const isEitherEven = num1 % 2 === 0 || num2 % 2 === 0;
    const areBothLessThan9 = num1 < 9 && num2 < 9;
    return isEitherEven && areBothLessThan9;
}
