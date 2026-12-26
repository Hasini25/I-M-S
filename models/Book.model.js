const mongoose = require("mongoose")

const bookSchema = mongoose.Schema({
    bookName : {
        type: String,
        required: [true , "book name is required"],
        minlength: [5 , "book name must be atleast 5 characters long"],
        maxlength: [100 , "book name cannot exceed 100 characters"]
    },
    countInStock : {
        type: Number,
        required: [true , "stock count is required"],
        min: [1 , "Stock count cannot be less than 1"],
        max: [255, "Stock count cannot exceed 255"]
    },
    price : {
        type: Number,
        required: [true , "book price is required"],
        min: [1 , "Book price cannot be less than 1 dollar"],
        max: [1000, "Book price cannot exceed 1000 dollars"]
    },
    dateCreated : {
        type: Date,
        default: Date.now
    },
    image : {
        type: String,
        default: "",
        validate:{
            validator: function(v){
                if(!v)return true;
                    return /^https?:\/\/.+/.test(v)
            },
            message: "Image must be a valid URL"
        }
    }
})

bookSchema.virtual("id").get(function (){
    return this._id.toHexString()
})

bookSchema.set("toJSON",{
    virtuals: true,
})
module.exports = mongoose.model("Book",bookSchema) 