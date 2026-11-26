export const formatGrade = (n: number) => n.toFixed(1).replace('.', ',')

export const average = (nums: number[]) =>
  nums.length ? nums.reduce((total, n) => total + n, 0) / nums.length : 0

export const formatSigned = (n: number) =>
  `${n >= 0 ? '+' : '−'}${Math.abs(n).toFixed(1).replace('.', ',')}`
