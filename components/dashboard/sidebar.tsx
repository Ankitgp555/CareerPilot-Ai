import Link from "next/link";

const menuItems = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Resume", href: "/resume" },
  { name: "Jobs", href: "/jobs" },
  { name: "Applications", href: "/applications" },
  { name: "Profile", href: "/profile" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 border-r bg-white p-6">
      <h1 className="mb-8 text-2xl font-bold text-blue-600">
        CareerPilot AI
      </h1>

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-lg px-4 py-2 hover:bg-gray-100"
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}