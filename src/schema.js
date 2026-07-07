export const typeDefs = `#graphql
  type Autor {
    id: ID!
    nombre: String!
    nacionalidad: String
    libros: [Libro!]!
  }

  type Libro {
    id: ID!
    titulo: String!
    anio: Int
    genero: String
    autor: Autor!
  }

  type Query {
    autores: [Autor!]!
    autor(id: ID!): Autor

    libros(genero: String, anio: Int): [Libro!]!
    libro(id: ID!): Libro
  }
`;
