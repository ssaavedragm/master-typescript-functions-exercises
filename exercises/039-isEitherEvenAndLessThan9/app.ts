function isEitherEvenAndLessThan9(num1: number, num2: number): boolean {
  const isEitherEven = num1 % 2 === 0 || num2 % 2 === 0;
  const areBothLessThan9 = num1 < 9 && num2 < 9;
  return isEitherEven && areBothLessThan9;
}

export {};
