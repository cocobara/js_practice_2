const users=[
    {
        id:1,
        name:"Vova",
        email:"sadfasf@gmail.com",
    },
    {
        id:2,
        name:"Dima",
        email:"78777hjknn@gmail.com",
    },
    {
        id:3,
        name:"Sasha",
        email:"65444cdd44d4@gmail.com",
    },
    {
        id:4,
        name:"Kolya",
        email:"wooooooowww@gmail.com",
    },
];

let id=Number(prompt(`Введите ID искомого пользователя: `));
function findUserById(users, id){
    let user=users.find(item=>item.id==id);
    typeof user=="undefined"?console.log("Нет такого user"):console.log(user);
}
    findUserById(users, id);