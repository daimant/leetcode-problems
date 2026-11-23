// Accepted 1045 / 1045 testcases passed Sergey Pomortsev submitted at Mar 31, 2026 22:33
// Solution Runtime 0 ms Beats 100.00% Memory 58.30 MB Beats 33.04%

function dominantIndices(nums: number[]): number {
  let sum = nums.reduce((acc, curr) => acc + curr, 0);
  let result = 0;

  for (let i = 0; i < nums.length - 1; i++) {
    sum -= nums[i];
    if (nums[i] > sum / (nums.length - 1 - i)) result++;
  }

  return result;
};