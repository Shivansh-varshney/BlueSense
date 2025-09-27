import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Waves, Shield, AlertTriangle, BarChart3, User, Menu } from 'lucide-react';
import { OceanButton } from '@/components/ui/ocean-button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useContext } from 'react';
import { AuthContext } from '@/context/Auth';

type AuthContextType = {
  user?: {
    name: string;
    // add other user properties if needed
  };
  logout?: () => void;
};

export default function Navbar() {
  const auth = useContext(AuthContext) as AuthContextType;
  const user = auth?.user ?? null;
  const logout: (() => void) = typeof auth?.logout === 'function' ? auth.logout : () => { };
  const logout: (() => void) = typeof auth?.logout === 'function' ? auth.logout : () => { };
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [useAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const onWindowClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("click", onWindowClick);
    return () => window.removeEventListener("click", onWindowClick);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navItems = [
    { path: '/', label: 'Home', icon: Waves },
    { path: '/report', label: 'Report Hazard', icon: AlertTriangle },
    { path: '/map', label: 'Map', icon: Shield },
    { path: '/dashboard', label: 'Dashboard', icon: BarChart3 },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 w-full z-50 bg-gradient-ocean border-b border-border/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 text-primary-foreground">
            <div className="relative">
              <Waves className="h-8 w-8 animate-float" />
              <div className="absolute inset-0 bg-primary-foreground/20 rounded-full animate-ripple"></div>
            </div>
            <span className="text-xl font-bold">BlueSense</span>
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all ${isActive(item.path)
                    ? 'bg-primary-foreground/20 text-primary-foreground'
                    : 'text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10'
                    }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
          <div className="hidden md:flex items-center space-x-4">
            {!user ? (
              <>
                <Link to="/login">
                  <OceanButton variant="wave" size="sm">
                    Login
                  </OceanButton>
                </Link>
                <Link to="/signup">
                  <OceanButton variant="ocean" size="sm">
                    Signup
                  </OceanButton>
                </Link>
              </>
            ) : (
              <div className="relative" ref={wrapRef}>
                <OceanButton
                  variant="wave"
                  size="sm"
                  onClick={() => setOpen((s) => !s)}
                  className="flex items-center gap-2"
                  aria-haspopup="true"
                  aria-expanded={open}
                >
                  <div className="w-8 h-8 rounded-full bg-white text-blue-600 flex items-center justify-center font-semibold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden sm:inline">{user.name}</span>
                </OceanButton>
                {open && (
                  <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded shadow-lg z-30">
                    <Link
                      to="/profile"
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Profile
                    </Link>
                    <Link
                      to="/my-reports"
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      My Reports
                    </Link>
                    <Link
                      to="/dashboard"
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Dashboard
                    </Link>
                    <Link
                      to="/settings"
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Settings
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <OceanButton variant="ghost" size="icon" className="md:hidden text-primary-foreground">
                <Menu className="h-5 w-5" />
              </OceanButton>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4 mt-8">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${isActive(item.path)
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-accent'
                        }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  );
                })}
                <div className="pt-4 border-t border-border">
                  {!user ? (
                    <div className="flex flex-col space-y-2">
                      <Link to="/login" className="w-full">
                        <OceanButton variant="wave" className="w-full">
                          Login
                        </OceanButton>
                      </Link>
                      <Link to="/signup" className="w-full">
                        <OceanButton variant="ocean" className="w-full">
                          Signup
                        </OceanButton>
                      </Link>
                    </div>
                  ) : (
                    <div className="flex flex-col space-y-2">
                      <Link to="/profile" className="w-full">
                        <OceanButton variant="ocean" className="w-full">
                          <User className="h-4 w-4 mr-2" />
                          My Profile
                        </OceanButton>
                      </Link>
                      <OceanButton onClick={handleLogout} variant="ghost" className="w-full">
                        Logout
                      </OceanButton>
                    </div>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}