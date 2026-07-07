import { autores, libros } from "./data.js";

export const resolvers = {
  Query: {
    autores: () => autores,
    autor: (_, { id }) => autores.find((a) => a.id === id),

    libros: (_, { genero, anio }) =>
      libros.filter(
        (l) =>
          (genero === undefined || l.genero === genero) &&
          (anio === undefined || l.anio === anio)
      ),
    libro: (_, { id }) => libros.find((l) => l.id === id)
  },

  Autor: {
    libros: (autor) => libros.filter((l) => l.autorId === autor.id)
  },

  Libro: {
    autor: (libro) => autores.find((a) => a.id === libro.autorId)
  }
};
