class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const numsSet = new Set();
        for(let i = 0; i < nums.length; i++) {
            if(numsSet.has(nums[i])) {
                return true
            }
            numsSet.add(nums[i])
        }
        return false;
    }
}

// TC: O(n)
// SC: O(n)
