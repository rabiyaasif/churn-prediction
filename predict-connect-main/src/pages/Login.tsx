import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // Helper: generate clientId/apiKey
  const generateClientId = () => `cp_${Math.random().toString(36).substr(2, 8)}`;
  const generateApiKey = () => `sk_${Math.random().toString(36).substr(2, 12)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      // Get all users from localStorage or empty object
      const users = JSON.parse(localStorage.getItem('users') || '{}');

      let user = users[email];

      if (!user) {
        // New user: generate and save
        user = {
          email,
          clientId: generateClientId(),
          apiKey: generateApiKey()
        };
        users[email] = user;
        localStorage.setItem('users', JSON.stringify(users));
      }
      
      // Store current user info for easy access
      localStorage.setItem('user', JSON.stringify(user));

      navigate('/connect');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">ChurnPredict Login</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email or Username</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>
            <Button type="submit" className="w-full">
              Login
            </Button>
            <div className="text-center text-sm mt-2">
              {/* Disabled sign up link */}
              <span className="text-muted-foreground cursor-not-allowed select-none opacity-50">
                Sign up coming soon
              </span>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
