import React from 'react';
import { Link } from 'react-router-dom';
import '../components/Home.css';
import CashRegisterImg from '../img/cash-register.png'; // Importa la imagen

const Home = () => {
    return (
        <div className="home-background">
            {/* Navbar / Logo */}
            <header className="home-header">
                <div className="logo">
                    <span className="logo-icon">🛒</span>
                    Punto de Venta
                </div>
            </header>

            {/* Hero */}
            <div className="hero">
                <div className="hero-text">
                    <h1>Bienvenido al Sistema de Gestión de Ventas</h1>
                    <p>Explora productos, agrega al carrito y gestiona tus órdenes de manera fácil y rápida.</p>
                </div>
                <img
                    src={CashRegisterImg} // Usamos la imagen importada
                    alt="Tienda"
                    className="hero-image"
                />
            </div>

            {/* Botones estilo premium */}
            <div className="home-buttons">
                {/* Cliente */}
                <Link to="/productos" className="btn-card animate-fade-in-up">
                    <span>🛍️</span>
                    Productos
                </Link>
                <Link to="/cesta" className="btn-card animate-fade-in-up">
                    <span>🧺</span>
                    Carrito
                </Link>
                <Link to="/login/cliente" className="btn-card animate-fade-in-up">
                    <span>👤</span>
                    Login Cliente
                </Link>

                {/* Proveedor */}
                <Link to="/login/proveedor" className="btn-card animate-fade-in-up">
                    <span>🏪</span>
                    Login Proveedor
                </Link>
            </div>
        </div>
    );
};

export default Home;
