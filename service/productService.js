const Product = require("../model/productModel");

let products = [
  new Product({
    id: 1,
    name: "Laptop",
    price: 1200,
    category: "Electronics",
    stock: 10,
  }),
  new Product({
    id: 2,
    name: "Mouse",
    price: 25,
    category: "Accessories",
    stock: 50,
  }),
];

let nextId = products.length + 1;

const connectDatabase = async () => {
  return products;
};

const getAllProducts = async () => {
  const database = await connectDatabase();
  return database;
};

const getProductById = async (id) => {
  const database = await connectDatabase();
  return database.find((product) => product.id === Number(id));
};

const createProduct = async (productData) => {
  const database = await connectDatabase();
  const newProduct = new Product({
    id: nextId++,
    ...productData,
  });

  database.push(newProduct);
  return newProduct;
};

const updateProduct = async (id, productData) => {
  const database = await connectDatabase();
  const productIndex = database.findIndex(
    (product) => product.id === Number(id)
  );

  if (productIndex === -1) {
    return null;
  }

  const currentProduct = database[productIndex];
  const updatedProduct = new Product({
    ...currentProduct,
    ...productData,
    id: currentProduct.id,
  });

  database[productIndex] = updatedProduct;
  return updatedProduct;
};

const deleteProduct = async (id) => {
  const database = await connectDatabase();
  const productIndex = database.findIndex(
    (product) => product.id === Number(id)
  );

  if (productIndex === -1) {
    return null;
  }

  const deletedProducts = database.splice(productIndex, 1);
  return deletedProducts[0];
};

module.exports = {
  connectDatabase,
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
