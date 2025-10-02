const products = [
  { name: "Phone", category: "Electronics" },
  { name: "TV", category: "Electronics" },
  { name: "Jeans", category: "Clothing" },
  { name: "T-shirt", category: "Clothing" },
  { name: "Blender", category: "Home" }
];
let elecCount=0;
let clothCount=0;
let homeCount=0;
let newObj={};

function countByCategory(products){
    for (let i=0; i<products.length;i++){
        if (products[i].category=="Electronics"){
            elecCount+=1;
        }
        if (products[i].category=="Clothing"){
            clothCount+=1;
        }
        if (products[i].category=="Home"){
            homeCount+=1;
        }
    }
    newObj={
        Electronics:elecCount,
        Clothing:clothCount,
        Home:homeCount,
    }
    alert(newObj);
}
countByCategory(products);