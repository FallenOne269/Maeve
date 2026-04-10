import { Suspense } from "react";
import Link from "next/link";
import {
  FolderKanban,
  CheckCircle2,
  Clock,
  AlertCircle,
  Plus,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

function StatCard({
  title,
  value,
  description,
  icon: Icon,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ElementType;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

function DashboardStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Total Projects"
        value="0"
        description="Active projects"
        icon={FolderKanban}
      />
      <StatCard
        title="Tasks Complete"
        value="0"
        description="Completed tasks"
        icon={CheckCircle2}
      />
      <StatCard
        title="In Progress"
        value="0"
        description="Active tasks"
        icon={Clock}
      />
      <StatCard
        title="Overdue"
        value="0"
        description="Tasks past due date"
        icon={AlertCircle}
      />
    </div>
  );
}

function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Your latest task updates and changes</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <Clock className="mb-3 h-8 w-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            No recent activity yet. Create a project to get started.
          </p>
          <Button variant="outline" className="mt-4" asChild>
            <Link href="/dashboard/projects">
              <Plus className="mr-2 h-4 w-4" />
              New Project
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Common tasks and shortcuts</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-2">
        <Button variant="outline" className="justify-start" asChild>
          <Link href="/dashboard/projects">
            <FolderKanban className="mr-2 h-4 w-4" />
            View All Projects
          </Link>
        </Button>
        <Button variant="outline" className="justify-start" asChild>
          <Link href="/dashboard/settings">
            <Badge variant="secondary" className="mr-2">
              New
            </Badge>
            Configure Settings
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back. Here&apos;s an overview of your workspace.
        </p>
      </div>

      <Suspense fallback={<div className="h-32 animate-pulse rounded-lg bg-muted" />}>
        <DashboardStats />
      </Suspense>

      <div className="grid gap-4 lg:grid-cols-2">
        <Suspense fallback={<div className="h-64 animate-pulse rounded-lg bg-muted" />}>
          <RecentActivity />
        </Suspense>
        <Suspense fallback={<div className="h-64 animate-pulse rounded-lg bg-muted" />}>
          <QuickActions />
        </Suspense>
      </div>
    </div>
  );
}
