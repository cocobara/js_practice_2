function memo(func) {
  let cache = {};
  return function(...args) {
    const key = args.join('_');
    if (cache[key] === undefined) {
      cache[key] = func(...args);
    }
    return cache[key];
  };
}