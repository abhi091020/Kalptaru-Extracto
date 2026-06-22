import BASE_URL from "./api";

export async function extractChallan(file, direction = "inward") {
  const formData = new FormData();
  formData.append("challan_image", file);
  formData.append("direction", direction);

  const response = await fetch(`${BASE_URL}/extract`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(
      error?.detail?.[0]?.msg || `Server error: ${response.status}`,
    );
  }

  return response.json();
}
