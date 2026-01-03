// Product service - better implementation

async function getProductById(id) {
  if (!id || typeof id !== 'number') {
    throw new Error('Invalid product ID');
  }

  try {
    const product = await database.query(
      'SELECT * FROM products WHERE id = ?',
      [id]
    );
    return product;
  } catch (error) {
    console.error('Failed to fetch product:', error);
    throw error;
  }
}

async function createProduct(name, price) {
  if (!name || typeof name !== 'string') {
    throw new Error('Invalid product name');
  }

  if (price < 0) {
    throw new Error('Price cannot be negative');
  }

  try {
    const product = await database.insert('products', {
      name,
      price,
      created_at: new Date()
    });

    return product;
  } catch (error) {
    console.error('Failed to create product:', error);
    throw error;
  }
}

module.exports = {
  getProductById,
  createProduct
};
