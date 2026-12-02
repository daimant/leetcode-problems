// Accepted 820 / 820 testcases passed Sergey Pomortsev submitted at Jul 02, 2026 15:32
// Solution Runtime 0 ms Beats 100.00% Memory 7.11 MB Beats 56.85%

func concatWithReverse(nums []int) []int {
  var arr = make([]int, len(nums) * 2)

  for i, num := range nums {
    arr[i] = num
    arr[len(nums) * 2 - i - 1] = num
  }

  return arr
}