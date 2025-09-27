import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Lock, Mail, User, X } from "lucide-react";
import { OceanButton } from "@/components/ui/ocean-button";

export default function Signup({ setIsAuthenticated }) {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signup(e, role, email, password);
      setIsAuthenticated(true)
      navigate("/login")
      // After signup - go to profile (or to login if you prefer)
    } catch (err) {
      console.log(err)
      alert("Signup failed (mock).");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      <a href="/">
        <OceanButton className="m-5">
          <X />
        </OceanButton>
      </a>
      {/* Left Side with Gradient + Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-[var(--gradient-depth)] text-white items-center justify-center p-12 relative overflow-hidden">
        <div className="text-center max-w-md z-10">
          {/* Logo */}
          <div className="flex justify-center">
            <img src="/favicon.ico" alt="" className="h-40 w-40" />
          </div>
          <h1 className="text-4xl text-muted-foreground font-bold mb-4">Welcome to OceanGuard</h1>
          <p className="text-lg text-muted-foreground opacity-90">
            Uniting communities and technology against ocean hazards.
          </p>
        </div>
        {/* Decorative wave overlay */}
        <div className="absolute bottom-0 left-0 w-full h-40 bg-[var(--gradient-wave)] opacity-30 rounded-t-full blur-3xl"></div>
      </div>

      {/* Right Side with Form */}
      <div className="flex flex-1 items-center justify-center bg-background p-6">
        <form
          onSubmit={handleSubmit}
          className="bg-card/80 backdrop-blur-lg text-card-foreground p-8 rounded-[var(--radius)] shadow-[var(--shadow-depth)] w-full max-w-md"
        >
          <h2 className="text-2xl font-bold text-center mb-2">Welcome Back</h2>
          <p className="text-center text-muted-foreground mb-8 text-sm">
            Sign in to continue exploring the ocean of opportunities
          </p>

          {/* Role */}
          <label className="block mb-2 text-sm text-muted-foreground">Role</label>
          <div className="relative mb-6">
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
              className="w-full border border-border bg-background/70 text-foreground p-3 pl-10 rounded-[var(--radius)] focus:ring-2 focus:ring-ring transition appearance-none"
            >
              <option value="" disabled>
                Select your role
              </option>
              <option value="citizen">Citizen</option>
              <option value="volunteer">Volunteer</option>
              <option value="official">Official</option>
            </select>
            <span className="absolute left-3 top-3.5 text-muted-foreground">
              <User />
            </span>
          </div>

          {/* Email */}
          <label className="block mb-2 text-sm text-muted-foreground">Email</label>
          <div className="relative mb-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-border bg-background/70 text-foreground p-3 pl-10 rounded-[var(--radius)] focus:ring-2 focus:ring-ring transition"
            />
            <span className="absolute left-3 top-3.5 text-muted-foreground">
              <Mail />
            </span>
          </div>

          {/* Password */}
          <label className="block mb-2 text-sm text-muted-foreground">Password</label>
          <div className="relative mb-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border border-border bg-background/70 text-foreground p-3 pl-10 rounded-[var(--radius)] focus:ring-2 focus:ring-ring transition"
            />
            <span className="absolute left-3 top-3.5 text-muted-foreground">
              <Lock />
            </span>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-primary to-secondary text-primary-foreground py-3 rounded-[var(--radius)] shadow-[var(--shadow-float)] font-semibold hover:scale-[1.02] hover:shadow-[var(--shadow-depth)] transition disabled:opacity-60"
          >
            {loading ? "Signing up..." : "Sign-up"}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="h-px bg-border flex-1"></div>
            <span className="text-xs text-muted-foreground">OR</span>
            <div className="h-px bg-border flex-1"></div>
          </div>

          {/* Signup Link */}
          <p className="text-sm text-center text-muted-foreground">
            Have an account already?{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-secondary hover:underline font-medium"
            >
              Login
            </button>
          </p>
        </form>

      </div>
    </div>
  );
}
