export async function setActiveResume(
  resumeId: string
) {
  const response = await fetch(
    `/api/resume/${resumeId}/active`,
    {
      method: "PATCH",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message);
  }

  return data;
}

export async function deleteResume(resumeId: string) {
  const response = await fetch(`/api/resume/${resumeId}`, {
    method: "DELETE",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message);
  }

  return data;
}

export async function getResume(id: string) {
  const response = await fetch(`/api/resume/${id}`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message);
  }

  return data;
}

export async function getActiveResume() {
  const response = await fetch("/api/resume/active");

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message);
  }

  return data;
}