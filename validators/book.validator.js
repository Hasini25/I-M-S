const { body,validationResult,param } = require("express-validator")

const createBookValidation = [
    body("bookName")
    .notEmpty()
    .withMessage((value,{req}) => req.t("BookNameRequired"))
    .isLength({min:5,max:100})
    .withMessage((value,{req}) => req.t("BookNameLengthValidation")),

    body("price")
    .notEmpty()
    .withMessage((value,{req}) => req.t("PriceRequired"))
    .isFloat({min:1,max:1000})
    .withMessage((value,{req}) => req.t("PriceRangeValidation")),

    body("countInStock")
    .notEmpty()
    .withMessage((value,{req}) => req.t("StockCountRequired"))
    .isInt({min:1,max:255})
    .withMessage((value,{req}) => req.t("StockCountValidation")),

    body("image")
    .notEmpty()
    .withMessage((value,{req}) => req.t("ImageUrlRequired"))
    .isURL()
    .withMessage((value,{req}) => req.t("ImageUrlValidation"))
];

const updateBookValidation = [
    body("bookName")
    .optional()
    .isLength({min:5,max:100})
    .withMessage((value,{req}) => req.t("BookNameLengthValidation")),

    body("price")
    .optional()
    .isFloat({min:1,max:1000})
    .withMessage((value,{req}) => req.t("PriceRangeValidation")),

    body("countInStock")
    .optional()
    .isInt({min:1,max:255})
    .withMessage((value,{req}) => req.t("StockCountValidation")),

    body("image")
    .optional()
    .isURL()
    .withMessage((value,{req}) => req.t("ImageUrlValidation"))
];

const idValidation = [
    param("id")
    .isMongoId()
    .withMessage((value,{req}) => req.t("InvalidBookId"))
];

const handleValidationErrors = (req,res,next) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()})
    }
    next()
}

module.exports = {
    createBookValidation,
    updateBookValidation,
    idValidation,
    handleValidationErrors
}