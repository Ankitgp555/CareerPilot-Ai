import JobPosting from "@/models/JobPosting";

export async function createJobPosting(data: any) {
  return await JobPosting.create(data);
}

export async function getAllJobPostings() {
  return await JobPosting.find({
    isActive: true,
  }).sort({
    createdAt: -1,
  });
}

