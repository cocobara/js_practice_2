function flat(arr, depth = 1) {
  const newArr = [];
  arr.forEach((each) => {
    if (Array.isArray(each) && depth > 0) {
      newArr.push(...flat(each, depth - 1));
    } else {
      newArr.push(each);
    }
  });
  return newArr;
}