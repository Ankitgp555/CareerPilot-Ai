import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Props = {
  applied: number;
  interview: number;
  rejected: number;
  offer: number;
};

export default function ApplicationsSummary({
  applied,
  interview,
  rejected,
  offer,
}: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Applications Summary</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">
              Applied
            </p>

            <p className="mt-2 text-3xl font-bold">
              {applied}
            </p>
          </div>

          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">
              Interview
            </p>

            <p className="mt-2 text-3xl font-bold">
              {interview}
            </p>
          </div>

          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">
              Offer
            </p>

            <p className="mt-2 text-3xl font-bold">
              {offer}
            </p>
          </div>

          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">
              Rejected
            </p>

            <p className="mt-2 text-3xl font-bold">
              {rejected}
            </p>
          </div>

        </div>
      </CardContent>
    </Card>
  );
}