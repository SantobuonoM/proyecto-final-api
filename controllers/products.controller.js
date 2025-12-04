import * as service from '../services/products.service.js';

export async function getAllProducts(req, res, next) {
  try {
    const products = await service.findAll();
    res.json(products);
  } catch (err) {
    next(err);
  }
}

export async function getProductById(req, res, next) {
  try {
    const { id } = req.params;
    const product = await service.findById(id);
    if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(product);
  } catch (err) {
    next(err);
  }
}

export async function createProduct(req, res, next) {
  try {
    const data = req.body;
    const created = await service.create(data);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

export async function deleteProduct(req, res, next) {
  try {
    const { id } = req.params;
    await service.remove(id);
    res.json({ message: 'Producto eliminado' });
  } catch (err) {
    next(err);
  }
}
