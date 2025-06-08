import gql from "graphql-tag"

export const typeDefs = gql`
    # Product type with MongoDB _id mapped to id field
    type Product {
        id: ID        # Maps to MongoDB's _id field
        title: String!
        category: String!
        price: Float!
        inStock: Boolean!       
    }

    type Query{
        products: [Product!]!
        product(id: ID!): Product
    }

    type Mutation{
        createProduct(
            title: String!
            category: String!
            price: Float!
            inStock: Boolean! 
        ) : Product

        deleteProduct(id: ID!) : Boolean
        updateProduct(
            id: ID!
            title: String
            category: String
            price: Float
            inStock: Boolean
        ) : Product
    }
`