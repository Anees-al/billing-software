import mongoose from 'mongoose';

const ProductSchema=new mongoose.Schema({
    productName:{type:String,trim:true},
    productCode:{type:String,required:true,unique:true},
    price:{type:Number,required:true},
    discount:{type:Number},
    category:{type:String,require:true,enum:["veg","non-veg"]}
})


const productModel=new mongoose.model('product',ProductSchema);
export default productModel;