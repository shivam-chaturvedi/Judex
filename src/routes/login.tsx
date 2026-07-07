import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth, type Role } from "@/lib/auth";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — AXIS Competition Platform" },
      { name: "description", content: "Sign in or create an account to access the AXIS judging and hosting console." },
    ],
  }),
  component: Login,
});

function Login() {
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<Role>("judge");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const u = mode === "signin" ? signIn(email, password) : signUp(name, email, password, role);
    navigate({ to: u.role === "host" ? "/host" : "/contests" });
  };

  return (
    <div className="grid min-h-screen grid-cols-1 bg-background lg:grid-cols-[1fr_480px]">
      <aside className="hidden flex-col justify-between border-r border-border bg-card p-12 lg:flex">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            AXIS · Competition Platform
          </p>
          <p className="mt-1 text-sm font-semibold tracking-tight">Judge & Host Console</p>
        </div>
        <div className="space-y-6">
          <h1 className="text-4xl font-medium leading-tight tracking-tight">
            Structured judging.<br />Calm decision-making.
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            AXIS supports academic and institutional competitions with formal judging
            workflows, integrity tooling, and an AI assistant that helps — without
            overriding the panel's decisions.
          </p>
          <ul className="space-y-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            <li>· Hosts schedule, configure rules, and assign judges</li>
            <li>· Judges review submissions, deliberate, and award prizes</li>
            <li>· AI provides per-contestant summaries on request</li>
          </ul>
        </div>
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          v3.12.0 · © AXIS Council
        </p>
      </aside>

      <main className="flex flex-col justify-center px-8 py-12 sm:px-16">
        <div className="mx-auto w-full max-w-sm">
          <div className="border-b border-border pb-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {mode === "signin" ? "Access" : "Create account"}
            </p>
            <h2 className="mt-1 text-2xl font-medium tracking-tight">
              {mode === "signin" ? "Sign in to continue" : "Register a new account"}
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {mode === "signin"
                ? "Use your assigned credentials. Hosts and judges share one entry point."
                : "Specify your role to receive the appropriate workspace."}
            </p>
          </div>

          <form onSubmit={submit} className="mt-6 space-y-4">
            {mode === "signup" && (
              <Field label="Full name">
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none"
                  placeholder="Dr. Helena Voss"
                />
              </Field>
            )}
            <Field label="Email">
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none"
                placeholder="you@institution.org"
              />
            </Field>
            <Field label="Password">
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none"
                placeholder="••••••••"
              />
            </Field>
            {mode === "signup" && (
              <Field label="Role">
                <div className="grid grid-cols-2 gap-px border border-border bg-border">
                  {(["judge", "host"] as Role[]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`px-3 py-2 font-mono text-[11px] uppercase tracking-wider ${
                        role === r ? "bg-foreground text-background" : "bg-card text-foreground hover:bg-muted"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </Field>
            )}

            <button
              type="submit"
              className="w-full border border-foreground bg-foreground px-3 py-2.5 font-mono text-[11px] uppercase tracking-wider text-background"
            >
              {mode === "signin" ? "Sign in" : "Create account"}
            </button>

            <p className="pt-2 text-center font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {mode === "signin" ? "No account?" : "Already registered?"}{" "}
              <button
                type="button"
                onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
                className="text-foreground underline-offset-4 hover:underline"
              >
                {mode === "signin" ? "Create one" : "Sign in"}
              </button>
            </p>
          </form>

          <p className="mt-8 border-t border-border pt-4 font-mono text-[10px] leading-relaxed text-muted-foreground">
            Tip · Sign in with an email starting with <span className="text-foreground">host@</span>{" "}
            to enter the host workspace, anything else opens the judge workspace.
          </p>
        </div>
      </main>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}
