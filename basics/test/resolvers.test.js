import { test } from "node:test";
import assert from "node:assert/strict";
import { ApolloServer } from "@apollo/server";
import { typeDefs } from "../src/graphql/schema.js";
import { resolvers } from "../src/graphql/resolvers.js";
import { products } from "../src/data/products.js";

const server = new ApolloServer({ typeDefs, resolvers });
const run = async (query, variables) => {
  const res = await server.executeOperation({ query, variables });
  assert.equal(res.body.kind, "single");
  return res.body.singleResult;
};

const CREATE = `mutation($t:String!,$c:String!,$p:Float!,$s:Boolean!){
  createProduct(title:$t,category:$c,price:$p,inStock:$s){ id title }
}`;

test("createProduct works when the product list is empty", async () => {
  const saved = products.splice(0, products.length);
  try {
    const r = await run(CREATE, { t: "First", c: "Misc", p: 1, s: true });
    assert.equal(r.errors, undefined);
    assert.equal(r.data.createProduct.id, "1");
  } finally {
    products.splice(0, products.length, ...saved);
  }
});

test("createProduct never reuses an existing id", async () => {
  const saved = products.splice(0, products.length);
  products.push({ id: "5", title: "A", category: "X", price: 1, inStock: true });
  products.push({ id: "2", title: "B", category: "X", price: 1, inStock: true });
  try {
    const r = await run(CREATE, { t: "C", c: "X", p: 1, s: true });
    assert.equal(r.data.createProduct.id, "6");
  } finally {
    products.splice(0, products.length, ...saved);
  }
});

test("discountedPrice applies the percentage", async () => {
  const r = await run(`{ product(id:"1"){ discountedPrice(discountPercentage:10) } }`);
  assert.equal(r.data.product.discountedPrice, 891.86);
});

test("relatedProducts excludes the product itself", async () => {
  const r = await run(`{ product(id:"1"){ relatedProducts{ id } } }`);
  assert.deepEqual(r.data.product.relatedProducts, []);
});

test("deleteProduct returns null for unknown id", async () => {
  const r = await run(`mutation{ deleteProduct(id:"999"){ id } }`);
  assert.equal(r.data.deleteProduct, null);
});
