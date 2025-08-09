import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

import { useEffect, useState } from "react";

type Event = {
  id: number;
  eventType: string;
  data: string;
  timestamp: string;
  clientId: string;
};


const Dashboard = () => {

  const [events, setEvents] = useState<Event[]>([]);

useEffect(() => {
  fetch("http://localhost:8081/api/events")

    .then(res => res.json())
    .then(data => setEvents(data))
    .catch(err => console.error("❌ Failed to fetch events:", err));
}, []);


  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.reload();
  };

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">ChurnPredict Dashboard</h1>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate('/connect')}>Connection Settings</Button>
            <span className="text-sm text-muted-foreground self-center">{user.email}</span>
            <Button variant="outline" onClick={handleLogout}>Logout</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Total Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2,847</div>
              <p className="text-sm text-green-600">+12% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Churn Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3.2%</div>
              <p className="text-sm text-green-600">-0.5% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">At Risk Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">91</div>
              <p className="text-sm text-yellow-600">+7 new this week</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Retention Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">96.8%</div>
              <p className="text-sm text-green-600">+0.5% from last month</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-2 bg-red-50 rounded">
                <span>user_847 - High churn risk</span>
                <span className="text-red-600 text-sm">Contact recommended</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-yellow-50 rounded">
                <span>user_293 - Medium churn risk</span>
                <span className="text-yellow-600 text-sm">Monitor closely</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-red-50 rounded">
                <span>user_156 - High churn risk</span>
                <span className="text-red-600 text-sm">Immediate action needed</span>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="mt-6">
  <CardHeader>
    <CardTitle>🔴 Live Events from Ecommerce Site</CardTitle>
  </CardHeader>
  <CardContent>
    {events.length === 0 ? (
      <p className="text-muted-foreground text-sm">No events tracked yet.</p>
    ) : (
      <div className="overflow-x-auto">
        <table className="w-full text-sm border border-gray-200">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-2 border-b">Event</th>
              <th className="p-2 border-b">Client ID</th>
              <th className="p-2 border-b">Data</th>
              <th className="p-2 border-b">Time</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.id} className="border-t hover:bg-gray-50">
                <td className="p-2">{event.eventType}</td>
                <td className="p-2">{event.clientId}</td>
                <td className="p-2 truncate max-w-xs">
                  {JSON.stringify(JSON.parse(event.data))}
                </td>
                <td className="p-2">
                  {new Date(event.timestamp).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </CardContent>
</Card>

      </div>
    </div>
  );
};

export default Dashboard;