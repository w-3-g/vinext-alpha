"use client";

import { Header } from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Search, MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const users = [
  { id: 1, name: "John Smith", email: "john.smith@company.com", role: "Administrator", status: "active", lastLogin: "2026-03-01" },
  { id: 2, name: "Sarah Johnson", email: "sarah.j@company.com", role: "Manager", status: "active", lastLogin: "2026-03-01" },
  { id: 3, name: "Michael Chen", email: "m.chen@company.com", role: "Analyst", status: "active", lastLogin: "2026-02-28" },
  { id: 4, name: "Emma Wilson", email: "e.wilson@company.com", role: "Viewer", status: "inactive", lastLogin: "2026-02-15" },
  { id: 5, name: "David Brown", email: "d.brown@company.com", role: "Manager", status: "active", lastLogin: "2026-02-28" },
  { id: 6, name: "Lisa Anderson", email: "l.anderson@company.com", role: "Analyst", status: "active", lastLogin: "2026-02-27" },
  { id: 7, name: "Robert Taylor", email: "r.taylor@company.com", role: "Viewer", status: "suspended", lastLogin: "2026-01-20" },
  { id: 8, name: "Jennifer Lee", email: "j.lee@company.com", role: "Manager", status: "active", lastLogin: "2026-03-01" },
];

const statusVariant = {
  active: "success" as const,
  inactive: "secondary" as const,
  suspended: "danger" as const,
};

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase();
}

export default function UsersPage() {
  return (
    <>
      <Header title="Users" description="Manage user accounts and permissions" />
      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          {/* Toolbar */}
          <div className="flex items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <Input placeholder="Search users..." className="pl-9" />
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add User
            </Button>
          </div>

          {/* Users Table */}
          <Card>
            <CardHeader>
              <CardTitle>All Users ({users.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Login</TableHead>
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-9 w-9">
                            <AvatarFallback className="text-xs">
                              {getInitials(user.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-foreground">{user.name}</p>
                            <p className="text-sm text-muted">{user.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{user.role}</TableCell>
                      <TableCell>
                        <Badge variant={statusVariant[user.status as keyof typeof statusVariant]}>
                          {user.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted">{user.lastLogin}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem>Edit User</DropdownMenuItem>
                            <DropdownMenuItem className="text-danger">Deactivate</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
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
