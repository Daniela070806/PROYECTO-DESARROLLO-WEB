import React, { useState, createContext, useContext, useEffect } from 'react';
import { Leaf, Trophy, Users, Target, Award, BookOpen, LogOut, Upload, Check, X, Star, Lock, AlertCircle, Zap, TrendingUp, Medal } from 'lucide-react';
import { authAPI, challengesAPI, missionsAPI, rankingAPI, achievementsAPI, usersAPI, evidenceAPI } from './services/api';

// Context para manejo de estado global
const AppContext = createContext();

const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp debe usarse dentro de AppProvider');
  return context;
};

// Componente Principal con Provider
const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('landing');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar si hay un token guardado
    const token = localStorage.getItem('token');
    if (token) {
      loadUserData();
    } else {
      setLoading(false);
    }
  }, []);

  const loadUserData = async () => {
    try {
      const response = await usersAPI.getMe();
      setUser(response.data);
      setCurrentPage('dashboard');
    } catch (error) {
      console.error('Error al cargar usuario:', error);
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  const login = (userData, token) => {
    localStorage.setItem('token', token);
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setCurrentPage('landing');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-400 to-teal-600">
        <div className="text-white text-2xl">Cargando...</div>
      </div>
    );
  }

  return (
    <AppContext.Provider value={{ user, login, logout, currentPage, setCurrentPage, setUser }}>
      {children}
    </AppContext.Provider>
  );
};

// 1️⃣ Landing Page Mejorado con Navegación Externa
const LandingPage = () => {
  const { setCurrentPage } = useApp();
  const [showAbout, setShowAbout] = useState(false);

  // Si está en la sección "Sobre Nosotros", mostrar esa vista
  if (showAbout) {
    return <AboutPagePublic onClose={() => setShowAbout(false)} setCurrentPage={setCurrentPage} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600 relative overflow-hidden">
      {/* Navegación Superior */}
      <nav className="relative z-20 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-xl">
                <Leaf className="w-8 h-8 text-green-600" />
              </div>
              <span className="text-2xl font-black text-white">EcoChallenge</span>
            </div>

            {/* Botones de Navegación */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowAbout(true)}
                className="text-white hover:text-green-100 font-semibold px-4 py-2 rounded-lg hover:bg-white/10 transition"
              >
                Sobre Nosotros
              </button>
              <button
                onClick={() => setCurrentPage('login')}
                className="bg-white text-green-600 px-6 py-2 rounded-lg font-bold hover:bg-green-50 transition shadow-lg"
              >
                Iniciar Sesión
              </button>
              <button
                onClick={() => setCurrentPage('register')}
                className="bg-green-800 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-900 transition shadow-lg"
              >
                Registrarse
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Contenido Principal */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="text-center text-white">
          <div className="flex justify-center mb-8">
            <div className="relative">
              <Leaf className="w-32 h-32 animate-bounce drop-shadow-2xl" />
              <div className="absolute inset-0 bg-white/20 blur-xl rounded-full"></div>
            </div>
          </div>
          
          <h1 className="text-7xl md:text-8xl font-black mb-6 drop-shadow-lg">
            EcoChallenge
          </h1>
          
          <p className="text-3xl md:text-4xl mb-8 font-semibold drop-shadow-md">
            Gamifica tu impacto ambiental
          </p>
          
          <div className="bg-white/20 backdrop-blur-xl rounded-3xl p-10 max-w-3xl mx-auto mb-12 border border-white/30 shadow-2xl">
            <p className="text-2xl mb-6 font-medium">
              🌍 Únete a la revolución verde y conviértete en un héroe del medio ambiente
            </p>
            <p className="text-xl opacity-95">
              Completa retos, gana puntos, desbloquea logros y lidera el ranking de guardianes del planeta
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <button
              onClick={() => setCurrentPage('register')}
              className="group bg-white text-green-600 px-12 py-5 rounded-full text-xl font-bold hover:bg-green-50 transition-all transform hover:scale-110 shadow-2xl hover:shadow-green-300/50 flex items-center gap-3"
            >
              <Star className="w-7 h-7 group-hover:rotate-180 transition-transform duration-500" />
              Comenzar Gratis
            </button>
            <button
              onClick={() => setShowAbout(true)}
              className="group bg-green-700/50 backdrop-blur-md text-white px-12 py-5 rounded-full text-xl font-bold hover:bg-green-800/60 transition-all transform hover:scale-110 shadow-2xl border-2 border-white/30 flex items-center gap-3"
            >
              <BookOpen className="w-7 h-7 group-hover:scale-110 transition-transform" />
              Conocer Más
            </button>
          </div>

          {/* Características Destacadas */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-16 max-w-6xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition">
              <Trophy className="w-12 h-12 mx-auto mb-3" />
              <div className="text-4xl font-bold mb-2">1000+</div>
              <div className="text-lg opacity-90">Estudiantes</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition">
              <Target className="w-12 h-12 mx-auto mb-3" />
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-lg opacity-90">Retos</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition">
              <Award className="w-12 h-12 mx-auto mb-3" />
              <div className="text-4xl font-bold mb-2">5000kg</div>
              <div className="text-lg opacity-90">Reciclados</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition">
              <Leaf className="w-12 h-12 mx-auto mb-3" />
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-lg opacity-90">Árboles</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 w-full bg-black/20 backdrop-blur-sm py-4 text-white text-center text-sm">
        <p>© 2025 EcoChallenge. Todos los derechos reservados. 🌱</p>
      </div>
    </div>
  );
};

// Página "Sobre Nosotros" Pública (sin autenticación)
const AboutPagePublic = ({ onClose, setCurrentPage }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navegación Superior */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3 cursor-pointer" onClick={onClose}>
              <div className="bg-gradient-to-br from-green-500 to-teal-500 p-2 rounded-xl">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <span className="text-2xl font-black text-gray-800">EcoChallenge</span>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={onClose}
                className="text-gray-700 hover:text-green-600 font-semibold px-4 py-2 rounded-lg hover:bg-green-50 transition"
              >
                ← Volver
              </button>
              <button
                onClick={() => setCurrentPage('login')}
                className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700 transition"
              >
                Iniciar Sesión
              </button>
              <button
                onClick={() => setCurrentPage('register')}
                className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-6 py-2 rounded-lg font-bold hover:from-green-600 hover:to-teal-600 transition"
              >
                Registrarse
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Contenido de Sobre Nosotros (mismo que antes) */}
      <div className="p-6">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="bg-gradient-to-r from-green-400 via-emerald-500 to-teal-600 rounded-3xl shadow-2xl overflow-hidden mb-8">
            <div className="p-12 text-white text-center">
              <Leaf className="w-20 h-20 mx-auto mb-6 animate-bounce" />
              <h1 className="text-5xl font-bold mb-4">Sobre EcoChallenge</h1>
              <p className="text-2xl opacity-90">Transformando el mundo, un reto a la vez</p>
            </div>
          </div>

          {/* Nuestra Misión */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-green-100 p-3 rounded-xl">
                <Target className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800">Nuestra Misión</h2>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              <strong>EcoChallenge</strong> nace de la necesidad urgente de crear conciencia ambiental y promover acciones concretas para proteger nuestro planeta. Creemos que cada pequeña acción cuenta, y que juntos podemos generar un impacto significativo en la lucha contra el cambio climático y la degradación ambiental.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Nuestra plataforma gamifica la educación ambiental, convirtiendo las buenas prácticas ecológicas en desafíos divertidos y motivadores. A través de retos, puntos y competencias sanas, inspiramos a estudiantes de todas las edades a convertirse en verdaderos guardianes del medio ambiente.
            </p>
          </div>

          {/* Qué Hacemos */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-100 p-3 rounded-xl">
                <BookOpen className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800">¿Qué Hacemos?</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2">🌱 Educación Ambiental</h3>
                <p className="text-gray-600">
                  Proporcionamos recursos educativos y retos prácticos que enseñan sobre reciclaje, conservación de recursos, energías renovables y biodiversidad.
                </p>
              </div>
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2">🎯 Gamificación</h3>
                <p className="text-gray-600">
                  Convertimos el aprendizaje en una experiencia divertida con puntos, niveles, logros y rankings que motivan la participación activa.
                </p>
              </div>
              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2">👥 Comunidad</h3>
                <p className="text-gray-600">
                  Creamos una red de estudiantes comprometidos con el medio ambiente, fomentando la colaboración y el intercambio de experiencias.
                </p>
              </div>
              <div className="border-l-4 border-orange-500 pl-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2">📊 Impacto Medible</h3>
                <p className="text-gray-600">
                  Cada reto completado tiene un impacto real: kilogramos de residuos reciclados, litros de agua ahorrados, árboles plantados.
                </p>
              </div>
            </div>
          </div>

          {/* Por Qué es Importante */}
          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl shadow-lg p-8 mb-8 border-2 border-red-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-red-100 p-3 rounded-xl">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800">¿Por Qué es Importante?</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow">
                <div className="text-4xl mb-3">🌡️</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Crisis Climática</h3>
                <p className="text-gray-600 text-sm">
                  El cambio climático es una realidad que afecta a todo el planeta. Actuar ahora es fundamental para las futuras generaciones.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow">
                <div className="text-4xl mb-3">♻️</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Residuos Plásticos</h3>
                <p className="text-gray-600 text-sm">
                  Más de 8 millones de toneladas de plástico terminan en los océanos cada año. Debemos reducir, reutilizar y reciclar.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow">
                <div className="text-4xl mb-3">🌳</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Deforestación</h3>
                <p className="text-gray-600 text-sm">
                  Perdemos millones de hectáreas de bosques cada año. La reforestación y conservación son esenciales para la vida.
                </p>
              </div>
            </div>
          </div>

          {/* Nuestro Impacto */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-green-100 p-3 rounded-xl">
                <Trophy className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800">Nuestro Impacto</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">1,000+</div>
                <p className="text-gray-600 font-semibold">Estudiantes Activos</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">5,000kg</div>
                <p className="text-gray-600 font-semibold">Residuos Reciclados</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">500+</div>
                <p className="text-gray-600 font-semibold">Árboles Plantados</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-600 mb-2">10,000L</div>
                <p className="text-gray-600 font-semibold">Agua Ahorrada</p>
              </div>
            </div>
          </div>

          {/* Únete a Nosotros */}
          <div className="bg-gradient-to-r from-green-400 via-emerald-500 to-teal-600 rounded-2xl shadow-2xl p-12 text-white text-center">
            <h2 className="text-4xl font-bold mb-4">¡Únete al Cambio!</h2>
            <p className="text-xl mb-8 opacity-90">
              Cada acción cuenta. Cada reto completado es un paso hacia un planeta más saludable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setCurrentPage('register')}
                className="bg-white text-green-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition transform hover:scale-105 shadow-lg"
              >
                Comenzar Ahora
              </button>
              <button 
                onClick={() => setCurrentPage('challenges')}
                className="bg-green-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-800 transition transform hover:scale-105 shadow-lg"
              >
                Ver Retos
              </button>
            </div>
          </div>

          {/* Contacto */}
          <div className="mt-8 bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">¿Tienes Preguntas?</h2>
            <p className="text-gray-600 text-center mb-6">
              Estamos aquí para ayudarte. Contáctanos para más información sobre EcoChallenge.
            </p>
            <div className="flex justify-center gap-6">
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">📧</span>
                </div>
                <p className="text-sm font-semibold text-gray-700">info@ecochallenge.com</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">🌐</span>
                </div>
                <p className="text-sm font-semibold text-gray-700">www.ecochallenge.com</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">📱</span>
                </div>
                <p className="text-sm font-semibold text-gray-700">@EcoChallenge</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 2️⃣ Registro de Usuario
const RegisterPage = () => {
  const { setCurrentPage, login } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student'
  });
  const [avatar, setAvatar] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('email', formData.email);
      data.append('password', formData.password);
      data.append('role', formData.role);
      if (avatar) {
        data.append('avatar', avatar);
      }

      const response = await authAPI.register(data);
      login(response.data.user, response.data.token);
    } catch (err) {
      setError(err.response?.data?.msg || 'Error al registrarse');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-12 px-4">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <Leaf className="w-16 h-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-800">Únete a EcoChallenge</h2>
          <p className="text-gray-600 mt-2">Crea tu cuenta y comienza tu aventura verde</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Nombre Completo</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="Tu nombre"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="tu@email.com"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Contraseña</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength="6"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="Mínimo 6 caracteres"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Rol</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="student">Estudiante</option>
              <option value="teacher">Docente</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Foto de Perfil</label>
            <div className="flex items-center gap-4">
              {previewUrl && (
                <img src={previewUrl} alt="Preview" className="w-20 h-20 rounded-full object-cover" />
              )}
              <label className="flex-1 cursor-pointer">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-green-500 transition">
                  <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                  <span className="text-sm text-gray-600">Subir foto</span>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition transform hover:scale-105 disabled:opacity-50"
          >
            {loading ? 'Creando cuenta...' : 'Crear Cuenta'}
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          ¿Ya tienes cuenta?{' '}
          <button onClick={() => setCurrentPage('login')} className="text-green-600 font-semibold hover:underline">
            Inicia sesión
          </button>
        </p>
      </div>
    </div>
  );
};

// 3️⃣ Login
const LoginPage = () => {
  const { login, setCurrentPage } = useApp();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authAPI.login(formData);
      login(response.data.user, response.data.token);
    } catch (err) {
      setError(err.response?.data?.msg || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <Leaf className="w-16 h-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-800">Bienvenido de vuelta</h2>
          <p className="text-gray-600 mt-2">Inicia sesión para continuar tu aventura</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="tu@email.com"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Contraseña</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="Tu contraseña"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition transform hover:scale-105 disabled:opacity-50"
          >
            {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          ¿No tienes cuenta?{' '}
          <button onClick={() => setCurrentPage('register')} className="text-green-600 font-semibold hover:underline">
            Regístrate
          </button>
        </p>
      </div>
    </div>
  );
};

// 4️⃣ Dashboard Principal con Mejores Retos
const Dashboard = () => {
  const { user, setUser } = useApp();
  const [weeklyTopChallenges, setWeeklyTopChallenges] = useState([]);
  const [loadingChallenges, setLoadingChallenges] = useState(true);
  const progressToNextLevel = ((user?.points % 100) / 100) * 100;

  useEffect(() => {
    loadWeeklyTopChallenges();
  }, []);

  const loadWeeklyTopChallenges = async () => {
    try {
      const response = await challengesAPI.getAll();
      // Ordenar por puntos (los más valiosos primero) y tomar solo 4
      const topChallenges = response.data
        .sort((a, b) => b.points - a.points)
        .slice(0, 4);
      setWeeklyTopChallenges(topChallenges);
    } catch (error) {
      console.error('Error al cargar retos destacados:', error);
    } finally {
      setLoadingChallenges(false);
    }
  };

  const handleQuickParticipate = async (challengeId) => {
    try {
      const response = await challengesAPI.participate(challengeId);
      
      // Recargar datos del usuario
      const userResponse = await usersAPI.getMe();
      setUser(userResponse.data);
      
      // Mostrar mensaje de éxito
      alert(`${response.data.msg}\n\n🏆 Puntos: ${response.data.points}\n⭐ Nivel: ${response.data.level}`);
      
      // Recargar retos destacados
      loadWeeklyTopChallenges();
    } catch (error) {
      alert(error.response?.data?.msg || 'Error al participar en el reto');
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Fácil': return 'bg-green-500 text-white';
      case 'Media': return 'bg-yellow-500 text-white';
      case 'Difícil': return 'bg-red-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getDifficultyIcon = (difficulty) => {
    switch(difficulty) {
      case 'Fácil': return '🌱';
      case 'Media': return '⚡';
      case 'Difícil': return '🔥';
      default: return '⭐';
    }
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          ¡Hola, {user?.name}! 👋
        </h1>
        <p className="text-gray-600 text-lg">Continúa tu camino hacia un planeta más verde</p>
      </div>

      {/* Tarjetas de Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="group bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-6 text-white shadow-lg transform hover:scale-105 transition">
          <Trophy className="w-12 h-12 mb-3" />
          <p className="text-lg opacity-90">Puntos Totales</p>
          <p className="text-5xl font-bold">{user?.points || 0}</p>
        </div>

        <div className="group bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl p-6 text-white shadow-lg transform hover:scale-105 transition">
          <Star className="w-12 h-12 mb-3" />
          <p className="text-lg opacity-90">Nivel Actual</p>
          <p className="text-5xl font-bold">{user?.level || 1}</p>
        </div>

        <div className="group bg-gradient-to-br from-green-400 to-teal-500 rounded-2xl p-6 text-white shadow-lg transform hover:scale-105 transition">
          <Target className="w-12 h-12 mb-3" />
          <p className="text-lg opacity-90">Retos Completados</p>
          <p className="text-5xl font-bold">{user?.completedChallenges?.length || 0}</p>
        </div>
      </div>

      {/* Barra de Progreso */}
      <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Progreso al Nivel {(user?.level || 1) + 1}</h3>
        <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden">
          <div
            className="bg-gradient-to-r from-green-400 to-teal-500 h-full rounded-full flex items-center justify-center text-white text-sm font-semibold transition-all duration-500"
            style={{ width: `${progressToNextLevel}%` }}
          >
            {progressToNextLevel.toFixed(0)}%
          </div>
        </div>
        <p className="text-gray-600 mt-2 text-sm">{100 - ((user?.points || 0) % 100)} puntos para el siguiente nivel</p>
      </div>

      {/* NUEVA SECCIÓN: Mejores Retos de la Semana */}
      <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-orange-400 to-red-500 p-3 rounded-xl">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-800">🔥 Mejores Retos de la Semana</h3>
              <p className="text-gray-600 text-sm">Los retos más valiosos para ti</p>
            </div>
          </div>
          <span className="bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-bold animate-pulse">
            ¡Populares!
          </span>
        </div>

        {loadingChallenges ? (
          <div className="text-center py-8">
            <div className="animate-spin w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-gray-600">Cargando retos destacados...</p>
          </div>
        ) : weeklyTopChallenges.length === 0 ? (
          <div className="text-center py-8">
            <Target className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">No hay retos disponibles esta semana</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {weeklyTopChallenges.map((challenge, index) => (
              <div
                key={challenge._id}
                className="relative border-2 border-gray-100 rounded-xl p-5 hover:shadow-xl hover:border-green-300 transition-all group"
              >
                {/* Badge de Ranking */}
                <div className="absolute -top-3 -left-3 bg-gradient-to-br from-yellow-400 to-orange-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                  #{index + 1}
                </div>

                {/* Badge de Dificultad */}
                <div className="flex justify-between items-start mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-md ${getDifficultyColor(challenge.difficulty)}`}>
                    {getDifficultyIcon(challenge.difficulty)} {challenge.difficulty}
                  </span>
                  <span className="bg-gradient-to-r from-green-400 to-teal-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">
                    +{challenge.points} pts
                  </span>
                </div>

                {/* Contenido */}
                <h4 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-green-600 transition">
                  {challenge.name}
                </h4>
                
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {challenge.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                    📂 {challenge.category}
                  </span>

                  {user?.completedChallenges?.includes(challenge._id) ? (
                    <span className="text-green-600 font-bold text-sm flex items-center gap-1">
                      <Check className="w-5 h-5" />
                      Completado
                    </span>
                  ) : (
                    <button
                      onClick={() => handleQuickParticipate(challenge._id)}
                      className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-4 py-2 rounded-lg text-sm font-bold hover:from-green-600 hover:to-teal-600 transition transform hover:scale-105 shadow-md"
                    >
                      ⚡ Participar
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Botón para ver todos los retos */}
        {weeklyTopChallenges.length > 0 && (
          <div className="text-center mt-6">
            <button
              onClick={() => window.location.hash = 'challenges'}
              className="text-green-600 font-bold hover:text-green-700 flex items-center gap-2 mx-auto hover:underline"
            >
              Ver todos los retos disponibles
              <TrendingUp className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Sección de Logros y Misiones */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Award className="text-yellow-500" />
            Logros Recientes
          </h3>
          <div className="space-y-3">
            {[
              { id: 1, name: 'Primer Paso', description: 'Completaste tu primer reto', icon: '🌱' },
              { id: 2, name: 'Novato Verde', description: 'Alcanzaste nivel 5', icon: '🌿' }
            ].map(achievement => (
              <div key={achievement.id} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition">
                <span className="text-3xl">{achievement.icon}</span>
                <div>
                  <p className="font-semibold text-gray-800">{achievement.name}</p>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <BookOpen className="text-blue-500" />
            Tu Progreso
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-gray-800">Retos Completados</p>
                <p className="text-sm text-gray-600">Nivel {user?.level || 1}</p>
              </div>
              <div className="text-3xl font-bold text-green-600">
                {user?.completedChallenges?.length || 0}
              </div>
            </div>
            <div className="border-t pt-4">
              <p className="text-sm text-gray-600 mb-2">Actividad esta semana</p>
              <div className="flex gap-1">
                {[...Array(7)].map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-12 rounded ${
                      i < 4 ? 'bg-green-500' : 'bg-gray-200'
                    }`}
                    title={`Día ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
// 5️⃣ Lista de Retos
const ChallengesPage = () => {
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showEvidenceModal, setShowEvidenceModal] = useState(false);
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [evidenceForm, setEvidenceForm] = useState({
    image: null,
    description: ''
  });
  const [previewUrl, setPreviewUrl] = useState(null);
  const [uploading, setUploading] = useState(false);
  const { user, setUser } = useApp();

  useEffect(() => {
    loadChallenges();
  }, []);

  const loadChallenges = async () => {
    try {
      const response = await challengesAPI.getAll();
      setChallenges(response.data);
    } catch (error) {
      console.error('Error al cargar retos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleParticipate = async (challengeId) => {
    try {
      const response = await challengesAPI.participate(challengeId);
      alert(response.data.msg);
      const userResponse = await usersAPI.getMe();
      setUser(userResponse.data);
    } catch (error) {
      alert(error.response?.data?.msg || 'Error al participar en el reto');
    }
  };

  const openEvidenceModal = (challenge) => {
    setSelectedChallenge(challenge);
    setShowEvidenceModal(true);
    setEvidenceForm({ image: null, description: '' });
    setPreviewUrl(null);
  };

  const closeEvidenceModal = () => {
    setShowEvidenceModal(false);
    setSelectedChallenge(null);
    setEvidenceForm({ image: null, description: '' });
    setPreviewUrl(null);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setEvidenceForm({ ...evidenceForm, image: file });
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmitEvidence = async (e) => {
    e.preventDefault();
    
    if (!evidenceForm.image) {
      alert('⚠️ Debes subir una imagen como evidencia');
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('challengeId', selectedChallenge._id);
      formData.append('image', evidenceForm.image);
      formData.append('description', evidenceForm.description);

      await evidenceAPI.create(formData);
      alert('✅ Evidencia enviada correctamente. Espera la revisión del docente.');
      closeEvidenceModal();
    } catch (error) {
      console.error('Error al subir evidencia:', error);
      alert(error.response?.data?.msg || 'Error al subir evidencia');
    } finally {
      setUploading(false);
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Fácil': return 'bg-green-100 text-green-700';
      case 'Media': return 'bg-yellow-100 text-yellow-700';
      case 'Difícil': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
    return <div className="p-6 text-center">Cargando retos...</div>;
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Retos Disponibles</h1>
        <p className="text-gray-600">Elige un reto y comienza a ganar puntos</p>
      </div>

      {challenges.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No hay retos disponibles por el momento</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {challenges.map(challenge => (
            <div key={challenge._id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:scale-105">
              <div className="bg-gradient-to-r from-green-400 to-teal-500 p-6">
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(challenge.difficulty)}`}>
                    {challenge.difficulty}
                  </span>
                  <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm font-bold">
                    +{challenge.points} pts
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{challenge.name}</h3>
                <p className="text-white/90 text-sm">{challenge.category}</p>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-6">{challenge.description}</p>
                <div className="space-y-2">
                  <button 
                    onClick={() => handleParticipate(challenge._id)}
                    disabled={user?.completedChallenges?.includes(challenge._id)}
                    className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {user?.completedChallenges?.includes(challenge._id) ? '✅ Completado' : '🎯 Participar'}
                  </button>
                  
                  <button
                    onClick={() => openEvidenceModal(challenge)}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
                  >
                    <Upload className="w-5 h-5" />
                    Subir Evidencia
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal de Subida de Evidencia */}
      {showEvidenceModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-green-400 to-teal-500 p-6 text-white">
              <h2 className="text-2xl font-bold mb-2">Subir Evidencia</h2>
              <p className="text-white/90">{selectedChallenge?.name}</p>
            </div>

            <form onSubmit={handleSubmitEvidence} className="p-6 space-y-4">
              {/* Vista previa de imagen */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">Foto de Evidencia *</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-500 transition">
                  {previewUrl ? (
                    <div className="space-y-4">
                      <img
                        src={previewUrl}
                        alt="Preview"
                        className="max-h-64 mx-auto rounded-lg object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewUrl(null);
                          setEvidenceForm({ ...evidenceForm, image: null });
                        }}
                        className="text-red-600 hover:text-red-700 font-medium"
                      >
                        Cambiar imagen
                      </button>
                    </div>
                  ) : (
                    <label className="cursor-pointer block">
                      <Upload className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                      <p className="text-gray-600 mb-2">Haz clic para subir una imagen</p>
                      <p className="text-sm text-gray-500">JPG, PNG o GIF (máx. 10MB)</p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                        required
                      />
                    </label>
                  )}
                </div>
              </div>

              {/* Descripción */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">Descripción (opcional)</label>
                <textarea
                  value={evidenceForm.description}
                  onChange={(e) => setEvidenceForm({ ...evidenceForm, description: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  rows="4"
                  placeholder="Describe cómo completaste el reto..."
                />
              </div>

              {/* Información del reto */}
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>Reto:</strong> {selectedChallenge?.name}
                </p>
                <p className="text-sm text-gray-700 mt-1">
                  <strong>Puntos:</strong> {selectedChallenge?.points} 🏆
                </p>
                <p className="text-sm text-gray-700 mt-1">
                  <strong>Dificultad:</strong> {selectedChallenge?.difficulty}
                </p>
              </div>

              {/* Botones */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={closeEvidenceModal}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={uploading || !evidenceForm.image}
                  className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {uploading ? 'Subiendo...' : 'Enviar Evidencia'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// 7️⃣ Ranking con Podio
const RankingPage = () => {
  const [ranking, setRanking] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRanking();
  }, []);

  const loadRanking = async () => {
    try {
      const response = await rankingAPI.getAll();
      setRanking(response.data);
    } catch (error) {
      console.error('Error al cargar ranking:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-6 text-center">Cargando ranking...</div>;
  }

  const top3 = ranking.slice(0, 3);
  const restOfRanking = ranking.slice(3);

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Ranking Global</h1>
        <p className="text-gray-600">Los mejores guardianes del planeta</p>
      </div>

      {/* PODIO TOP 3 */}
      {top3.length >= 3 && (
        <div className="mb-12">
          <div className="flex items-end justify-center gap-8 mb-12">
            {/* 2do Lugar */}
            <div className="flex flex-col items-center">
              <div className="relative mb-4">
                <div className="w-24 h-24 bg-gradient-to-br from-gray-300 to-gray-400 rounded-full flex items-center justify-center text-3xl border-4 border-white shadow-xl overflow-hidden">
                  {top3[1]?.avatar ? (
                    <img src={`http://localhost:5000/${top3[1].avatar}`} alt={top3[1].name} className="w-full h-full object-cover" />
                  ) : (
                    '👤'
                  )}
                </div>
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-gray-300 to-gray-500 rounded-full flex items-center justify-center text-xl shadow-lg border-4 border-white">
                  🥈
                </div>
              </div>
              <div className="bg-gradient-to-br from-gray-300 to-gray-400 rounded-xl px-6 py-4 shadow-xl text-center w-56">
                <div className="text-white font-bold text-lg mb-1">{top3[1]?.name}</div>
                <div className="text-white/90 font-bold text-2xl">{top3[1]?.points} pts</div>
                <div className="text-white/80 text-xs mt-1">Nivel {top3[1]?.level}</div>
              </div>
              <div className="mt-3 h-28 w-56 bg-gradient-to-b from-gray-300 to-gray-400 rounded-t-2xl shadow-xl flex items-center justify-center">
                <span className="text-white font-bold text-4xl">2</span>
              </div>
            </div>

            {/* 1er Lugar */}
            <div className="flex flex-col items-center">
              <div className="relative mb-4">
                <div className="w-32 h-32 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-4xl border-4 border-white shadow-2xl overflow-hidden animate-pulse">
                  {top3[0]?.avatar ? (
                    <img src={`http://localhost:5000/${top3[0].avatar}`} alt={top3[0].name} className="w-full h-full object-cover" />
                  ) : (
                    '👤'
                  )}
                </div>
                <div className="absolute -bottom-2 -right-2 w-14 h-14 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-2xl shadow-xl border-4 border-white">
                  🥇
                </div>
              </div>
              <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl px-8 py-5 shadow-2xl text-center w-64 border-2 border-yellow-300">
                <div className="text-white font-bold text-xl mb-1">{top3[0]?.name}</div>
                <div className="text-white font-bold text-3xl">{top3[0]?.points} pts</div>
                <div className="text-white/90 text-sm mt-1">Nivel {top3[0]?.level}</div>
              </div>
              <div className="mt-3 h-40 w-64 bg-gradient-to-b from-yellow-400 to-orange-500 rounded-t-2xl shadow-2xl flex items-center justify-center border-2 border-yellow-300">
                <span className="text-white font-bold text-5xl">1</span>
              </div>
            </div>

            {/* 3er Lugar */}
            <div className="flex flex-col items-center">
              <div className="relative mb-4">
                <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-3xl border-4 border-white shadow-xl overflow-hidden">
                  {top3[2]?.avatar ? (
                    <img src={`http://localhost:5000/${top3[2].avatar}`} alt={top3[2].name} className="w-full h-full object-cover" />
                  ) : (
                    '👤'
                  )}
                </div>
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-xl shadow-lg border-4 border-white">
                  🥉
                </div>
              </div>
              <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl px-6 py-4 shadow-xl text-center w-56">
                <div className="text-white font-bold text-lg mb-1">{top3[2]?.name}</div>
                <div className="text-white/90 font-bold text-2xl">{top3[2]?.points} pts</div>
                <div className="text-white/80 text-xs mt-1">Nivel {top3[2]?.level}</div>
              </div>
              <div className="mt-3 h-20 w-56 bg-gradient-to-b from-orange-400 to-orange-600 rounded-t-2xl shadow-xl flex items-center justify-center">
                <span className="text-white font-bold text-4xl">3</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Resto del Ranking (del 4to en adelante) */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {restOfRanking.length > 0 ? (
          restOfRanking.map((player, index) => (
            <div
              key={player._id}
              className="flex items-center gap-4 p-6 border-b border-gray-100 hover:bg-green-50 transition"
            >
              <div className="text-3xl font-bold text-gray-400 w-12 text-center">
                #{index + 4}
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-teal-500 rounded-full flex items-center justify-center text-3xl overflow-hidden">
                {player.avatar ? (
                  <img src={`http://localhost:5000/${player.avatar}`} alt={player.name} className="w-full h-full object-cover" />
                ) : (
                  '👤'
                )}
              </div>
              <div className="flex-1">
                <p className="font-bold text-lg text-gray-800">{player.name}</p>
                <p className="text-sm text-gray-600">Nivel {player.level}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-green-600">{player.points}</p>
                <p className="text-xs text-gray-600">puntos</p>
              </div>
            </div>
          ))
        ) : (
          <div className="p-6 text-center text-gray-600">
            No hay más usuarios en el ranking
          </div>
        )}
      </div>
    </div>
  );
};

// 8️⃣ Perfil de Usuario con Historial de Retos
const ProfilePage = () => {
  const { user } = useApp();
  const [completedChallenges, setCompletedChallenges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCompletedChallenges();
  }, []);

  const loadCompletedChallenges = async () => {
    try {
      // Obtener todos los retos
      const response = await challengesAPI.getAll();
      const allChallenges = response.data;
      
      // Filtrar solo los retos que el usuario ha completado
      const completed = allChallenges.filter(challenge => 
        user?.completedChallenges?.includes(challenge._id)
      );
      
      setCompletedChallenges(completed);
    } catch (error) {
      console.error('Error al cargar retos completados:', error);
    } finally {
      setLoading(false);
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Fácil': return 'bg-green-100 text-green-700';
      case 'Media': return 'bg-yellow-100 text-yellow-700';
      case 'Difícil': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-green-400 to-teal-500 h-32" />
          <div className="px-6 pb-6">
            <div className="flex flex-col md:flex-row items-center md:items-end gap-6 -mt-16">
              <div className="w-32 h-32 bg-white rounded-full border-4 border-white shadow-xl flex items-center justify-center text-6xl overflow-hidden">
                {user?.avatar ? (
                  <img src={`http://localhost:5000/${user.avatar}`} alt={user.name} className="w-full h-full object-cover" />
                ) : (
                  '👤'
                )}
              </div>
              <div className="text-center md:text-left flex-1">
                <h2 className="text-3xl font-bold text-gray-800">{user?.name}</h2>
                <p className="text-gray-600">{user?.email}</p>
                <div className="flex gap-2 mt-2 justify-center md:justify-start">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {user?.role === 'student' ? 'Estudiante' : 'Docente'}
                  </span>
                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold">
                    Nivel {user?.level}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl p-6 text-white text-center">
                <Trophy className="w-12 h-12 mx-auto mb-2" />
                <p className="text-3xl font-bold">{user?.points}</p>
                <p className="text-sm opacity-90">Puntos Totales</p>
              </div>
              <div className="bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl p-6 text-white text-center">
                <Star className="w-12 h-12 mx-auto mb-2" />
                <p className="text-3xl font-bold">{user?.level}</p>
                <p className="text-sm opacity-90">Nivel</p>
              </div>
              <div className="bg-gradient-to-br from-green-400 to-teal-500 rounded-xl p-6 text-white text-center">
                <Award className="w-12 h-12 mx-auto mb-2" />
                <p className="text-3xl font-bold">{user?.completedChallenges?.length || 0}</p>
                <p className="text-sm opacity-90">Retos Completados</p>
              </div>
            </div>
          </div>
        </div>

        {/* Historial de Retos Completados */}
        <div className="mt-8 bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <Target className="text-green-500" />
              Historial de Retos Completados
            </h3>
            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold">
              {completedChallenges.length} retos
            </span>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-gray-600">Cargando historial...</p>
            </div>
          ) : completedChallenges.length === 0 ? (
            <div className="text-center py-12">
              <Target className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">Aún no has completado ningún reto</p>
              <p className="text-gray-500 text-sm mt-2">¡Comienza a participar en retos para ganar puntos!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {completedChallenges.map((challenge) => (
                <div
                  key={challenge._id}
                  className="border-2 border-gray-100 rounded-xl p-4 hover:shadow-lg hover:border-green-200 transition-all"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(challenge.difficulty)}`}>
                      {challenge.difficulty}
                    </span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                      +{challenge.points} pts
                    </span>
                  </div>
                  
                  <h4 className="text-lg font-bold text-gray-800 mb-2">
                    {challenge.name}
                  </h4>
                  
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {challenge.description}
                  </p>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-semibold">
                      {challenge.category}
                    </span>
                    <span className="text-green-600 font-bold flex items-center gap-1">
                      <Check className="w-4 h-4" />
                      Completado
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Resumen de puntos por categoría */}
          {completedChallenges.length > 0 && (
            <div className="mt-8 pt-6 border-t-2 border-gray-100">
              <h4 className="text-lg font-bold text-gray-800 mb-4">📊 Resumen por Categoría</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {(() => {
                  // Agrupar por categoría
                  const categories = {};
                  completedChallenges.forEach(challenge => {
                    if (!categories[challenge.category]) {
                      categories[challenge.category] = {
                        count: 0,
                        points: 0
                      };
                    }
                    categories[challenge.category].count++;
                    categories[challenge.category].points += challenge.points;
                  });

                  return Object.entries(categories).map(([category, data]) => (
                    <div key={category} className="bg-gradient-to-br from-green-50 to-teal-50 rounded-lg p-4 text-center border-2 border-green-100">
                      <p className="text-2xl font-bold text-green-700">{data.count}</p>
                      <p className="text-xs text-gray-600 font-semibold mt-1">{category}</p>
                      <p className="text-sm text-green-600 font-bold mt-2">{data.points} pts</p>
                    </div>
                  ));
                })()}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// 🌍 Página Sobre Nosotros
const AboutPage = () => {
  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-green-400 via-emerald-500 to-teal-600 rounded-3xl shadow-2xl overflow-hidden mb-8">
          <div className="p-12 text-white text-center">
            <Leaf className="w-20 h-20 mx-auto mb-6 animate-bounce" />
            <h1 className="text-5xl font-bold mb-4">Sobre EcoChallenge</h1>
            <p className="text-2xl opacity-90">Transformando el mundo, un reto a la vez</p>
          </div>
        </div>

        {/* Nuestra Misión */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-green-100 p-3 rounded-xl">
              <Target className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800">Nuestra Misión</h2>
          </div>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            <strong>EcoChallenge</strong> nace de la necesidad urgente de crear conciencia ambiental y promover acciones concretas para proteger nuestro planeta. Creemos que cada pequeña acción cuenta, y que juntos podemos generar un impacto significativo en la lucha contra el cambio climático y la degradación ambiental.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            Nuestra plataforma gamifica la educación ambiental, convirtiendo las buenas prácticas ecológicas en desafíos divertidos y motivadores. A través de retos, puntos y competencias sanas, inspiramos a estudiantes de todas las edades a convertirse en verdaderos guardianes del medio ambiente.
          </p>
        </div>

        {/* Qué Hacemos */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue-100 p-3 rounded-xl">
              <BookOpen className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800">¿Qué Hacemos?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="text-xl font-bold text-gray-800 mb-2">🌱 Educación Ambiental</h3>
              <p className="text-gray-600">
                Proporcionamos recursos educativos y retos prácticos que enseñan sobre reciclaje, conservación de recursos, energías renovables y biodiversidad.
              </p>
            </div>
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="text-xl font-bold text-gray-800 mb-2">🎯 Gamificación</h3>
              <p className="text-gray-600">
                Convertimos el aprendizaje en una experiencia divertida con puntos, niveles, logros y rankings que motivan la participación activa.
              </p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="text-xl font-bold text-gray-800 mb-2">👥 Comunidad</h3>
              <p className="text-gray-600">
                Creamos una red de estudiantes comprometidos con el medio ambiente, fomentando la colaboración y el intercambio de experiencias.
              </p>
            </div>
            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-xl font-bold text-gray-800 mb-2">📊 Impacto Medible</h3>
              <p className="text-gray-600">
                Cada reto completado tiene un impacto real: kilogramos de residuos reciclados, litros de agua ahorrados, árboles plantados.
              </p>
            </div>
          </div>
        </div>

        {/* Por Qué es Importante */}
        <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl shadow-lg p-8 mb-8 border-2 border-red-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-red-100 p-3 rounded-xl">
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800">¿Por Qué es Importante?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow">
              <div className="text-4xl mb-3">🌡️</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Crisis Climática</h3>
              <p className="text-gray-600 text-sm">
                El cambio climático es una realidad que afecta a todo el planeta. Actuar ahora es fundamental para las futuras generaciones.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <div className="text-4xl mb-3">♻️</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Residuos Plásticos</h3>
              <p className="text-gray-600 text-sm">
                Más de 8 millones de toneladas de plástico terminan en los océanos cada año. Debemos reducir, reutilizar y reciclar.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <div className="text-4xl mb-3">🌳</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Deforestación</h3>
              <p className="text-gray-600 text-sm">
                Perdemos millones de hectáreas de bosques cada año. La reforestación y conservación son esenciales para la vida.
              </p>
            </div>
          </div>
        </div>

        {/* Nuestro Impacto */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-green-100 p-3 rounded-xl">
              <Trophy className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800">Nuestro Impacto</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">1,000+</div>
              <p className="text-gray-600 font-semibold">Estudiantes Activos</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">5,000kg</div>
              <p className="text-gray-600 font-semibold">Residuos Reciclados</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">500+</div>
              <p className="text-gray-600 font-semibold">Árboles Plantados</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">10,000L</div>
              <p className="text-gray-600 font-semibold">Agua Ahorrada</p>
            </div>
          </div>
        </div>

        {/* Únete a Nosotros */}
        <div className="bg-gradient-to-r from-green-400 via-emerald-500 to-teal-600 rounded-2xl shadow-2xl p-12 text-white text-center">
          <h2 className="text-4xl font-bold mb-4">¡Únete al Cambio!</h2>
          <p className="text-xl mb-8 opacity-90">
            Cada acción cuenta. Cada reto completado es un paso hacia un planeta más saludable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition transform hover:scale-105 shadow-lg">
              Comenzar Ahora
            </button>
            <button className="bg-green-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-800 transition transform hover:scale-105 shadow-lg">
              Ver Retos
            </button>
          </div>
        </div>

        {/* Contacto */}
        <div className="mt-8 bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">¿Tienes Preguntas?</h2>
          <p className="text-gray-600 text-center mb-6">
            Estamos aquí para ayudarte. Contáctanos para más información sobre EcoChallenge.
          </p>
          <div className="flex justify-center gap-6">
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-2xl">📧</span>
              </div>
              <p className="text-sm font-semibold text-gray-700">info@ecochallenge.com</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-2xl">🌐</span>
              </div>
              <p className="text-sm font-semibold text-gray-700">www.ecochallenge.com</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-2xl">📱</span>
              </div>
              <p className="text-sm font-semibold text-gray-700">@EcoChallenge</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Navegación
const Navigation = () => {
  const { setCurrentPage, logout, user } = useApp();

  return (
    <nav className="bg-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('dashboard')}>
            <Leaf className="w-8 h-8 text-green-600" />
            <span className="text-2xl font-bold text-gray-800">EcoChallenge</span>
          </div>
          
          <div className="flex items-center gap-6">
            <button onClick={() => setCurrentPage('dashboard')} className="text-gray-700 hover:text-green-600 font-medium transition">
              Dashboard
            </button>
            <button onClick={() => setCurrentPage('challenges')} className="text-gray-700 hover:text-green-600 font-medium transition">
              Retos
            </button>
            <button onClick={() => setCurrentPage('ranking')} className="text-gray-700 hover:text-green-600 font-medium transition">
              Ranking
            </button>
            <button onClick={() => setCurrentPage('profile')} className="text-gray-700 hover:text-green-600 font-medium transition">
              Perfil
            </button>
            <button onClick={() => setCurrentPage('about')} className="text-gray-700 hover:text-green-600 font-medium transition">
              Sobre Nosotros
            </button>
            {user?.role === 'teacher' && (
              <button onClick={() => setCurrentPage('teacher')} className="text-gray-700 hover:text-green-600 font-medium transition">
                Panel Docente
              </button>
              
            )}
            <button onClick={logout} className="text-red-600 hover:text-red-700 font-medium flex items-center gap-2 transition">
              <LogOut className="w-5 h-5" />
              Salir
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// 🔟 Panel Docente
const TeacherPanel = () => {
  const [activeTab, setActiveTab] = useState('challenges');
  const [newChallenge, setNewChallenge] = useState({
    name: '',
    description: '',
    points: '',
    difficulty: 'Fácil',
    category: ''
  });
  const [evidences, setEvidences] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [evidencesLoading, setEvidencesLoading] = useState(true);

  // Cargar evidencias cuando se cambia a la pestaña
  useEffect(() => {
    if (activeTab === 'evidence') {
      loadEvidences();
    }
  }, [activeTab]);

  const loadEvidences = async () => {
    try {
      setEvidencesLoading(true);
      const response = await evidenceAPI.getAll();
      setEvidences(response.data);
    } catch (error) {
      console.error('Error al cargar evidencias:', error);
    } finally {
      setEvidencesLoading(false);
    }
  };

  const handleCreateChallenge = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await challengesAPI.create(newChallenge);
      setMessage('¡Reto creado exitosamente! 🎉');
      
      setNewChallenge({
        name: '',
        description: '',
        points: '',
        difficulty: 'Fácil',
        category: ''
      });

      setTimeout(() => {
        setMessage('');
      }, 3000);
    } catch (error) {
      console.error('Error al crear reto:', error);
      setMessage(error.response?.data?.msg || 'Error al crear el reto. Verifica que tengas permisos de docente.');
    } finally {
      setLoading(false);
    }
  };

  const handleApproveEvidence = async (evidenceId) => {
    if (!window.confirm('¿Estás seguro de aprobar esta evidencia?')) return;

    try {
      await evidenceAPI.approve(evidenceId);
      alert('✅ Evidencia aprobada y puntos otorgados al estudiante');
      loadEvidences(); // Recargar lista
    } catch (error) {
      alert(error.response?.data?.msg || 'Error al aprobar evidencia');
    }
  };

  const handleRejectEvidence = async (evidenceId) => {
    if (!window.confirm('¿Estás seguro de rechazar esta evidencia?')) return;

    try {
      await evidenceAPI.reject(evidenceId);
      alert('❌ Evidencia rechazada');
      loadEvidences(); // Recargar lista
    } catch (error) {
      alert(error.response?.data?.msg || 'Error al rechazar evidencia');
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'pending':
        return <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold">⏳ Pendiente</span>;
      case 'approved':
        return <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">✅ Aprobado</span>;
      case 'rejected':
        return <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">❌ Rechazado</span>;
      default:
        return null;
    }
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Panel de Docente</h1>
        <p className="text-gray-600">Gestiona retos y evalúa evidencias</p>
      </div>

      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setActiveTab('challenges')}
          className={`px-6 py-3 rounded-lg font-semibold transition ${
            activeTab === 'challenges'
              ? 'bg-green-600 text-white'
              : 'bg-white text-gray-600 hover:bg-green-50'
          }`}
        >
          Crear Retos
        </button>
        <button
          onClick={() => setActiveTab('evidence')}
          className={`px-6 py-3 rounded-lg font-semibold transition ${
            activeTab === 'evidence'
              ? 'bg-green-600 text-white'
              : 'bg-white text-gray-600 hover:bg-green-50'
          }`}
        >
          Evaluar Evidencias
          {evidences.filter(e => e.status === 'pending').length > 0 && (
            <span className="ml-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs">
              {evidences.filter(e => e.status === 'pending').length}
            </span>
          )}
        </button>
      </div>

      {activeTab === 'challenges' && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Crear Nuevo Reto</h3>
          
          {message && (
            <div className={`mb-4 p-4 rounded-lg flex items-center gap-2 ${
              message.includes('Error') 
                ? 'bg-red-50 text-red-700 border border-red-200' 
                : 'bg-green-50 text-green-700 border border-green-200'
            }`}>
              <span>{message}</span>
            </div>
          )}

          <form onSubmit={handleCreateChallenge} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Nombre del Reto</label>
              <input
                type="text"
                value={newChallenge.name}
                onChange={(e) => setNewChallenge({ ...newChallenge, name: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Ej: Recolección de Residuos"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Descripción</label>
              <textarea
                value={newChallenge.description}
                onChange={(e) => setNewChallenge({ ...newChallenge, description: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                rows="4"
                placeholder="Describe el reto..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Puntos</label>
                <input
                  type="number"
                  value={newChallenge.points}
                  onChange={(e) => setNewChallenge({ ...newChallenge, points: e.target.value })}
                  required
                  min="1"
                  max="1000"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="50"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Dificultad</label>
                <select
                  value={newChallenge.difficulty}
                  onChange={(e) => setNewChallenge({ ...newChallenge, difficulty: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="Fácil">Fácil</option>
                  <option value="Media">Media</option>
                  <option value="Difícil">Difícil</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Categoría</label>
                <input
                  type="text"
                  value={newChallenge.category}
                  onChange={(e) => setNewChallenge({ ...newChallenge, category: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Ej: Reciclaje"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creando...' : 'Crear Reto'}
            </button>
          </form>
        </div>
      )}

      {activeTab === 'evidence' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Evidencias de Estudiantes</h3>
            
            {evidencesLoading ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">⏳</div>
                <p className="text-gray-600">Cargando evidencias...</p>
              </div>
            ) : evidences.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📋</div>
                <p className="text-gray-600 text-lg">No hay evidencias para revisar</p>
                <p className="text-gray-500 text-sm mt-2">Las evidencias aparecerán aquí cuando los estudiantes las suban</p>
              </div>
            ) : (
              <div className="space-y-4">
                {evidences.map((evidence) => (
                  <div
                    key={evidence._id}
                    className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition"
                  >
                    <div className="flex items-start gap-6">
                      {/* Imagen de evidencia */}
                      <div className="w-32 h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                        {evidence.image ? (
                          <img
                            src={`http://localhost:5000/${evidence.image}`}
                            alt="Evidencia"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-4xl">
                            📸
                          </div>
                        )}
                      </div>

                      {/* Información */}
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="text-xl font-bold text-gray-800">
                              {evidence.challenge?.name || 'Reto'}
                            </h4>
                            <p className="text-gray-600">
                              👤 {evidence.student?.name} • {evidence.student?.email}
                            </p>
                            <p className="text-sm text-gray-500 mt-1">
                              📅 {new Date(evidence.createdAt).toLocaleDateString('es-ES', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                          <div>
                            {getStatusBadge(evidence.status)}
                          </div>
                        </div>

                        {evidence.description && (
                          <p className="text-gray-700 mb-4 bg-gray-50 p-3 rounded-lg">
                            💬 {evidence.description}
                          </p>
                        )}

                        <div className="flex items-center gap-2">
                          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                            🏆 {evidence.challenge?.points} puntos
                          </span>
                        </div>

                        {/* Botones de acción */}
                        {evidence.status === 'pending' && (
                          <div className="flex gap-3 mt-4">
                            <button
                              onClick={() => handleApproveEvidence(evidence._id)}
                              className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-green-700 transition flex items-center justify-center gap-2"
                            >
                              <Check className="w-5 h-5" />
                              Aprobar
                            </button>
                            <button
                              onClick={() => handleRejectEvidence(evidence._id)}
                              className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 transition flex items-center justify-center gap-2"
                            >
                              <X className="w-5 h-5" />
                              Rechazar
                            </button>
                          </div>
                        )}

                        {evidence.status !== 'pending' && evidence.reviewedBy && (
                          <p className="text-sm text-gray-500 mt-3">
                            Revisado por: {evidence.reviewedBy.name}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
// Componente Principal
const EcoChallenge = () => {
  const { currentPage, user } = useApp();

  const renderPage = () => {
    if (!user) {
      switch(currentPage) {
        case 'register': return <RegisterPage />;
        case 'login': return <LoginPage />;
        default: return <LandingPage />;
      }
    }

    return (
      <>
        <Navigation />
        <div className="min-h-screen bg-gray-50">
          {currentPage === 'dashboard' && <Dashboard />}
          {currentPage === 'challenges' && <ChallengesPage />}
          {currentPage === 'ranking' && <RankingPage />}
          {currentPage === 'profile' && <ProfilePage />}
          {currentPage === 'about' && <AboutPage />}
          {currentPage === 'teacher' && <TeacherPanel />}
        </div>
      </>
    );
  };

  return renderPage();
};

// App Principal
export default function App() {
  return (
    <AppProvider>
      <EcoChallenge />
    </AppProvider>
  );
}