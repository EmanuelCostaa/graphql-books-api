import { books } from "../data/books.js";

export const bookResolvers = {
  Query: {
    books: () => books,
    book: (_: any, { id }: { id: string }) =>
      books.find((book) => book.id === id),
  },

  Mutation: {
    addBook: (_: any, { title, author }: { title: string; author: string }) => {
      const newBook = {
        id: String(books.length + 1),
        title,
        author,
      };
      books.push(newBook);
      return newBook;
    },

    updateBook: (_: any, { id, title, author }: any) => {
      const book = books.find((b) => b.id === id);
      if (!book) return null;

      if (title) book.title = title;
      if (author) book.author = author;
      return book;
    },

    deleteBook: (_: any, { id }: { id: string }) => {
      const index = books.findIndex((b) => b.id === id);
      if (index === -1) return false;

      books.splice(index, 1);
      return true;
    },
  },
};
