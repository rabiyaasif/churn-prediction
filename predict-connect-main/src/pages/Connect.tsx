import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";

const Connect = () => {
  const [user, setUser] = useState<any>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [copied, setCopied] = useState(false);
  const [testing, setTesting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      // Redirect to login if no user found
      navigate("/login");
    }
  }, [navigate]);

  // URLs for track.js script and API, fallback to localhost
  const TRACK_JS_URL =
    import.meta.env.VITE_TRACK_JS_URL || "http://localhost:8081/track.js";
  const TRACK_API_URL =
    import.meta.env.VITE_TRACK_API_URL || "http://localhost:8081/api/track";

  // Generate JS snippet dynamically
  const jsSnippet = user
    ? `<script 
  src="${TRACK_JS_URL}" 
  data-client-id="${user.clientId}" 
  data-api-key="${user.apiKey}" 
  data-endpoint="${TRACK_API_URL}"
  async>
</script>`
    : "";

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(jsSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  const testConnection = async () => {
    if (!user) return;
    setTesting(true);
    setError(null);
    setIsConnected(false);

    try {
      // Check if track.js file is accessible
      const res = await fetch(TRACK_JS_URL, { method: "HEAD" });
      if (!res.ok) throw new Error("Tracking script not found");

      // Send test event to backend
      const testRes = await fetch(TRACK_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientId: user.clientId,
          apiKey: user.apiKey,
          eventType: "connection_test",
          timestamp: Date.now(),
          properties: { page: "connect_screen" },
        }),
      });

      if (!testRes.ok) {
        const errorText = await testRes.text();
        throw new Error(errorText || "Test connection failed");
      }

      setIsConnected(true);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Connection test failed");
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Connect Your Website</h1>
          <span className="text-sm text-muted-foreground">{user?.email}</span>
        </div>

        {/* Connection status */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Connection Status</CardTitle>
              <Badge variant={isConnected ? "default" : "secondary"}>
                {isConnected ? "✅ Connected" : "❌ Not Connected"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            {isConnected && (
              <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded">
                <p className="text-green-800">Website connected successfully!</p>
                <Button onClick={() => navigate("/dashboard")} className="mt-2">
                  Go to Dashboard
                </Button>
              </div>
            )}

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-800">
                <p>Error: {error}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* JS Snippet */}
        <Card>
          <CardHeader>
            <CardTitle>JS Tracking Snippet</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto whitespace-pre-wrap break-all">
                <code>{jsSnippet}</code>
              </pre>
            </div>
            <div className="flex gap-2">
              <Button onClick={copySnippet}>
                {copied ? "Copied!" : "Copy Snippet"}
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  alert(
                    "Paste this snippet inside the <head> tag of your ecommerce store's HTML file."
                  )
                }
              >
                Where do I paste this?
              </Button>
              <Button
                variant="outline"
                onClick={() => window.open(TRACK_JS_URL, "_blank")}
              >
                View track.js
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Test connection */}
        {!isConnected && (
          <Card>
            <CardHeader>
              <CardTitle>Test Connection</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Click below to check if your tracking script and backend are working.
              </p>
              <Button onClick={testConnection} variant="outline" disabled={testing}>
                {testing ? "Testing..." : "Test Connection"}
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Connect;
