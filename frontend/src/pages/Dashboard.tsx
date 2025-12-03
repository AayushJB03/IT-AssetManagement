import { useState, useEffect } from 'react';
import { Package, TrendingUp, AlertCircle, ServerCrash, Loader2, LineChart as LineChartIcon } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import KPIBox from '@/components/KPIBox';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { useAuth } from '@/context/AuthContext';
import { mockKPIs } from '@/data/mockData'; // Kept for the static "Asset Growth Trend" chart

const API_BASE_URL = 'http://localhost:5000/api';

// Define the shape of the data we expect from the backend
// NOTE: We've replaced assetsByDepartment with assetsByCategory
interface DashboardData {
  totalAssets: number;
  utilizationRate: number;
  upcomingExpiries: number;
  totalValue: number;
  assetsByStatus: { name: string; value: number }[];
  assetsByCategory: { name: string; count: number }[];
}

// Define colors for the pie chart to match your theme
const STATUS_COLORS: { [key: string]: string } = {
  'in-use': 'hsl(var(--primary))',
  'available': 'hsl(var(--success))',
  'maintenance': 'hsl(var(--warning))',
  'retired': 'hsl(var(--muted-foreground))',
};

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { token } = useAuth();

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!token) return;
      try {
        const response = await fetch(`${API_BASE_URL}/reports/dashboard-summary`, {
          headers: { 'Authorization': `Bearer ${token}` },
        });
        if (!response.ok) {
          throw new Error('Failed to load dashboard data. Please try again.');
        }
        const result = await response.json();
        setData(result);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboardData();
  }, [token]);

  // --- ADDED THIS FUNCTION ---
  // A custom function to render pretty labels on the pie chart
  const RADIAN = Math.PI / 180;
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }: any) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 1.3; // Position label outside the slice
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text x={x} y={y} fill="currentColor" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" className="text-xs fill-muted-foreground">
        {`${name} (${(percent * 100).toFixed(0)}%)`}
      </text>
    );
  };
  // --- END ADDED FUNCTION ---
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-3 text-lg font-medium text-muted-foreground">Loading Dashboard...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="text-center py-12 text-destructive-foreground bg-destructive/90 rounded-lg">
        <ServerCrash className="h-12 w-12 mx-auto mb-4" />
        <h3 className="text-xl font-semibold mb-2">Could Not Load Dashboard</h3>
        <p>{error || 'An unknown error occurred.'}</p>
      </div>
    );
  }

  return (
  <div className="min-h-screen w-full bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-4 md:px-8 py-6 text-slate-100 space-y-8">

    {/* Page Header */}
    <div className="flex flex-col gap-1">
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-300">
        Dashboard
      </h1>
      <p className="text-slate-400 text-sm md:text-base">
        Real-time overview of your IT asset inventory
      </p>
    </div>

    {/* KPI Cards */}
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <KPIBox
        title="Total Assets"
        value={data.totalAssets}
        icon={Package}
        className="bg-slate-900/70 border border-slate-800 shadow-xl shadow-slate-950/30 rounded-2xl backdrop-blur-xl"
      />

      <KPIBox
        title="Utilization Rate"
        value={`${data.utilizationRate}%`}
        icon={TrendingUp}
        className="bg-slate-900/70 border border-slate-800 shadow-xl shadow-slate-950/30 rounded-2xl backdrop-blur-xl"
      />

      <KPIBox
        title="Upcoming Expiries"
        value={data.upcomingExpiries}
        icon={AlertCircle}
        className="bg-slate-900/70 border border-slate-800 shadow-xl shadow-slate-950/30 rounded-2xl backdrop-blur-xl"
      />

      <KPIBox
        title="Total Asset Value"
        subtitle="Based on purchase cost"
        value={`₹${(data.totalValue / 100000).toFixed(2)}L`}
        icon={LineChartIcon}
        className="bg-slate-900/70 border border-slate-800 shadow-xl shadow-slate-950/30 rounded-2xl backdrop-blur-xl"
      />
    </section>

    {/* Charts Section */}
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">

      {/* Assets by Category */}
      <Card className="bg-slate-900/70 border border-slate-800 rounded-2xl shadow-xl shadow-slate-950/30 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-slate-200">Assets by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={data.assetsByCategory}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-800" />
              <XAxis dataKey="name" tick={{ fill: "rgb(148 163 184)" }} axisLine={false} />
              <YAxis tick={{ fill: "rgb(148 163 184)" }} axisLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgb(15 23 42)",
                  border: "1px solid rgb(51 65 85)",
                  borderRadius: "0.75rem",
                }}
              />
              <Bar dataKey="count" fill="#3b82f6" radius={[12, 12, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Assets by Status */}
      <Card className="bg-slate-900/70 border border-slate-800 rounded-2xl shadow-xl shadow-slate-950/30 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-slate-200">Assets by Status</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={data.assetsByStatus}
                cx="50%"
                cy="50%"
                outerRadius={100}
                labelLine={false}
                label={renderCustomizedLabel}
                dataKey="value"
              >
                {data.assetsByStatus.map((entry) => (
                  <Cell key={entry.name} fill={STATUS_COLORS[entry.name] ?? "#64748b"} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgb(15 23 42)",
                  border: "1px solid rgb(51 65 85)",
                  borderRadius: "0.75rem",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </section>

    {/* Growth Trend */}
    <section>
      <Card className="bg-slate-900/70 border border-slate-800 rounded-2xl shadow-xl shadow-slate-950/30 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-slate-200">Asset Growth Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockKPIs.monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(51 65 85)" />
              <XAxis dataKey="month" tick={{ fill: "rgb(148 163 184)" }} />
              <YAxis tick={{ fill: "rgb(148 163 184)" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgb(15 23 42)",
                  border: "1px solid rgb(51 65 85)",
                  borderRadius: "0.75rem",
                }}
              />
              <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </section>
  </div>
);
}