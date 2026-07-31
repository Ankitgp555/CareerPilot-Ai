import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { TrendingUp } from "lucide-react";

type StatsCardProps = {
  title: string;
  value: string | number;
};

export default function StatsCard({
  title,
  value,
}: StatsCardProps) {
  return (
    <Card className="group border-slate-200 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-sm font-medium text-slate-500">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <p className="text-4xl font-bold tracking-tight">
          {value}
        </p>
      </CardContent>
    </Card>
  );
}