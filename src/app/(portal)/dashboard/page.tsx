"use client";

import { Header } from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Users,
  FileBarChart,
  TrendingUp,
  AlertCircle,
} from "lucide-react";

const summaryCards = [
  {
    title: "Total Users",
    value: "2,847",
    change: "+12.5%",
    icon: Users,
    trend: "up" as const,
  },
  {
    title: "Active Reports",
    value: "184",
    change: "+3.2%",
    icon: FileBarChart,
    trend: "up" as const,
  },
  {
    title: "Revenue",
    value: "$48,290",
    change: "+8.1%",
    icon: TrendingUp,
    trend: "up" as const,
  },
  {
    title: "Open Issues",
    value: "12",
    change: "-2",
    icon: AlertCircle,
    trend: "down" as const,
  },
];

const recentActivity = [
  {
    id: "TXN-001",
    user: "John Smith",
    action: "User Registration",
    status: "completed",
    date: "2026-03-01",
  },
  {
    id: "TXN-002",
    user: "Sarah Johnson",
    action: "Report Generated",
    status: "completed",
    date: "2026-03-01",
  },
  {
    id: "TXN-003",
    user: "Michael Chen",
    action: "Account Updated",
    status: "pending",
    date: "2026-02-28",
  },
  {
    id: "TXN-004",
    user: "Emma Wilson",
    action: "Password Reset",
    status: "completed",
    date: "2026-02-28",
  },
  {
    id: "TXN-005",
    user: "David Brown",
    action: "Permission Changed",
    status: "warning",
    date: "2026-02-27",
  },
  {
    id: "TXN-006",
    user: "Lisa Anderson",
    action: "Document Upload",
    status: "completed",
    date: "2026-02-27",
  },
  {
    id: "TXN-007",
    user: "Robert Taylor",
    action: "Login Attempt",
    status: "danger",
    date: "2026-02-26",
  },
];

const statusVariant = {
  completed: "success" as const,
  pending: "warning" as const,
  warning: "warning" as const,
  danger: "danger" as const,
};

export default function DashboardPage() {
  return (
    <>
      <Header title="Dashboard" description="Overview of your portal activity" />
      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {summaryCards.map((card) => (
              <Card key={card.title}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted">
                    {card.title}
                  </CardTitle>
                  <card.icon className="h-5 w-5 text-muted" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">
                    {card.value}
                  </div>
                  <p className="mt-1 text-sm text-success font-medium">
                    {card.change} from last month
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recent Activity Table */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentActivity.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium text-primary">
                        {item.id}
                      </TableCell>
                      <TableCell>{item.user}</TableCell>
                      <TableCell>{item.action}</TableCell>
                      <TableCell>
                        <Badge variant={statusVariant[item.status as keyof typeof statusVariant]}>
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted">{item.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </ScrollArea>
    </>
  );
}
