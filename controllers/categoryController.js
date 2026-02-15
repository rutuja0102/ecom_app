const categoryModel = require('../models/categoryModel')
const slugify = require('slugify');

const createCategoryController = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) {
            return res.status(401).send({
                message: "Name is required"
            });
        }

        const existingCategory = await categoryModel.findOne({ name });
        if (existingCategory) {
            return res.status(200).send({
                success: true,
                message: "Category already exists"
            });
        }

        const category = await new categoryModel({
            name,
            slug: slugify(name)
        }).save();

        res.status(201).send({
            success: true,
            message: "New category created Successfully!",
            category
        });
    } catch(error){
        res.status(500).json({
            success:false,
            message:"Error while creating category",
            error
        })
    }
}

const getAllCategoriesController = async (req, res) =>{
    try{
        const categories = await categoryModel.find({});
        res.status(200).send({
            success:true,
            message:"Got All Categories",
            categories
        })
    } catch(error){
        res.status(500).send({
            success:false,
            message:"Error while getting all categories",
            error
        })
    }
}

const getSingleCategoryController = async (req, res) =>{
    try{
        const category = await categoryModel.findOne(req.params);
        res.status(200).send({
            success:true,
            message:"Got Single Category",
            category
        })
    } catch(error){
        res.status(500).send({
            success:false,
            message:"Error while getting single category",
            error
        })
    }
}

const updateCategoryController = async (req, res) => {
    try {
        const { name } = req.body;
        const { id } = req.params;

        const category = await categoryModel.findByIdAndUpdate(id, {
            name,
            slug: slugify(name)
        },{new:true});

        res.status(201).send({
            success: true,
            message: "Category updated Successfully!",
            category
        });
    } catch(error){
        res.status(500).json({
            success:false,
            message:"Error while updating category",
            error: error.message
        })
    }
}

const deleteCategoryController = async (req, res) => {
    try {
        const { id } = req.params;

        const category = await categoryModel.findByIdAndDelete(id)

        res.status(201).send({
            success: true,
            message: "Category deleted Successfully!",
            category
        });
    } catch(error){
        res.status(500).json({
            success:false,
            message:"Error while deleting category",
            error: error.message
        })
    }
}

module.exports = { createCategoryController, getAllCategoriesController, getSingleCategoryController, updateCategoryController, deleteCategoryController };