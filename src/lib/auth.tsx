import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Role = "host" | "judge";

export interface User {
  name: string;
  email: string;
  role: Role;
  organisation?: string;
}

interface AuthCtx {
  user: User | null;
  signIn: (email: string, _password: string) => User;
  signUp: (name: string, email: string, _password: string, role: Role) => User;
  signOut: () => void;
  update: (patch: Partial<User>) => void;
}

const Ctx = createContext<AuthCtx | null>(null);
const KEY = "axis.auth.user";

function inferRole(email: string): Role {
  return /^host[@.]|^admin@/i.test(email.trim()) ? "host" : "judge";
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = localStorage.getItem(KEY);
    if (raw) {
      try {
        setUser(JSON.parse(raw));
      } catch {
        // ignore
      }
    }
  }, []);

  const persist = (u: User | null) => {
    setUser(u);
    if (typeof window !== "undefined") {
      if (u) localStorage.setItem(KEY, JSON.stringify(u));
      else localStorage.removeItem(KEY);
    }
  };

  const signIn = (email: string, _password: string): User => {
    const role = inferRole(email);
    const u: User = {
      email,
      role,
      name: role === "host" ? "Dr. Helena Voss" : "Prof. Adrian Larsen",
      organisation: "AXIS Council",
    };
    persist(u);
    return u;
  };

  const signUp = (name: string, email: string, _password: string, role: Role): User => {
    const u: User = { name, email, role, organisation: "AXIS Council" };
    persist(u);
    return u;
  };

  const signOut = () => persist(null);
  const update = (patch: Partial<User>) => user && persist({ ...user, ...patch });

  return <Ctx.Provider value={{ user, signIn, signUp, signOut, update }}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuth must be used inside AuthProvider");
  return v;
}
