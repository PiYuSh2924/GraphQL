import { products } from "../data/products.js";

export const resolvers = {
  Query: {
    products: () => products,
    product: (_, { id }) => {
      return products.find((product) => product.id === id);
    },
    productsByCategory: (_, { category }) => {
      return products.filter((product) => product.category === category);
    },
  },
  Product: {
    // parent is the current product object
    // args contains the limit parameter
    relatedProducts: (parent, { limit }) => {
      // Find other products in the same category
      const related = products.filter(
        (product) =>
          product.category === parent.category && product.id !== parent.id
      );
      // If limit is provided, return only that many products
      return limit ? related.slice(0, limit) : related;
    },
    // parent is the current product object
    // args contains the discountPercentage parameter
    discountedPrice: (parent, { discountPercentage = 0 }) => {
      const discount = parent.price * (discountPercentage / 100);
      return Number((parent.price - discount).toFixed(2));
    },
  },
  Mutation: {
    createProduct: (_, { title, category, price, inStock }) => {
      const newlyCreatedProduct = {
        id: String(
          products.reduce((max, p) => Math.max(max, parseInt(p.id, 10) || 0), 0) + 1
        ),
        title,
        category,
        price,
        inStock,
      };

      products.push(newlyCreatedProduct);
      return newlyCreatedProduct;
    },
    deleteProduct: (_, { id }) => {
      console.log("Trying to delete product with ID:", id);

      // Find the first product with the matching ID
      const index = products.findIndex((product) => product.id === id);

      // If product not found, return null
      if (index === -1) {
        console.log("No product found with ID:", id);
        return null;
      }

      // Remove only the first product found
      const deletedProduct = products[index];
      products.splice(index, 1);
      console.log("Deleted product:", deletedProduct);
      return deletedProduct;
    },
    updateProduct: (_, { id, ...updates }) => {
      const index = products.findIndex((product) => product.id === id);
      if (index === -1) {
        console.log("No product found with ID:", id);
        return null;
      }
      const updatedProduct = {
        ...products[index],
        ...updates,
      };

      products[index] = updatedProduct;
      return updatedProduct;
    },
  },
};
