function findCategory(name, tree) {
  if (tree.name === name) {
    return tree;
  }
  
  for (let subcategory of tree.subcategories) {
    const result = findCategory(name, subcategory);
    if (result) {
      return result;
    }
  }

  return null;
}

const categories = {
  name: "Electronics",
  subcategories: [
    {
      name: "Phones",
      subcategories: [
        { name: "Smartphones", subcategories: [] },
        { name: "Feature Phones", subcategories: [] }
      ]
    },
    {
      name: "Computers",
      subcategories: [
        { name: "Laptops", subcategories: [] },
        { name: "Desktops", subcategories: [] }
      ]
    }
  ]
}
