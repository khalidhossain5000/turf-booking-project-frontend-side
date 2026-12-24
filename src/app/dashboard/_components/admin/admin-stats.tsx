"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

import {
  Users,
  Building2,
  CalendarDays,
  CircleDollarSign,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

import DashboardStatsSkeleton from "@/components/loading/skeleton/dashboard-stats-skeleton";
import { useGetDashboardAnalytics } from "@/hooks/analytics.hook";

// Types
interface MonthlyBooking {
  month: string;
  count: number;
}

interface MonthlyRevenue {
  month: string;
  amount: number;
}

interface MonthlyRegistration {
  month: string;
  count: number;
}

interface AdminAnalytics {
  role: string;
  year: number;
  summary: {
    totalUsers: number;
    totalTurfs: number;
    totalBookings: number;
    totalRevenue: number;
  };
  charts: {
    monthlyBookings: MonthlyBooking[];
    monthlyRevenue: MonthlyRevenue[];
    monthlyRegistrations: MonthlyRegistration[];
  };
}

// Chart configurations
const bookingChartConfig = {
  count: {
    label: "Bookings",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

const revenueChartConfig = {
  amount: {
    label: "Revenue",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

const registrationChartConfig = {
  count: {
    label: "Registrations",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig;

// Currency formatter
const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(amount);

const AdminStats = () => {
  const { data, isPending, isError } = useGetDashboardAnalytics();

  const analytics = data?.data as AdminAnalytics | undefined;

  if (isPending) {
    return <DashboardStatsSkeleton cards={4} charts={3} />;
  }

  if (
    isError ||
    !analytics?.summary ||
    !analytics?.charts
  ) {
    return (
      <Card>
        <CardContent className="py-10 text-center">
          <p className="text-sm text-muted-foreground">
            Unable to load dashboard analytics. Please try again.
          </p>
        </CardContent>
      </Card>
    );
  }

  const { summary, charts, year } = analytics;

  // Summary cards
  const statCards = [
    {
      title: "Total Users",
      value: summary.totalUsers,
      description: "Registered platform users",
      icon: Users,
      iconClass: "bg-blue-500/10 text-blue-500",
    },
    {
      title: "Total Turfs",
      value: summary.totalTurfs,
      description: "Turfs available on platform",
      icon: Building2,
      iconClass: "bg-green-500/10 text-green-500",
    },
    {
      title: "Total Bookings",
      value: summary.totalBookings,
      description: "Total platform bookings",
      icon: CalendarDays,
      iconClass: "bg-purple-500/10 text-purple-500",
    },
    {
      title: "Total Revenue",
      value: formatCurrency(summary.totalRevenue),
      description: "Total platform revenue",
      icon: CircleDollarSign,
      iconClass: "bg-orange-500/10 text-orange-500",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div>
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
          Admin Dashboard Overview
        </h2>

        <p className="text-sm text-muted-foreground">
          Monitor platform users, turfs, bookings and revenue in {year}.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>

                <div className={`rounded-lg p-2 ${stat.iconClass}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </CardHeader>

              <CardContent>
                <div className="text-2xl font-bold tracking-tight">
                  {stat.value}
                </div>

                <p className="mt-1 text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* Monthly Bookings */}
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Monthly Bookings</CardTitle>
            <CardDescription>
              Total bookings across the platform in {year}.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <ChartContainer
              config={bookingChartConfig}
              className="h-[280px] w-full"
            >
              <BarChart
                accessibilityLayer
                data={charts.monthlyBookings}
                margin={{
                  top: 12,
                  right: 8,
                  left: -16,
                  bottom: 0,
                }}
              >
                <CartesianGrid
                  vertical={false}
                  strokeDasharray="3 3"
                />

                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tick={{ fontSize: 11 }}
                  interval={0}
                />

                <YAxis
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11 }}
                />

                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent />}
                />

                <Bar
                  dataKey="count"
                  fill="var(--color-count)"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={38}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Monthly Revenue */}
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Monthly Revenue</CardTitle>
            <CardDescription>
              Total platform revenue throughout {year}.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <ChartContainer
              config={revenueChartConfig}
              className="h-[280px] w-full"
            >
              <BarChart
                accessibilityLayer
                data={charts.monthlyRevenue}
                margin={{
                  top: 12,
                  right: 8,
                  left: 0,
                  bottom: 0,
                }}
              >
                <CartesianGrid
                  vertical={false}
                  strokeDasharray="3 3"
                />

                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tick={{ fontSize: 11 }}
                  interval={0}
                />

                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11 }}
                  tickFormatter={(value: number) =>
                    value >= 1000
                      ? `${value / 1000}k`
                      : String(value)
                  }
                />

                <ChartTooltip
                  cursor={false}
                  content={
                    <ChartTooltipContent
                      formatter={(value) =>
                        formatCurrency(Number(value))
                      }
                    />
                  }
                />

                <Bar
                  dataKey="amount"
                  fill="var(--color-amount)"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={38}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Monthly User Registrations */}
        <Card className="min-w-0 xl:col-span-2">
          <CardHeader>
            <CardTitle>Monthly User Registrations</CardTitle>
            <CardDescription>
              New users joining the platform throughout {year}.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <ChartContainer
              config={registrationChartConfig}
              className="h-[280px] w-full"
            >
              <BarChart
                accessibilityLayer
                data={charts.monthlyRegistrations}
                margin={{
                  top: 12,
                  right: 8,
                  left: -16,
                  bottom: 0,
                }}
              >
                <CartesianGrid
                  vertical={false}
                  strokeDasharray="3 3"
                />

                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tick={{ fontSize: 11 }}
                  interval={0}
                />

                <YAxis
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11 }}
                />

                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent />}
                />

                <Bar
                  dataKey="count"
                  fill="var(--color-count)"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={45}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

      </div>
    </div>
  );
};

export default AdminStats;