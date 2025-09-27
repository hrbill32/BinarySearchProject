class Utilities
{
    //finished, tested
    static BinarySearch(array, value, sortMode = SortMode.Ascending)
    {
        switch (sortMode)
        {
            case SortMode.Ascending:
                return Utilities.#BinarySearchAscending(array, value);
            case SortMode.Descending:
                return Utilities.#BinarySearchDescending(array, value);
            default:
                throw new Error("Invalid sort mode.");
        }
    }

    //finished, tested
    static #BinarySearchAscending(array,value)
    {
        var left = 0;
        var right = array.length - 1;
        while (left <= right)
        {
            var middle = Math.floor((left + right) / 2);
            if (value == array[middle])
            {
                return middle;
            }
            else if (value < array[middle])
            {
                right = middle - 1;
            }
            else
            {
                left = middle + 1;
            }
        }
        return -1;
    }

    //finished, tested
    static #BinarySearchDescending(array, value)
    {
        var left = 0;
        var right = array.length - 1;
        while (left <= right)
        {
            var middle = Math.floor((left + right) / 2);
            if (value == array[middle])
            {
                return middle;
            }
            else if (value < array[middle])
            {
                left = middle + 1;
            }
            else
            {
                right = middle - 1;
            }
        }
        return -1;
    }
}