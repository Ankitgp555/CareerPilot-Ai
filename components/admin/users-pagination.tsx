"use client";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

type Props = {
  currentPage: number;
  totalPages: number;
  search: string;
};

export default function UsersPagination({
  currentPage,
  totalPages,
  search,
}: Props) {
  const router = useRouter();

  function navigate(page: number) {
    const params = new URLSearchParams();

    params.set("page", page.toString());

    if (search) {
      params.set("search", search);
    }

    router.push(`/admin/users?${params.toString()}`);
  }

  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex items-center justify-between border-t pt-4">
      <Button
        variant="outline"
        disabled={currentPage === 1}
        onClick={() => navigate(currentPage - 1)}
      >
        Previous
      </Button>

      <div className="flex items-center gap-2">
        {Array.from(
          { length: totalPages },
          (_, index) => index + 1
        ).map((page) => (
          <Button
            key={page}
            variant={
              currentPage === page
                ? "default"
                : "outline"
            }
            onClick={() => navigate(page)}
          >
            {page}
          </Button>
        ))}
      </div>

      <Button
        variant="outline"
        disabled={currentPage === totalPages}
        onClick={() => navigate(currentPage + 1)}
      >
        Next
      </Button>
    </div>
  );
}