def get_prefix_sum(nums):
    n = len(nums)
    prefix = [0] * (n + 1)
    print(prefix)
    for i in range(n):
        prefix[i + 1] = prefix[i] + nums[i]
    return prefix

print(get_prefix_sum( [3, 1, 4, 1, 5])) # [0, 3, 4, 8, 9, 14]
