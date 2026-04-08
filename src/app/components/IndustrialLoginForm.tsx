import { useState } from "react";
import { Lock, Mail, Eye, EyeOff } from "lucide-react";

interface IndustrialLoginFormProps {
  onLogin: (email: string, password: string) => void;
}

export function IndustrialLoginForm({ onLogin }: IndustrialLoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email) {
      newErrors.email = "El correo electrónico es requerido";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Ingresa un correo válido";
    }

    if (!password) {
      newErrors.password = "La contraseña es requerida";
    } else if (password.length < 6) {
      newErrors.password = "La contraseña debe tener al menos 6 caracteres";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      onLogin(email, password);
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="glass-panel rounded-lg p-8 w-full max-w-md">
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center mb-4">
          <Lock className="w-8 h-8 text-[#FFFB00] icon-glow-amber" />
        </div>
        <h1 className="tech-label text-[#FFFB00] text-lg mb-2 amber-glow">
          AUTENTICAR NÚCLEO COGNITIVO
        </h1>
        <p className="text-xs text-gray-400 font-mono">
          ProjectHeaven.AI Security Portal
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Email Field */}
        <div className="space-y-2">
          <label htmlFor="email" className="tech-label block">
            <Mail className="inline w-3 h-3 mr-2" />
            Correo Electrónico
          </label>
          <input
            id="email"
            type="email"
            placeholder="usuario@projectheaven.ai"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            className="cyber-input w-full rounded"
            disabled={isLoading}
          />
          {errors.email && (
            <p className="text-xs text-[#FFFB00] font-mono mt-1">{errors.email}</p>
          )}
        </div>

        {/* Password Field */}
        <div className="space-y-2">
          <label htmlFor="password" className="tech-label block">
            <Lock className="inline w-3 h-3 mr-2" />
            Contraseña
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors({ ...errors, password: undefined });
              }}
              className="cyber-input w-full rounded pr-12"
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#00FBFF] hover:text-[#00FBFF] transition-colors"
              disabled={isLoading}
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs text-[#FFFB00] font-mono mt-1">{errors.password}</p>
          )}
        </div>

        {/* Forgot Password Link */}
        <div className="text-right">
          <button
            type="button"
            className="cyber-link font-mono"
            onClick={() => alert("Funcionalidad de recuperación de contraseña")}
          >
            Olvidé mi contraseña
          </button>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="diagonal-button w-full py-3 px-6 text-[#00FBFF] tech-label text-base"
          disabled={isLoading}
        >
          {isLoading ? (
            <span className="loading-pulse">AUTENTICANDO...</span>
          ) : (
            "ENTRAR"
          )}
        </button>
      </form>

      {/* Separator */}
      <div className="tech-separator">
        <span>O CONTINUAR CON...</span>
      </div>

      {/* Social Authentication */}
      <div className="space-y-3">
        <button
          type="button"
          className="social-button w-full py-3 px-4 rounded flex items-center justify-center space-x-3"
          disabled={isLoading}
          onClick={() => alert("Autenticación con Google")}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          <span className="text-white font-medium">Continuar con Google</span>
        </button>

        <button
          type="button"
          className="social-button w-full py-3 px-4 rounded flex items-center justify-center space-x-3"
          disabled={isLoading}
          onClick={() => alert("Autenticación con GitHub")}
        >
          <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
          </svg>
          <span className="text-white font-medium">Continuar con GitHub</span>
        </button>
      </div>

      {/* Footer - Register Link */}
      <div className="mt-8 text-center">
        <p className="text-gray-400 text-sm">
          ¿Aún no tienes acceso?{" "}
          <button
            type="button"
            className="accent-link"
            onClick={() => alert("Funcionalidad de registro")}
          >
            REGÍSTRATE AQUÍ
          </button>
        </p>
      </div>
    </div>
  );
}
