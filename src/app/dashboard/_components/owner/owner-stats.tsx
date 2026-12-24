"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

import {
  Building2,
  CalendarDays,
  CheckCircle2,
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

interface DashboardAnalytics {
  role: string;
  year: number;
  summary: {
    activeTurfs: number;
    totalBookings: number;
    completedBookings: number;
    totalRevenue: number;
  };
  charts: {
    monthlyBookings: {
      month: string;
      count: number;
    }[];
    monthlyRevenue: {
      month: string;
      amount: number;
    }[];
  };
}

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

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(amount);

const OwnerStats = () => {
  const { data, isPending, isError } = useGetDashboardAnalytics();

  const analytics = data?.data as DashboardAnalytics | undefined;

  if (isPending) {
    return <DashboardStatsSkeleton />;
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

  const statCards = [
    {
      title: "Active Turfs",
      value: summary.activeTurfs,
      description: "Currently active turfs",
      icon: Building2,
      iconClass: "bg-blue-500/10 text-blue-500",
    },
    {
      title: "Total Bookings",
      value: summary.totalBookings,
      description: "Bookings received",
      icon: CalendarDays,
      iconClass: "bg-green-500/10 text-green-500",
    },
    {
      title: "Completed Bookings",
      value: summary.completedBookings,
      description: "Successfully completed",
      icon: CheckCircle2,
      iconClass: "bg-purple-500/10 text-purple-500",
    },
    {
      title: "Total Revenue",
      value: formatCurrency(summary.totalRevenue),
      description: "Total booking revenue",
      icon: CircleDollarSign,
      iconClass: "bg-orange-500/10 text-orange-500",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div>
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
          Dashboard Overview
        </h2>
        <p className="text-sm text-muted-foreground">
          Track your turf performance, bookings and revenue in {year}.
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
              Total bookings received throughout {year}.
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
              Your monthly revenue throughout {year}.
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
      </div>
    </div>
  );
};

export default OwnerStats;