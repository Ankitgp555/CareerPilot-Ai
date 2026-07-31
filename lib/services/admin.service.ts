import { connectDB } from "@/lib/db/mongoose";

import User from "@/models/User";

type GetUsersParams = {
  search?: string;
  page?: number;
  limit?: number;
};

export async function getUsers({
  search = "",
  page = 1,
  limit = 10,
}: GetUsersParams) {
  await connectDB();

  const query: Record<string, unknown> = {};

  if (search.trim()) {
    query.$or = [
      {
        name: {
          $regex: search,
          $options: "i",
        },
      },
      {
        email: {
          $regex: search,
          $options: "i",
        },
      },
    ];
  }

  const skip = (page - 1) * limit;

  const [users, totalUsers] = await Promise.all([
    User.find(query)
      .select("-password")
      .sort({
        createdAt: -1,
      })
      .skip(skip)
      .limit(limit)
      .lean(),

    User.countDocuments(query),
  ]);

  const formattedUsers = users.map((user) => ({
    ...user,
    _id: user._id.toString(),
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  }));

  const totalPages = Math.ceil(totalUsers / limit);

  return {
    users: formattedUsers,
    totalUsers,
    totalPages,
    currentPage: page,
    limit,
  };
}