
let products = [
  {
    id: 1,
    name: "Laptop",
    price: 999.99,
    description: "High performance laptop",
  },
  {
    id: 2,
    name: "Mouse",
    price: 29.99,
    description: "Wireless mouse",
  },
];

const getAllProducts = (req, res) => {
  res.status(200).json(products);
};

const getProductById = (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(200).json(product);
};

const createProduct = (req, res) => {
  const { name, price, description } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({ message: "Name and price are required" });
  }

  const newProduct = {
    id: products.length > 0 ? Math.max(...products.map((item) => item.id)) + 1 : 1,
    name,
    price: Number(price),
    description: description || "",
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
};

const updateProduct = (req, res) => {
  const id = Number(req.params.id);
  const { name, price, description } = req.body;
  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = Number(price);
  if (description !== undefined) product.description = description;

  res.status(200).json(product);
};

const deleteProduct = (req, res) => {
  const id = Number(req.params.id);
  const productIndex = products.findIndex((item) => item.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  const deletedProduct = products.splice(productIndex, 1)[0];
  res.status(200).json({
    message: "Product deleted",
    product: deletedProduct,
  });
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
