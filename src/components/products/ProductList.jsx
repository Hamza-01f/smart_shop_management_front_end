import React, { useState, useEffect } from 'react';
import { productAPI } from '../../api/products';
import { useToast } from '../../context/ToastContext';
import ProductCard from './ProductCard';
import LoadingSpinner from '../common/LoadingSpinner';

const ProductList = ({ adminView = false, onSelectProduct }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { showToast } = useToast();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getAllProducts();
      if (response.success) {
        setProducts(response.data);
      }
    } catch (error) {
      showToast('Failed to load products', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      fetchProducts();
      return;
    }

    try {
      setLoading(true);
      const response = await productAPI.searchProducts(searchTerm);
      if (response.success) {
        setProducts(response.data);
      }
    } catch (error) {
      showToast('Search failed', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      const response = await productAPI.deleteProduct(id);
      if (response.success) {
        showToast('Product deleted successfully', 'success');
        setProducts(products.filter(product => product.id !== id));
      }
    } catch (error) {
      showToast('Failed to delete product', error);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="product-list">
      <div className="list-header">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button onClick={handleSearch} className="btn btn-search">
            Search
          </button>
        </div>
        {adminView && (
          <button 
            className="btn btn-primary"
            onClick={() => onSelectProduct && onSelectProduct({})}
          >
            Add Product
          </button>
        )}
      </div>

      <div className="products-grid">
        {products.length === 0 ? (
          <div className="empty-state">No products found</div>
        ) : (
          products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              adminView={adminView}
              onEdit={onSelectProduct}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default ProductList;