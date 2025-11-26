const {initializeDatabase} = require("./db/db.connect")
const Products = require("./models/products.models")
const Categories = require("./models/category.models")
const fs = require("fs")
const express = require("express")
const app = express()
app.use(express.json())
require("dotenv").config()
initializeDatabase()


const cors = require("cors");
const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));


app.get("/", (req, res) => {
  res.send("Hello, Express Sever")
})

// const categoryJsonData = fs.readFileSync("categories.json", "utf-8")
// const productsJsonData = fs.readFileSync("products.json", "utf-8")
// const categoriesData = JSON.parse(categoryJsonData)
// const productsData = JSON.parse(productsJsonData)

function seedingData(productsData){
  try{
    for(const product of productsData){
      const newProduct = new Products({
        title: product.title,
        brand: product.brand,
        price: product.price,
        originalPrice: product.originalPrice,
        category: product.category,
        rating: product.rating,
        inStock: product.inStock,
        images: product.images
         })
       newProduct.save()
    }
  }catch(error){
    throw error
  }
}

async function addProduct(newProduct){
  try{
    const product = new Products(newProduct)
    const saveProduct = await product.save()
    return(saveProduct)
  }catch(error){
    console.log("Error while add new product" , error)
  }
}

async function createCategory(newCategory){
  try{
    const category = new category(newCategory)
    const saveCategory = await category.save()
    return(saveCategory)
  }catch(error){
    console.log("Error while add new Category" , error)
  }
}


async function readAllProducts(){
  try{
    const allProducts = await Products.find().populate("category")
    return(allProducts)
  }catch(error){
    throw error
  }
}

app.get("/products", async (req, res) => {
  try{
    const allProducts = await readAllProducts()
    if(allProducts.length > 0  ){
      res.json({data: {products : allProducts}})
    }else{
      res.status(404).json({error: "Products not found"})
    }
  }catch(error){
    res.status(500).json({error: "Error while fetching the Products", errorMessage: error.message})
  }
})

async function readProductsById(productId){
  try{
    const productsById = await Products.findById(productId)
    return(productsById)
  }catch(error){
    throw error
  }
}

app.get("/products/:productID", async (req, res) => {
  try{
    const product = await readProductsById(req.params.productID)
    if(product){
       res.json({data: {product : product}})
    }else{
      res.status(404).json({error: "Products not found"})
    }
  }catch(error){
   res.status(500).json({error: "Error while fetching the Products", errorMessage: error.message})
  }
})

async function readAllCategories(){
  try{
    const allCategories = await Categories.find()
    return(allCategories)
  }catch(error){
    throw error
  }
}

app.get("/categories", async (req, res) => {
  try{
    const productsByCategory = await readAllCategories()
     if(productsByCategory.length > 0  ){
      res.json({data: {categories : productsByCategory}})
    }else{
      res.status(404).json({error: "Products not found"})
    }
  }catch(error){
    res.status(500).json({error: "Error while fetching the products by category", errorMessage: error.message}) 
  }
})

async function readProductByCategory(categoryId){
 try{
   const productByCategory = await Categories.findById(categoryId)
   return(productByCategory)
 }catch(error){
   throw error
 }
}

app.get("/categories/:categoryId" , async (req, res) => {
  try{
    const productByCategory = await readProductByCategory(req.params.categoryId)
    if(productByCategory){
      res.json({data: {category : productByCategory}})
    }else{
      res.status(404).json({error: "Products not found"})
    }
  }catch(error){
    res.status(500).json({error: "Error while fetching the product by category", errorMessage: error.message})
  }
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log("Server running on the PORT" , PORT)
})

