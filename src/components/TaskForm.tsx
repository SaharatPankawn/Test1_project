"use client";

import { useState } from "react";
import { Category } from "@/types";
import styles from "./TaskForm.module.css";

interface Props {
  onAdd: (text: string, category: Category) => Promise<void>;
}

const CATEGORIES: { value: Category; label: string }[] = [
  { value: "work", label: "งาน" },
  { value: "personal", label: "ส่วนตัว" },
  { value: "shopping", label: "ช้อปปิ้ง" },
  { value: "other", label: "อื่นๆ" },
];

export default function TaskForm({ onAdd }: Props) {
  const [text, setText] = useState("");
  const [category, setCategory] = useState<Category>("work");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || loading) return;
    setLoading(true);
    try {
      await onAdd(text.trim(), category);
      setText("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        placeholder="เพิ่มงานใหม่..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={200}
        disabled={loading}
      />
      <select
        className={styles.select}
        value={category}
        onChange={(e) => setCategory(e.target.value as Category)}
        disabled={loading}
      >
        {CATEGORIES.map((c) => (
          <option key={c.value} value={c.value}>
            {c.label}
          </option>
        ))}
      </select>
      <button className={styles.btn} type="submit" disabled={loading || !text.trim()}>
        {loading ? "..." : "+ เพิ่ม"}
      </button>
    </form>
  );
}
