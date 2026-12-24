"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";
import {
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  ClipboardList,
} from "lucide-react";

import { useGetDashboardAnalytics } from "@/hooks/analytics.hook";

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



// API response types
interface MonthlyBooking {
  month: string;
  count: number;
}

interface MonthlySpending {
  month: string;
  amount: number;
}

interface DashboardAnalytics {
  role: string;
  year: number;
  summary: {
    totalBookings: number;
    confirmedBookings: number;
    completedBookings: number;
    totalSpent: number;
  };
  charts: {
    monthlyBookings: MonthlyBooking[];
    monthlySpending: MonthlySpending[];
  };
}

const bookingChartConfig = {
  count: {
    label: "Bookings",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

const spendingChartConfig = {
  amount: {
    label: "Spending",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(amount);

const Stats = () => {
  const { data, isPending, isError } = useGetDashboardAnalytics();


  const analytics = data?.data as DashboardAnalytics | undefined;

  if (isPending) {
    return <DashboardStatsSkeleton />;
  }

  if (isError || !analytics?.summary || !analytics?.charts) {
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
      title: "Total Bookings",
      value: summary.totalBookings,
      description: "All your bookings",
      icon: ClipboardList,
      iconClass: "bg-blue-500/10 text-blue-500",
    },
    {
      title: "Confirmed Bookings",
      value: summary.confirmedBookings,
      description: "Successfully confirmed",
      icon: CheckCircle2,
      iconClass: "bg-green-500/10 text-green-500",
    },
    {
      title: "Completed Bookings",
      value: summary.completedBookings,
      description: "Successfully completed",
      icon: CalendarDays,
      iconClass: "bg-purple-500/10 text-purple-500",
    },
    {
      title: "Total Spent",
      value: formatCurrency(summary.totalSpent),
      description: "Your total booking expenses",
      icon: CircleDollarSign,
      iconClass: "bg-orange-500/10 text-orange-500",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Dashboard heading */}
      <div>
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
          Dashboard Overview
        </h2>
        <p className="text-sm text-muted-foreground">
          Track your bookings and spending in {year}.
        </p>
      </div>

      {/* Summary cards */}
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
        {/* Monthly bookings chart */}
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Monthly Bookings</CardTitle>
            <CardDescription>
              Your booking activity throughout {year}.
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
                margin={{ top: 12, right: 8, left: -16, bottom: 0 }}
              >
                <CartesianGrid vertical={false} strokeDasharray="3 3" />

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

        {/* Monthly spending chart */}
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Monthly Spending</CardTitle>
            <CardDescription>
              Your monthly booking expenses in {year}.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <ChartContainer
              config={spendingChartConfig}
              className="h-[280px] w-full"
            >
              <BarChart
                accessibilityLayer
                data={charts.monthlySpending}
                margin={{ top: 12, right: 8, left: 0, bottom: 0 }}
              >
                <CartesianGrid vertical={false} strokeDasharray="3 3" />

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
                      formatter={(value) => formatCurrency(Number(value))}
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

export default Stats;