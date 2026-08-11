class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const res ={}
        for(let word of strs) {
            const count = new Array(26).fill(0)
            for (let c of word) {
                count[c.charCodeAt(0) - 97] += 1
            }
            const key = count.join(',')
            if(!res[count]) {
                res[count] = []
            }
            res[count].push(word)
        }
        return Object.values(res)
    }
}
