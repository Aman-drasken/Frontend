import { IconTrendingUp } from "@tabler/icons-react"

import { PageHeader } from "@/components/common"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const assignedTasks = [
  {
    name: "Amit Sharma",
    phone: "+91 98765 43210",
    email: "amit.sharma@example.com",
    status: "In Progress",
    progress: "Call details: follow-up pending",
  },
  {
    name: "Neha Verma",
    phone: "+91 91234 56780",
    email: "neha.verma@example.com",
    status: "Call Done",
    progress: "Call details: connected and updated",
  },
  {
    name: "Rahul Mehta",
    phone: "+91 99887 76655",
    email: "rahul.mehta@example.com",
    status: "Pending",
    progress: "Call details: not reached yet",
  },
]

export default function AssignedTaskPage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Assigned Task"
        description="Tasks assigned to the currently logged-in user"
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <StatCard
          title="Total assigned task/lead"
          value="128"
          badgeLabel="+12.5%"
          summary="Assigned items are active"
          description="Assigned work is being tracked"
        />
        <StatCard
          title="Total outreach today"
          value="42"
          badgeLabel="+4.8%"
          summary="Today's outreach is in progress"
          description="Track today's follow-ups"
        />
        <StatCard
          title="Total assigned leads this month"
          value="76"
          badgeLabel="+9.1%"
          summary="Monthly lead flow is steady"
          description="Monthly lead assignment overview"
        />
      </div>

      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle>Assigned Leads</CardTitle>
        </CardHeader>
        <CardContent className="px-0">
          <Table>
            <TableHeader className="[&_tr]:bg-muted/50 [&_tr]:border-border">
              <TableRow>
                <TableHead className="px-6 font-semibold text-foreground">Name</TableHead>
                <TableHead className="font-semibold text-foreground">Phone No.</TableHead>
                <TableHead className="font-semibold text-foreground">Email ID</TableHead>
                <TableHead className="font-semibold text-foreground">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assignedTasks.map((task) => (
                <TableRow key={task.email}>
                  <TableCell className="px-6 font-medium">
                    {task.name}
                  </TableCell>
                  <TableCell>{task.phone}</TableCell>
                  <TableCell>{task.email}</TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <Badge variant="secondary">{task.status}</Badge>
                      <p className="text-xs text-muted-foreground">
                        {task.progress}
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

function StatCard({
  title,
  value,
  badgeLabel,
  summary,
  description,
}: {
  title: string
  value: string
  badgeLabel: string
  summary: string
  description: string
}) {
  return (
    <Card className="@container/card">
      <CardHeader>
        <CardDescription>{title}</CardDescription>
        <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
          {value}
        </CardTitle>
        <CardAction>
          <Badge variant="outline">
            <IconTrendingUp />
            {badgeLabel}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter className="flex-col items-start gap-1.5 text-sm">
        <div className="line-clamp-1 flex gap-2 font-medium">
          {summary} <IconTrendingUp className="size-4" />
        </div>
        <div className="text-muted-foreground">{description}</div>
      </CardFooter>
    </Card>
  )
}