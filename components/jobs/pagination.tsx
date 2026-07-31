"use client";

import { useRouter, useSearchParams } from "next/navigation";

type Props = {
  currentPage: number;
  totalPages: number;
  basePath: string;
};

export default function Pagination({
  currentPage,
  totalPages,
  basePath,
}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function changePage(page: number) {
    if (page < 1 || page > totalPages) return;

    const params = new URLSearchParams(searchParams.toString());

    params.set("page", page.toString());

    router.push(`${basePath}?${params.toString()}`);
  }

  return (
    <div className="mt-10 mb-5 flex justify-center gap-2">
      <button
        disabled={currentPage === 1}
        onClick={() => changePage(currentPage - 1)}
        className="rounded border px-4 py-2 disabled:opacity-50"
      >
        Previous
      </button>

      {Array.from({ length: totalPages }, (_, index) => {
        const page = index + 1;

        return (
          <button
            key={page}
            onClick={() => changePage(page)}
            className={`rounded border px-4 py-2 ${
              currentPage === page
                ? "bg-primary text-primary-foreground"
                : ""
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        disabled={currentPage === totalPages}
        onClick={() => changePage(currentPage + 1)}
        className="rounded border px-4 py-2 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}