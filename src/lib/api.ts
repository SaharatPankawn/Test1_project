import { Task, Category } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// ดึงงานทั้งหมด
export async function fetchTasks(params?: {
  category?: string;
  done?: boolean;
}): Promise<Task[]> {
  const query = new URLSearchParams();
  if (params?.category && params.category !== "all")
    query.set("category", params.category);
  if (params?.done !== undefined) query.set("done", String(params.done));

  const res = await fetch(`${API_URL}/tasks?${query.toString()}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch tasks");
  const json = await res.json();
  return json.data;
}

// สร้างงานใหม่
export async function createTask(text: string, category: Category): Promise<Task> {
  const res = await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, category }),
  });
  if (!res.ok) throw new Error("Failed to create task");
  const json = await res.json();
  return json.data;
}

// toggle done / update
export async function updateTask(
  id: string,
  updates: Partial<Pick<Task, "done" | "text" | "category">>
): Promise<Task> {
  const res = await fetch(`${API_URL}/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
  if (!res.ok) throw new Error("Failed to update task");
  const json = await res.json();
  return json.data;
}

// ลบงาน
export async function deleteTask(id: string): Promise<void> {
  const res = await fetch(`${API_URL}/tasks/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete task");
}

// ลบงานที่เสร็จแล้วทั้งหมด
export async function clearDoneTasks(): Promise<void> {
  const res = await fetch(`${API_URL}/tasks/done/clear`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to clear done tasks");
}
