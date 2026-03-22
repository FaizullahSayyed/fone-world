import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSignOutAlt, FaShieldAlt } from 'react-icons/fa';
import './AdminDashboard.css';

type Phone = {
  id: number;
  name: string;
  brand: string;
  price: string;
  image: string;
  stock: number;
};

const inventory: Phone[] = [
  { id: 1, name: 'Galaxy S26', brand: 'Samsung', price: '$999', stock: 42, image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=400&auto=format&fit=crop' },
  { id: 2, name: 'iPhone 17', brand: 'Apple', price: '$1099', stock: 15, image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?q=80&w=400&auto=format&fit=crop' },
  { id: 3, name: 'Pixel 8', brand: 'Google', price: '$799', stock: 104, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=400&auto=format&fit=crop' },
  { id: 4, name: 'OnePlus 13', brand: 'OnePlus', price: '$849', stock: 0, image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=400&auto=format&fit=crop' },
  { id: 5, name: 'Xperia 2', brand: 'Sony', price: '$899', stock: 8, image: 'https://images.unsplash.com/photo-1544445836-8ad60ceee0cc?q=80&w=400&auto=format&fit=crop' },
  { id: 6, name: 'Moto Z5', brand: 'Motorola', price: '$649', stock: 23, image: 'https://images.unsplash.com/photo-1528795259021-d8c86e14354c?q=80&w=400&auto=format&fit=crop' },
];

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem('role');
    if (role !== 'admin') {
      navigate('/login');
    } else {
      setIsAdmin(true);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    localStorage.removeItem('role');
    navigate('/');
  };

  if (!isAdmin) return null;

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <FaShieldAlt className="admin-logo-icon" />
          <span>Admin Panel</span>
        </div>
        <nav className="admin-nav">
          <a href="#" className="active">Inventory</a>
          <a href="#">Orders</a>
          <a href="#">Customers</a>
          <a href="#">Settings</a>
        </nav>
        <button className="admin-logout-btn" onClick={handleLogout}>
          <FaSignOutAlt /> Logout
        </button>
      </aside>
      
      <main className="admin-main">
        <header className="admin-header">
          <h1>Product Inventory</h1>
          <button className="admin-add-btn">+ Add Phone</button>
        </header>

        <section className="inventory-section">
          <table className="inventory-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Brand</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((phone) => (
                <tr key={phone.id}>
                  <td>
                    <div className="table-product">
                      <img src={phone.image} alt={phone.name} />
                      <span className="product-name">{phone.name}</span>
                    </div>
                  </td>
                  <td>{phone.brand}</td>
                  <td>{phone.price}</td>
                  <td>{phone.stock}</td>
                  <td>
                    <span className={`status-badge ${phone.stock > 10 ? 'in-stock' : phone.stock > 0 ? 'low-stock' : 'out-of-stock'}`}>
                      {phone.stock > 10 ? 'In Stock' : phone.stock > 0 ? 'Low Stock' : 'Out of Stock'}
                    </span>
                  </td>
                  <td>
                    <button className="action-btn edit">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
