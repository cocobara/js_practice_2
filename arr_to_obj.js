const array = [
    { name: 'width', value: 123 },
    { name: 'height', value: 222 }
    ];

const result={};
array.forEach(item=>{
    result[item.name]=item.value
    
})
alert(result);

