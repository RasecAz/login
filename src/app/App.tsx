import { useState } from "react";
import { IndustrialLoginForm } from "./components/IndustrialLoginForm";
import { toast } from "sonner";
import { Toaster } from "./components/ui/sonner";
import { CheckCircle2, LogOut } from "lucide-react";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<{ email: string } | null>(null);

  const handleLogin = (email: string, password: string) => {
    console.log("Login attempt:", { email, password });
    
    setUser({ email });
    setIsLoggedIn(true);
    toast.success("Acceso autorizado", {
      description: "Bienvenido a ProjectHeaven.AI",
    });
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    toast.info("Sesión cerrada", {
      description: "Desconectado del sistema",
    });
  };

  if (isLoggedIn && user) {
    return (
      <div className="size-full flex items-center justify-center" style={{ background: '#0D0D0D' }}>
        <Toaster theme="dark" />
        <div className="glass-panel rounded-lg p-12 max-w-md text-center space-y-6">
          <div className="flex justify-center mb-4">
            <CheckCircle2 className="w-16 h-16 text-[#00FBFF] icon-glow-cyan" />
          </div>
          
          <div className="space-y-2">
            <h1 className="tech-label text-[#00FBFF] text-xl cyan-glow-strong">
              ACCESO AUTORIZADO
            </h1>
            <p className="text-gray-400 text-sm font-mono">
              Sistema operativo activado
            </p>
          </div>

          <div className="bg-black/30 border border-[#00FBFF]/20 rounded p-4 space-y-2">
            <p className="tech-label text-xs text-[#00FBFF]/70">
              USUARIO AUTENTICADO
            </p>
            <p className="text-white font-mono text-sm break-all">
              {user.email}
            </p>
          </div>

          <div className="pt-4">
            <button
              onClick={handleLogout}
              className="social-button w-full py-3 px-6 rounded flex items-center justify-center space-x-3"
            >
              <LogOut className="w-4 h-4 text-[#00FBFF]" />
              <span className="tech-label text-[#00FBFF]">CERRAR SESIÓN</span>
            </button>
          </div>

          <div className="pt-4 border-t border-[#00FBFF]/10">
            <p className="text-xs text-gray-500 font-mono">
              ProjectHeaven.AI v2.0.1 | SECURE
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="size-full flex items-center justify-center relative overflow-hidden"
      style={{ background: '#0D0D0D' }}
    >
      <Toaster theme="dark" />
      
      {/* Subtle grid background effect */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(#00FBFF 1px, transparent 1px),
            linear-gradient(90deg, #00FBFF 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Ambient glow effects */}
      <div 
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-5 blur-3xl"
        style={{ background: '#00FBFF' }}
      />
      <div 
        className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full opacity-5 blur-3xl"
        style={{ background: '#FFFB00' }}
      />

      {/* Login form */}
      <div className="relative z-10">
        <IndustrialLoginForm onLogin={handleLogin} />
      </div>

      {/* Footer watermark */}
      <div className="absolute bottom-4 left-0 right-0 text-center">
        <p className="text-xs text-gray-700 font-mono tracking-wider">
          SECURE COGNITIVE AUTHENTICATION SYSTEM | PROJECT HEAVEN
        </p>
      </div>
    </div>
  );
}
