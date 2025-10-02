const salaries = {
  Alice: 500,
  Bob: 700,
  Charlie: 300
};

let sumSalary=0;
function getTotalSalary(obj){
    for (let key in salaries){
        sumSalary+=salaries[key];
        
    }
    
alert(sumSalary);
}

getTotalSalary();