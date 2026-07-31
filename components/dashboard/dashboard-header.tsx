type DashboardHeaderProps = {
  userName: string;
};

export default function DashboardHeader({
  userName,
}: DashboardHeaderProps) {
  return (
    <div className="space-y-2">
      <h1 className="text-3xl font-bold">
        Welcome back, {userName}🎯
      </h1>

      <p className="text-muted-foreground">
        Keep improving your profile and applications!
      </p>
    </div>
  );
}