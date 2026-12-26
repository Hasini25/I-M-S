const express = require("express")
const BookModel = require("../models/Book.model")

const router = express.Router()
const {createBookValidation, updateBookValidation, idValidation, handleValidationErrors} = require("../validators/book.validator")

router.post("/",
    createBookValidation,
    handleValidationErrors,
    async(req,res) => {
    try{
        const newBook = await BookModel.create(req.body);
        res.status(201).json(newBook)
    }catch(error){
        res.status(400).json({message: error.message})
    }
})

router.get("/",async(req,res) => {
    try{
        const bookList = await BookModel.find()
        res.status(200).send(bookList)
    }catch(error){
        res.status(400).json({message: error.message})
    }
})

router.get("/:id",idValidation,handleValidationErrors,async(req,res) => {
    try{
        const {id} = req.params
        const book = await BookModel.findById(id)
        if(!book){
            return res.status(404).json({message: req.t("BookNotFound")})
        }
        res.status(200).json(book)
    }catch(error){
        res.status(400).json({message: error.message})
    }
})

router.delete("/:id",idValidation,handleValidationErrors,async(req,res) => {
    try{
        const {id} = req.params
        const deletedBook = await BookModel.findByIdAndDelete(id)
        if(!deletedBook){
            return res.status(404).json({message: req.t("BookNotFound")})
        }
        res.status(200).json({message: req.t("BookDeletedSuccessfully")})
    }catch(error){
        res.status(400).json({message: error.message})
    }
})

router.put("/:id",
    updateBookValidation,
    handleValidationErrors,
    idValidation,
    async(req,res) => {
    try{
        const {id} = req.params
        const updatedBook = await BookModel.findByIdAndUpdate(id,req.body,{new:true})
        if(!updatedBook){
            return res.status(404).json({message: "Book not found"})
        }
        res.status(200).json({message: req.t("BookUpdatedSuccessfully"), updatedBook})
    }catch(error){
        res.status(400).json({message: error.message})
    }
})

module.exports = router