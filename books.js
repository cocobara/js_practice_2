const books = [
  {
    title: "Мастер и Маргарита",
    author: "Михаил Булгаков",
    genres: ["роман", "фантастика", "сатира"],
    isRead: true
  },
  {
    title: "1984",
    author: "Джордж Оруэлл",
    genres: ["антиутопия", "научная фантастика", "политическая литература"],
    isRead: false
  },
  {
    title: "Преступление и наказание",
    author: "Фёдор Достоевский",
    genres: ["роман", "психологическая драма", "философия"],
    isRead: false
  },
  {
    title: "Гарри Поттер и философский камень",
    author: "Джоан Роулинг",
    genres: ["фэнтези", "приключения", "детская литература"],
    isRead: true
  },
  {
    title: "Маленький принц",
    author: "Антуан де Сент-Экзюпери",
    genres: ["философская сказка", "притча", "детская литература"],
    isRead: false
  },
  // Новые книги с совпадениями по жанрам
  {
    title: "Скотный двор",
    author: "Джордж Оруэлл",
    genres: ["сатира", "антиутопия", "политическая литература"],
    isRead: false
  },
  {
    title: "Властелин колец: Братство кольца",
    author: "Дж. Р. Р. Толкин",
    genres: ["фэнтези", "приключения", "роман"],
    isRead: false
  },
  {
    title: "Идиот",
    author: "Фёдор Достоевский",
    genres: ["роман", "психологическая драма", "философия"],
    isRead: true
  },
  {
    title: "Алиса в Стране чудес",
    author: "Льюис Кэрролл",
    genres: ["фантастика", "детская литература", "притча"],
    isRead: false
  },
  {
    title: "451 градус по Фаренгейту",
    author: "Рэй Брэдбери",
    genres: ["антиутопия", "научная фантастика", "роман"],
    isRead: false
  }
];

let needGenre=prompt(`enter the required genre: `)
function getBooksByGenre(genre){
    let arr=books.filter(item=>item.genres.includes(needGenre));
    alert(arr);
}

let title=prompt(`enter the name of book: `)
function markAsRead(title){
    for (let i=0;i<books.length;i++){
        if (books[i].title==title){
            if(books[i].isRead===true){
                alert(`this book has already been read`)
            }
            books[i].isRead=true;
        }
    }
}

getBooksByGenre();
markAsRead();