
function fibs(n) {
  if (n <= 0)
    {
      return [];
    }
  if (n === 1)
    {
       return [0];
    }
  const result = [0, 1];
  for (let i = 2; i < n; i++) {
    const next = result[i - 1] + result[i - 2];
    result.push(next);
  }
  return result;
}

function fibsRec(n) { 

  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  const prev = fibsRec(n - 1);
  const next = prev[prev.length - 1] + prev[prev.length - 2];
  return [...prev, next];
}

console.log("fibonacci Series of 8 terms:", fibs(8));       