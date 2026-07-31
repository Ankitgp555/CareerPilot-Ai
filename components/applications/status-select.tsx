"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { appToast } from "@/lib/toast";

type Props = {
  applicationId: string;
  status: string;
};

export default function StatusSelect({
  applicationId,
  status,
}: Props) {
  const router = useRouter();
  const [selectedStatus, setSelectedStatus] = useState(status);

  useEffect(() => {
    setSelectedStatus(status);
  }, [status]);

  async function updateStatus(value: string | null) {
    if (!value) return;

    const previous = selectedStatus;

    setSelectedStatus(value);

    try {
      const response = await fetch(
        `/api/applications/${applicationId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: value,
          }),
        }
      );

      if (!response.ok) {
        setSelectedStatus(previous);
        appToast.error("Failed to update status.");
        return;
      }

      router.refresh();
    } catch (error) {
      console.error(error);
      setSelectedStatus(previous);
      appToast.error("Something went wrong.");
    }
  }

  return (
    <Select
      value={selectedStatus}
      onValueChange={updateStatus}
    >
      <SelectTrigger className="w-[150px]">
        <SelectValue />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value="Applied">
          Applied
        </SelectItem>

        <SelectItem value="Interview">
          Interview
        </SelectItem>

        <SelectItem value="Offer">
          Offer
        </SelectItem>

        <SelectItem value="Rejected">
          Rejected
        </SelectItem>

        <SelectItem value="Withdrawn">
          Withdrawn
        </SelectItem>
      </SelectContent>
    </Select>
  );
}