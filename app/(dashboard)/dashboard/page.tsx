"use client";

import { StatCard } from "@/components/dashboard/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Package, CheckCircle, Clock } from "lucide-react";
import { mockLoads } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const revenueData = [
  { month: "Jun", revenue: 3500000 },
  { month: "Jul", revenue: 4100000 },
  { month: "Aug", revenue: 3800000 },
  { month: "Sep", revenue: 4800000 },
  { month: "Oct", revenue: 4600000 },
  { month: "Nov", revenue: 5300000 },
];

const routeData = [
  { route: "MUM-DEL", loads: 45 },
  { route: "BLR-HYD", loads: 38 },
  { route: "KOL-PUN", loads: 32 },
  { route: "CHE-BLR", loads: 28 },
];

export default function DashboardPage() {
  const stats = [
    {
      title: "Total Revenue",
      value: formatCurrency(5300000),
      change: "↑ 12.5% from last month",
      changeType: "positive" as const,
      icon: DollarSign,
    },
    {
      title: "Active Loads",
      value: "24",
      change: "8 pending assignment",
      changeType: "neutral" as const,
      icon: Package,
    },
    {
      title: "Completed Deliveries",
      value: "156",
      change: "↑ 8% from last month",
      changeType: "positive" as const,
      icon: CheckCircle,
    },
    {
      title: "Avg Delivery Time",
      value: "3.2 days",
      change: "↓ 0.3 days improvement",
      changeType: "positive" as const,
      icon: Clock,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} index={index} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #E5E7EB",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  dot={{ fill: "#3B82F6", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Routes */}
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Routes</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={routeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="route" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #E5E7EB",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="loads" fill="#3B82F6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Load Activities</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockLoads.slice(0, 5).map((load) => (
              <div
                key={load.id}
                className="flex items-center justify-between border-b border-gray-100 pb-4 last:border-0 last:pb-0"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <p className="font-medium text-gray-700">{load.loadNumber}</p>
                    <Badge variant={load.status}>{load.status}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-gray-600">
                    {load.origin.city}, {load.origin.state} → {load.destination.city},{" "}
                    {load.destination.state}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Pickup: {formatDate(load.pickupDate)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-700">
                    {formatCurrency(load.revenue)}
                  </p>
                  <p className="text-sm text-gray-600">{load.shipperName}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

