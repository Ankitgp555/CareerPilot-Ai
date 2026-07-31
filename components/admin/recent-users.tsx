import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type User = {
  _id: string;
  name: string;
  email: string;
  createdAt: Date;
};

type Props = {
  users: User[];
};

export default function RecentUsers({
  users,
}: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Users</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {users.map((user) => (
            <div
              key={user._id}
              className="flex items-center justify-between border-b pb-3 last:border-0"
            >
              <div>
                <p className="font-medium">
                  {user.name}
                </p>

                <p className="text-sm text-muted-foreground">
                  {user.email}
                </p>
              </div>

              <p className="text-sm text-muted-foreground">
                {new Date(user.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}