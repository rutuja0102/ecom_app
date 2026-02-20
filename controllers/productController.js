const productModel = require("../models/ProductModel");
const slugify = require("slugify");
const formidable = require("formidable");
const fs = require("fs");

const createProductController = async (req, res) => {
  try {
    const { name, description, price, quantity, category } = req.fields;
    const { photo } = req.files;

    // validation
    if (!name) {
      return res.status(400).send({ error: "Name is Required" });
    }
    if (!description) {
      return res.status(400).send({ error: "Description is Required" });
    }
    if (!price) {
      return res.status(400).send({ error: "Price is Required" });
    }
    if (!quantity) {
      return res.status(400).send({ error: "Quantity is Required" });
    }
    if (!category) {
      return res.status(400).send({ error: "Category is Required" });
    }
    if (!photo || photo.size > 1000000) {
      return res
        .status(400)
        .send({ error: "Photo is Required and should be less than 1MB" });
    }

    const product = new productModel({ ...req.fields, slug: slugify(name) });

    if (photo) {
      product.photo.data = fs.readFileSync(photo.path);
      product.photo.contentType = photo.type;
    }
    await product.save();
    res.status(201).send({
      success: true,
      message: "Product Created Successfully",
      product,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error while creating product",
      error: error.message,
    });
  }
};

const getAllProductsController = async (req, res) => {
  try {
    let products = await productModel
      .find({})
      .select("-photo")
      .limit(12)
      .sort({ createdAt: -1 })
      .populate("category");
    res.status(200).send({
      success: true,
      message: "Got All Products",
      products,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error while getting all products",
      error,
    });
  }
};

const getSingleProductController = async (req, res) => {
  try {
    let product = await productModel
      .findOne({ slug: req.params.slug })
      .select("-photo")
      .populate("category");
    res.status(200).send({
      success: true,
      message: "Got Single Product",
      product,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error while getting single product",
      error: error.message,
    });
  }
};

const getProductPhotoController = async (req, res) => {
  try {
    const product = await productModel.findById(req.params.pid).select("photo");

    if (product.photo.data) {
      res.set("Content-type", product.photo.contentType);
      return res.status(200).send(product.photo.data);
    }
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error while getting product photo",
      error,
    });
  }
};

const deleteProductController = async (req, res) => {
  try {
    const product = await productModel
      .findByIdAndDelete(req.params.pid)
      .select("phonto");
    res.status(200).send({
      success: true,
      message: "Product Deleted Successfully",
      product,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error while deleting product",
      error,
    });
  }
};

const updateProductController = async (req, res) => {
  try {
    const { name, description, price, quantity, category } = req.fields;
    const { photo } = req.files;

    // validation
    if (!name) {
      return res.status(400).send({ error: "Name is Required" });
    }
    if (!description) {
      return res.status(400).send({ error: "Description is Required" });
    }
    if (!price) {
      return res.status(400).send({ error: "Price is Required" });
    }
    if (!quantity) {
      return res.status(400).send({ error: "Quantity is Required" });
    }
    if (!category) {
      return res.status(400).send({ error: "Category is Required" });
    }
    if (!photo || photo.size > 1000000) {
      return res
        .status(400)
        .send({ error: "Photo is Required and should be less than 1MB" });
    }

    const product = await productModel.findByIdAndUpdate(
      req.params.pid,
      { ...req.fields, slug: slugify(name) },
      { new: true },
    );

    if (photo) {
      product.photo.data = fs.readFileSync(photo.path);
      product.photo.contentType = photo.type;
    }
    await product.save();
    res.status(201).send({
      success: true,
      message: "Product Updated Successfully",
      product,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error while updating product",
      error: error.message,
    });
  }
};

const filterProductsController = async (req, res) => {
  try {
    const { checked } = req.body;
    let args = {};

    if (checked.length > 0) args.category = checked;
    const products = await productModel.find(args);
    res.status(200).send({
      success: true,
      products,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error while filtering products",
      error: error.message
    });
  }
};

const searchProductController = async (req, res) => {
  try {
    const result = await productModel
      .find({
        $or: [
          { name: { $regex: req.params.key } },
          { description: { $regex: req.params.key } },
        ],
      })
      .select("-photo");
    res.json(result);
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error while searching products",
      error,
    });
  }
};

module.exports = {
  createProductController,
  getAllProductsController,
  getSingleProductController,
  getProductPhotoController,
  deleteProductController,
  updateProductController,
  filterProductsController,
  searchProductController,
};

