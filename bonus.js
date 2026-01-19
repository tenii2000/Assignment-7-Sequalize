const removeElement = function(nums, ele) {
    let removedItem = 0;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== ele) {
            nums[removedItem] = nums[i];
            removedItem++;
        }
    }
    return removedItem;
};
console.log(removeElement([1,5,7,0],0))