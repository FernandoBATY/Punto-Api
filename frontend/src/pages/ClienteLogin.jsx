import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import '../components/Auth.css'; // Estilos compartidos

const ClienteLogin = () => {
    const [formData, setFormData] = useState({
        correo: '',
        contrasena: '',
        nombre: '',
        apellido: '',
        telefono: '',
        rfc: '',
        regimenFiscal: '',
        codigoPostal: '',
        usoCFDI: ''
    });
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            let resp;
            if (isLogin) {
                resp = await authAPI.clienteLogin({ correo: formData.correo, contrasena: formData.contrasena });
            } else {
                resp = await authAPI.clienteRegistro({
                    correo: formData.correo,
                    contrasena: formData.contrasena,
                    nombre: formData.nombre,
                    apellido: formData.apellido,
                    telefono: formData.telefono || null,
                    rfc: formData.rfc || null,
                    regimenFiscal: formData.regimenFiscal,
                    codigoPostal: formData.codigoPostal || null,
                    usoCFDI: formData.usoCFDI || null
                });
            }

            if (resp.success) {
                localStorage.setItem('cliente', JSON.stringify(resp.data));
                navigate('/productos');
            } else {
                setError(resp.message || 'Error en la operación');
            }
        } catch (err) {
            setError('Error de conexión. Intenta nuevamente.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            {/* Lado izquierdo */}
            <div className="login-left">
                <h2 className="login-heading">{isLogin ? 'Bienvenido de nuevo' : 'Únete ahora'}</h2>
                <p className="login-subheading">{isLogin ? 'Inicia sesión para comprar' : 'Regístrate para comenzar'}</p>
            </div>

            {/* Lado derecho */}
            <div className="login-right">
                <h1 className="login-title">{isLogin ? 'Iniciar Sesión' : 'Registrarse'}</h1>

                <form onSubmit={handleSubmit} className="login-form">
                    {/* Correo */}
                    <div className="login-input-group">
                        <input
                            type="email"
                            name="correo"
                            value={formData.correo}
                            onChange={handleChange}
                            className="login-input"
                            placeholder="Correo electrónico"
                            required
                        />
                    </div>

                    {/* Contraseña */}
                    <div className="login-input-group">
                        <input
                            type="password"
                            name="contrasena"
                            value={formData.contrasena}
                            onChange={handleChange}
                            className="login-input"
                            placeholder="Contraseña"
                            required
                        />
                    </div>

                    {!isLogin && (
                        <>
                            <div className="login-input-group">
                                <input
                                    type="text"
                                    name="nombre"
                                    value={formData.nombre}
                                    onChange={handleChange}
                                    className="login-input"
                                    placeholder="Nombre *"
                                    required
                                />
                            </div>

                            <div className="login-input-group">
                                <input
                                    type="text"
                                    name="apellido"
                                    value={formData.apellido}
                                    onChange={handleChange}
                                    className="login-input"
                                    placeholder="Apellido *"
                                    required
                                />
                            </div>

                            <div className="login-input-group">
                                <input
                                    type="tel"
                                    name="telefono"
                                    value={formData.telefono}
                                    onChange={handleChange}
                                    className="login-input"
                                    placeholder="Teléfono"
                                />
                            </div>

                            <div className="login-input-group">
                                <input
                                    type="text"
                                    name="rfc"
                                    value={formData.rfc}
                                    onChange={handleChange}
                                    className="login-input"
                                    placeholder="RFC"
                                    maxLength="13"
                                />
                            </div>

                            <div className="login-input-group">
                                <select
                                    name="regimenFiscal"
                                    value={formData.regimenFiscal}
                                    onChange={handleChange}
                                    className="login-input"
                                    required
                                >
                                    <option value="">Selecciona régimen fiscal *</option>
                                    <option value="601">601 - General de Ley Personas Morales</option>
                                    <option value="603">603 - Personas Morales con Fines no Lucrativos</option>
                                    <option value="605">605 - Sueldos y Salarios e Ingresos Asimilados a Salarios</option>
                                    <option value="606">606 - Arrendamiento</option>
                                    <option value="608">608 - Demás ingresos</option>
                                    <option value="610">610 - Residentes en el Extranjero</option>
                                    <option value="611">611 - Dividendos</option>
                                    <option value="612">612 - Personas Físicas con Actividades Empresariales</option>
                                    <option value="614">614 - Ingresos por intereses</option>
                                    <option value="615">615 - Premios</option>
                                    <option value="616">616 - Sin obligaciones fiscales</option>
                                    <option value="620">620 - Sociedades Cooperativas</option>
                                    <option value="621">621 - Incorporación Fiscal</option>
                                    <option value="622">622 - Actividades Agropecuarias</option>
                                    <option value="623">623 - Opcional para Grupos</option>
                                    <option value="624">624 - Coordinados</option>
                                    <option value="625">625 - Actividades en Plataformas</option>
                                    <option value="626">626 - Régimen Simplificado</option>
                                </select>
                            </div>

                            <div className="login-input-group">
                                <input
                                    type="text"
                                    name="codigoPostal"
                                    value={formData.codigoPostal}
                                    onChange={handleChange}
                                    className="login-input"
                                    placeholder="Código Postal"
                                    maxLength="5"
                                />
                            </div>

                            <div className="login-input-group">
                                <select
                                    name="usoCFDI"
                                    value={formData.usoCFDI}
                                    onChange={handleChange}
                                    className="login-input"
                                >
                                    <option value="">Uso CFDI</option>
                                    <option value="G01">G01 - Adquisición de mercancías</option>
                                    <option value="G02">G02 - Devoluciones, descuentos o bonificaciones</option>
                                    <option value="G03">G03 - Gastos en general</option>
                                    <option value="I01">I01 - Construcciones</option>
                                    <option value="I02">I02 - Mobilario y equipo de oficina</option>
                                    <option value="I03">I03 - Equipo de transporte</option>
                                    <option value="I04">I04 - Equipo de computo</option>
                                    <option value="I05">I05 - Dados, troqueles, moldes</option>
                                    <option value="I06">I06 - Comunicaciones telefónicas</option>
                                    <option value="I07">I07 - Comunicaciones satelitales</option>
                                    <option value="I08">I08 - Otra maquinaria</option>
                                    <option value="D01">D01 - Honorarios médicos</option>
                                    <option value="D02">D02 - Gastos médicos</option>
                                    <option value="D03">D03 - Gastos funerales</option>
                                    <option value="D04">D04 - Donativos</option>
                                    <option value="D05">D05 - Intereses hipotecarios</option>
                                    <option value="D06">D06 - Aportaciones SAR</option>
                                    <option value="D07">D07 - Primas de seguros</option>
                                    <option value="D08">D08 - Transportación escolar</option>
                                    <option value="D09">D09 - Depósitos ahorro / pensiones</option>
                                    <option value="D10">D10 - Servicios educativos</option>
                                    <option value="P01">P01 - Por definir</option>
                                </select>
                            </div>
                        </>
                    )}

                    {error && <div className="error-message" style={{ color: 'red', textAlign: 'center' }}>{error}</div>}

                    <button type="submit" className="login-btn-submit" disabled={loading}>
                        {loading ? '...' : (isLogin ? 'Ingresar' : 'Registrar')}
                    </button>
                </form>

                <p className="login-register-link" onClick={() => setIsLogin(!isLogin)}>
                    {isLogin ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
                </p>

                <Link to="/" className="login-register-link">← Volver al inicio</Link>
            </div>
        </div>
    );
};

export default ClienteLogin;
