function checkAge(name: string, age: number): string {
  if (age >= 21) {
    return `Welcome, ${name}!`;
  }
  return `Go home, ${name}!`;
}

export {};
