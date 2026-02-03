const { initializeDatabase } = require("./db/db.connect");
const Products = require("./models/products.models");
const Categories = require("./models/category.models");
const Orders = require("./models/orders.models");
const fs = require("fs");
const express = require("express");
const app = express();
app.use(express.json());
require("dotenv").config();
initializeDatabase();

const cors = require("cors");
const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));

app.get("/", (req, res) => {
  res.send("Hello, Express Sever");
});

// const categoryJsonData = fs.readFileSync("categories.json", "utf-8")
// const productsJsonData = fs.readFileSync("products.json", "utf-8")
// const ordersJsonData = fs.readFileSync("orders.json", "utf-8");
// const categoriesData = JSON.parse(categoryJsonData)
// const productsData = JSON.parse(productsJsonData)
// const ordersData = JSON.parse(ordersJsonData);

function seedingData(ordersData) {
  try {
    for (const order of ordersData) {
      const newOrder = new Orders({
        product: order.product,
        totalPrice: order.totalPrice,
        quantity: order.quantity,
        shippingAddress: order.shippingAddress,
        paymentDetails: order.paymentDetails,
        orderStatus: order.orderStatus,
        premiumMember: order.premiumMember,
      });
      newOrder.save();
      // console.log(newOrder);
    }
  } catch (error) {
    throw error;
  }
}

// seedingData(ordersData)

async function addProduct(newProduct) {
  try {
    const product = new Products(newProduct);
    const saveProduct = await product.save();
    return saveProduct;
  } catch (error) {
    console.log("Error while add new product", error);
  }
}

async function createCategory(newCategory) {
  try {
    const category = new category(newCategory);
    const saveCategory = await category.save();
    return saveCategory;
  } catch (error) {
    console.log("Error while add new Category", error);
  }
}

async function readAllProducts() {
  try {
    const allProducts = await Products.find().populate("category");
    return allProducts;
  } catch (error) {
    throw error;
  }
}

app.get("/products", async (req, res) => {
  try {
    const allProducts = await readAllProducts();
    if (allProducts.length > 0) {
      res.json({ data: { products: allProducts } });
    } else {
      res.status(404).json({ error: "Products not found" });
    }
  } catch (error) {
    res.status(500).json({
      error: "Error while fetching the Products",
      errorMessage: error.message,
    });
  }
});

async function readProductsById(productId) {
  try {
    const productsById = await Products.findById(productId);
    return productsById;
  } catch (error) {
    throw error;
  }
}

app.get("/products/:productID", async (req, res) => {
  try {
    const product = await readProductsById(req.params.productID);
    if (product) {
      res.json({ data: { product: product } });
    } else {
      res.status(404).json({ error: "Products not found" });
    }
  } catch (error) {
    res.status(500).json({
      error: "Error while fetching the Products",
      errorMessage: error.message,
    });
  }
});

async function readAllCategories() {
  try {
    const allCategories = await Categories.find();
    return allCategories;
  } catch (error) {
    throw error;
  }
}

app.get("/categories", async (req, res) => {
  try {
    const productsByCategory = await readAllCategories();
    if (productsByCategory.length > 0) {
      res.json({ data: { categories: productsByCategory } });
    } else {
      res.status(404).json({ error: "Products not found" });
    }
  } catch (error) {
    res.status(500).json({
      error: "Error while fetching the products by category",
      errorMessage: error.message,
    });
  }
});

async function readProductByCategory(categoryId) {
  try {
    const productByCategory = await Categories.findById(categoryId);
    return productByCategory;
  } catch (error) {
    throw error;
  }
}

app.get("/categories/:categoryId", async (req, res) => {
  try {
    const productByCategory = await readProductByCategory(
      req.params.categoryId,
    );
    if (productByCategory) {
      res.json({ data: { category: productByCategory } });
    } else {
      res.status(404).json({ error: "Products not found" });
    }
  } catch (error) {
    res.status(500).json({
      error: "Error while fetching the product by category",
      errorMessage: error.message,
    });
  }
});

async function readAllOrders() {
  try {
    const allOrders = await Orders.find().populate("product")
    return allOrders 
  } catch (error) {
    throw error;
  }
}

app.get("/orders",async (req, res) => {
  try{
    const allOrders = await readAllOrders()
    if(allOrders.length != 0){
      res.json({data: {orders : allOrders}})
    }else{
      res.status(404).json({error: "Orders not found"})
    }
  }catch(error){
    res.status(500).json({
      error: "Error While Fetching the all orders",
      errorMessage: error.message
    })
  }
})

async function createNewOrder(newOrder){
  try{
    const order = new Orders(newOrder)
    const saveOrder = await order.save()
    return(saveOrder)
  }catch(error){
   throw error
  }
}

app.post("/orders", async(req, res) => {
  try{
    const savedOrder = await createNewOrder(req.body)
    res.status(200).json({message: "Order added successfully."})
  }catch(error){
   res.status(500).json({
    error: "Error while posting the new Order",
    errorMessage: error.message
   })
  }
})

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on the PORT", PORT);
});
