import { getUsers } from "@/lib/services/admin.service";

import UsersSearch from "@/components/admin/users-search";
import UsersTable from "@/components/admin/users-table";
import UsersPagination from "@/components/admin/users-pagination";

type Props = {
  searchParams: Promise<{
    page?: string;
    search?: string;
  }>;
};

export default async function AdminUsersPage({
  searchParams,
}: Props) {
  const params = await searchParams;

  const page = Number(params.page ?? "1");
  const search = params.search ?? "";

  const {
    users,
    totalUsers,
    totalPages,
    currentPage,
  } = await getUsers({
    page,
    search,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          Users Management
        </h1>

        <p className="text-muted-foreground">
          Manage registered users.
        </p>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <UsersSearch defaultValue={search} />

        <p className="text-sm text-muted-foreground">
          Total Users:{" "}
          <span className="font-semibold text-foreground">
            {totalUsers}
          </span>
        </p>
      </div>

      <UsersTable users={users} />

      <UsersPagination
        currentPage={currentPage}
        totalPages={totalPages}
        search={search}
      />
    </div>
  );
}