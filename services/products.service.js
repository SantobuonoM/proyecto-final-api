import * as model from '../models/product.model.js';

export async function findAll() {
  return model.getAll();
}

export async function findById(id) {
  return model.getById(id);
}

export async function create(data) {
  if (!data.name || !data.price) throw Object.assign(new Error('Faltan campos obligatorios'), { status: 400 });
  return model.create(data);
}

export async function remove(id) {
  return model.remove(id);
}
