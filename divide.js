function divide(a, b) {
  if (b === 0) {
    throw new Error('Деление на ноль невозможно');
  }
  console.log(`${a} / ${b} = ${a / b}`);
  return a / b;
}

module.exports = divide;
