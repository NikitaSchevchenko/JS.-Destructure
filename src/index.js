const BOOKS = {
    fantazy: [
        {
            id: 1,
            title: "The Witcher: The Last Wish",
            author: "Andrzej Sapkowski",
            year: 1993,
        },
        {
            id: 2,
            title: "It",
            author: "Stephen King",
            year: 1986,
        },
        {
            id: 3,
            title: "Harry Potter and the Sorcerer's Stone",
            author: "J.K. Rowling",
            year: 1997,
        },
        {
            id: 4,
            title: "A Game of Thrones",
            author: "George R.R. Martin",
            year: 1996,
        },
    ],
    scienceFiction: [
        {
            id: 1,
            title: "Ender's Game",
            author: "Orson Scott Card",
            year: 1985,
        },
        {
            id: 2,
            title: "The Martian",
            author: "Andy Weir",
            year: 2011,
        },
        {
            id: 3,
            title: "Foundation",
            author: "Isaac Asimov",
            year: 1951,
        },
        {
            id: 4,
            title: "1984",
            author: "George Orwell",
            year: 1948,
        },
    ],
};

let {
    fantazy: [, , thirdBook],
    scienceFiction: [, , , { author: writer }],
} = BOOKS;

console.log(thirdBook);
console.log(writer);
