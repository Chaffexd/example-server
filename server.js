import express from "express";
import cors from "cors";
import { graphqlHTTP } from "express-graphql";
import { buildSchema } from "graphql";

const app = express();
app.use(cors());
app.use(express.json());

// example products
const products = [
  {
    id: "sensodyne-rapid-relief",
    title: "Sensodyne Rapid Relief Toothpaste 75ml",
    brand: "Haleon",
    category: "Dental Care",
    range: "Sensodyne",
    description:
      "Clinically proven relief for sensitive teeth in just 60 seconds.",
    price: 5.99,
    currency: "GBP",
    image:
      "https://www.dentalsky.com/media/catalog/product/cache/bc2ee718dcf659e638b606e89cf2125c/5/0/5054563023803_t132_sensodyne_rapid_relief_toothpaste_75ml.png",
    ingredients: ["Potassium nitrate", "Fluoride"],
    availability: "in_stock",
  },
  {
    id: "sensodyne-pronamel-intensive",
    title: "Sensodyne Pronamel Intensive Enamel Repair 75ml",
    brand: "Haleon",
    range: "Pronamel",
    category: "Dental Care",
    description:
      "Strengthens and repairs acid-weakened enamel to protect against everyday acids.",
    price: 6.49,
    currency: "GBP",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXo8TeUiKr8HIFfyOl6EbdExd0PRU_RbJ_NQ&s",
    ingredients: ["Sodium fluoride", "Hydrated silica"],
    availability: "in_stock",
  },
  {
    id: "parodontax-extra-fresh",
    title: "Parodontax Extra Fresh Toothpaste 75ml",
    brand: "Haleon",
    range: "Parodontax",
    category: "Dental Care",
    description:
      "Helps stop and prevent bleeding gums with long-lasting fresh breath.",
    price: 4.99,
    currency: "GBP",
    image:
      "https://i-cf65.ch-static.com/content/dam/cf-consumer-healthcare/parodontax-v3/en_SG/pdx-sg-product-images/555x555/Parodontax_Extra_Fresh.jpg?auto=format",
    ingredients: ["Sodium bicarbonate", "Fluoride"],
    availability: "in_stock",
  },
];

// routes

// GET all products
app.get("/products", (req, res) => {
  res.json({
    data: products,
    count: products.length,
  });
});

// GET single product by ID
app.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

// Collections
app.get("/collections", (req, res) => {
  res.json([
    {
      id: "sensodyne",
      title: "Sensodyne Collection",
      products: products
        .filter((p) => p.range === "Sensodyne")
        .map((p) => p.id),
    },
    {
      id: "pronamel",
      title: "Pronamel Collection",
      products: products.filter((p) => p.range === "Pronamel").map((p) => p.id),
    },
    {
      id: "parodontax",
      title: "Parodontax Collection",
      products: products
        .filter((p) => p.range === "Parodontax")
        .map((p) => p.id),
    },
  ]);
});

// Start server
const PORT = 4000;

const schema = buildSchema(`
  type Query {
    products: [Product!]!
    product(id: ID!): Product
    collections: [Collection!]!
  }

  type Product {
    id: ID!
    title: String!
    brand: String
    category: String
    range: String
    description: String
    price: Float
    currency: String
    image: String
    ingredients: [String!]
    availability: String
  }

  type Collection {
    id: ID!
    title: String!
    products: [Product!]!
  }
`);

// Resolvers
const root = {
  products: () => products,
  product: ({ id }) => products.find((p) => p.id === id),
  collections: () => [
    {
      id: "sensodyne",
      title: "Sensodyne Collection",
      products: products.filter((p) => p.range === "Sensodyne"),
    },
    {
      id: "pronamel",
      title: "Pronamel Collection",
      products: products.filter((p) => p.range === "Pronamel"),
    },
    {
      id: "parodontax",
      title: "Parodontax Collection",
      products: products.filter((p) => p.range === "Parodontax"),
    },
  ],
};

// GraphQL endpoint
app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true, // enables interactive IDE
  })
);

app.listen(PORT, () => {
  console.log(`Haleon mock API is running on http://localhost:${PORT}`);
});
