"use client";

import { useState } from "react";

import { useRouter, useSearchParams } from "next/navigation";

import { Search, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Props = {
  defaultValue: string;
};

export default function UsersSearch({
  defaultValue,
}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(defaultValue);

  function handleSearch() {
    const params = new URLSearchParams(searchParams.toString());

    if (search.trim()) {
      params.set("search", search.trim());
    } else {
      params.delete("search");
    }

    params.set("page", "1");

    router.push(`/admin/users?${params.toString()}`);
  }

  function handleClear() {
    setSearch("");
    router.push("/admin/users");
  }

  return (
    <div className="flex w-full max-w-lg items-center gap-2">
      <Input
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSearch();
          }
        }}
      />

      <Button onClick={handleSearch}>
        <Search className="h-4 w-4" />
      </Button>

      {search && (
        <Button
          variant="outline"
          onClick={handleClear}
        >
          <X className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}