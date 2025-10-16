import React, { useState } from 'react';
import { APP_TITLE, APP_SUBTITLE } from '../constants';

interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple validation for demo purposes
    if (email && password) {
      setError('');
      onLogin();
    } else {
      setError('Por favor, ingresa tu correo y contraseña.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center login-bg p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-2xl p-8 space-y-6 transform transition-all hover:scale-[1.01]">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-primary">{APP_TITLE}</h1>
          <p className="text-neutral-600 mt-2">{APP_SUBTITLE}</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-700">
                Correo Electrónico
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-neutral-300 rounded-md shadow-sm placeholder-neutral-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                  placeholder="tu@email.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-neutral-700">
                Contraseña
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-neutral-300 rounded-md shadow-sm placeholder-neutral-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                  placeholder="Tu contraseña"
                />
              </div>
            </div>
          </div>
          
          {error && <p className="text-sm text-red-600 text-center">{error}</p>}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors"
            >
              Iniciar Sesión
            </button>
          </div>
        </form>
        <div className="text-sm text-center text-neutral-600">
          <a href="#" className="font-medium text-primary hover:text-blue-600">
            ¿Olvidaste tu contraseña?
          </a>
          <span className="mx-2">|</span>
          <a href="#" className="font-medium text-primary hover:text-blue-600">
            Crear nueva cuenta
          </a>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
