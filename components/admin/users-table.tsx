"use client";

import { useState } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";

import DeleteUserDialog from "./delete-user-dialog";

type User = {
  _id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
};

type Props = {
  users: User[];
};

export default function UsersTable({
  users,
}: Props) {
  const [selectedUserId, setSelectedUserId] =
    useState("");

  const [open, setOpen] = useState(false);

  if (users.length === 0) {
    return (
      <div className="rounded-lg border py-12 text-center">
        <h3 className="text-lg font-semibold">
          No users found
        </h3>

        <p className="mt-2 text-sm text-muted-foreground">
          Try changing your search.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>

              <TableHead>Email</TableHead>

              <TableHead>Role</TableHead>

              <TableHead>Joined</TableHead>

              <TableHead className="text-right">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {users.map((user) => (
              <TableRow key={user._id}>
                <TableCell className="font-medium">
                  {user.name}
                </TableCell>

                <TableCell>
                  {user.email}
                </TableCell>

                <TableCell className="capitalize">
                  {user.role}
                </TableCell>

                <TableCell>
                  {new Date(
                    user.createdAt
                  ).toLocaleDateString("en-GB")}
                </TableCell>

                <TableCell className="text-right">
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => {
                      setSelectedUserId(user._id);
                      setOpen(true);
                    }}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <DeleteUserDialog
        userId={selectedUserId}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  );
}