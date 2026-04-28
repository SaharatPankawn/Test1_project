export type Category = "work" | "personal" | "shopping" | "other";

export interface Task {
  _id: string;
  text: string;
  category: Category;
  done: boolean;
  createdAt: string;
  updatedAt: string;
}

export type FilterType = "all" | "pending" | "done" | Category;
