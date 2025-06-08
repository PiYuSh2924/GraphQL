import gql from "graphql-tag";

// ! is to specify that the field can't be null.

export const typeDefs = gql`
    type Product {
        id: ID!        
        title: String!
        category: String!
        price: Float!
        inStock: Boolean!
        relatedProducts(limit: Int): [Product!]!
        discountedPrice(discountPercentage: Float): Float
    }

    type Query {
        products: [Product!]!
        product(id: ID!): Product
        productsByCategory(category: String!): [Product!]!
    }
        
    type Mutation{
        createProduct(
            title: String!
            category: String!
            price: Float!
            inStock: Boolean!
        ) : Product

        deleteProduct(id: ID!) : Product

        updateProduct(
            id: ID!
            title: String     
            category: String
            price: Float
            inStock: Boolean
        ) : Product
    }
`