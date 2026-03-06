import './header.scss';
import { Link } from 'react-router-dom';
import { useCategoryStore, useCartStore } from '../../store/store';

const Header = () => {
    const categories = useCategoryStore(s => s.categories);
    const products = useCartStore(s => s.products);
    const cartCount = products.length;
    const displayCount = cartCount > 9 ? '9+' : cartCount;

    return (
        <header className='header'>
            <div className="container header-container">
                <h1 className='header-logo'>
                    <Link to={'/'}>shop</Link>
                </h1>
                <nav className="header-nav">
                    <Link to={'/'}>home</Link>
                    {categories.map(item => (
                        <Link key={item} to={`/category/${item}`}>
                            {item}
                        </Link>
                    ))}
                    <Link to={'/cart'} className="cart-link">
                        cart
                        {cartCount > 0 && (
                            <span className="cart-badge">{displayCount}</span>
                        )}
                    </Link>
                </nav>
            </div>
        </header>
    );
}

export default Header;