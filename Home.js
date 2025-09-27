Main();

//finished, tested
function Main()
{
    document.getElementById("TestButton").addEventListener("click", TestButton_Click);
}

//finished, tested
function TestButton_Click()
{
    var array1 = [1, 2, 5, 9, 10];
    var index1 = Utilities.BinarySearch(array1, 2);
    alert(`index1: ${index1}`);
    var array2 = [9, 5, 4, 1, 0];
    var index2 = Utilities.BinarySearch(array2, 1, SortMode.Descending);
    alert(`index2: ${index2}`);
}