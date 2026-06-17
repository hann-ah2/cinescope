import {
    createFileRoute,
    Link,
    useNavigate,
} from "@tanstack/react-router";

import { useState, type FormEvent } from "react";
import { Clapperboard } from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/login")({
    head: () => ({
        meta: [
            {
                title: "Login — CineScope",
            },
        ],
    }),
    component: LoginPage,
});

function LoginPage() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setError("");
        setSubmitting(true);

        try {
            await login(email, password);
            await navigate({ to: "/" });
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Failed to log in",
            );
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12">
            <div className="w-full rounded-2xl border border-border bg-card p-6 shadow-lg sm:p-8">
                <div className="mb-6 text-center">
                    <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground">
                        <Clapperboard className="h-6 w-6" />
                    </span>

                    <h1 className="mt-4 font-display text-2xl font-bold">
                        Welcome back
                    </h1>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Log in to access your saved movies
                    </p>
                </div>

                <form className="space-y-5" onSubmit={handleSubmit}>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>

                        <Input
                            id="email"
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>

                        <Input
                            id="password"
                            type="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(event) =>
                                setPassword(event.target.value)
                            }
                            required
                        />
                    </div>

                    {error && (
                        <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                            {error}
                        </p>
                    )}

                    <Button
                        type="submit"
                        className="w-full"
                        disabled={submitting}
                    >
                        {submitting ? "Logging in..." : "Log in"}
                    </Button>
                </form>

                <p className="mt-6 text-center text-sm text-muted-foreground">
                    Don&apos;t have an account?{" "}
                    <Link
                        to="/register"
                        className="font-semibold text-primary hover:underline"
                    >
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
}