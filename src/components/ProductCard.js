import { FiHeart } from 'react-icons/fi';

const ProductCard = ({ product }) => (
  <div className="product-card">
    <div className="image-container">
      <img src={product.image} alt={product.title} loading="lazy" />
    </div>
    <div className="product-info">
      <h3 className="product-title">{product.title}</h3>
      <p className="product-sub"><span>Sign in</span> or Create an account to see pricing</p>
      <FiHeart className="heart-icon" />
    </div>
  </div>
);

export default ProductCard;
