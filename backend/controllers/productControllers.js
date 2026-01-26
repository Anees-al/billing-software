import productModel from "../models/productModels.js";


//creating the newproduct
export const createProduct=async(req,res)=>{
    try {
        const {productName,productCode,price,discount,category}=req.body;
        if(!productName||!productCode||price===undefined||discount===undefined||!category){
            return res.status(400).json({message:'please fill alll the fields'});

        }


        const existingProduct=await productModel.findOne({productCode});
        if(existingProduct){
            return res.status(400).json({message:'product is already in the stock'})
        }


        const newProduct=new productModel({
            productName,
            productCode,
            price,
            discount,
            category
        });


        
        await newProduct.save()
        return res.status(200).json({message:'product succesfully created',newProduct})
    } catch (error) {
        return res.status(400).json({message:error.message})
    }
}

// get all the products
export const getAllProducts=async(req,res)=>{
    try {
        const products=await productModel.find({});
        return res.status(200).json({message:'succesfully get all the products',products})
    } catch (error) {
        return res.status(400).json({message:error.message})
    }
}


// get all the product by category[veg,non-veg]
export const getProductsByCategory=async(req,res)=>{
    const {category}=req.params;
    try {
        const products=await productModel.find({category});
        return res.status(200).json({message:'succesfully get products',products})
    } catch (error) {
        return res.status(400).json(error.message);
        
    }
}