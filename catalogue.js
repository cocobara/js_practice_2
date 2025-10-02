const catalogue=[
    {
        name:'biba',
        price:100,
        category:'friend',
        
    },
    {
        name:'boba',
        price:150,
        category:'friend',
     
    },
    {
        name:'bebra',
        price:10,
        category:'enemy',
    },
    {
        name:'durka',
        price:110,
        category:'enemy',
    },
];

let сategory=prompt(`enter the category name: `);

function getTotalPriceByCategory(category){
    let newCatalogue=catalogue.filter(item=>item.category==сategory);
    let ageSum=0;
    for (let i=0; i<newCatalogue.length;i++){
        ageSum+=newCatalogue[i].price;
        }
    alert(ageSum);
}
getTotalPriceByCategory();