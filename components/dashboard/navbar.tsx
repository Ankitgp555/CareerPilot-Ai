import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Navbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <h2 className="text-xl font-semibold">
        Welcome back 👋
      </h2>

      <Avatar>
        <AvatarFallback>AG</AvatarFallback>
      </Avatar>
    </header>
  );
}
