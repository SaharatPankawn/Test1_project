"use client";

import { Task } from "@/types";
import styles from "./TaskItem.module.css";

const CAT_LABEL: Record<string, string> = {
  work: "งาน",
  personal: "ส่วนตัว",
  shopping: "ช้อปปิ้ง",
  other: "อื่นๆ",
};

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  if (diff < 60000) return "เมื่อกี้";
  if (diff < 3600000) return `${Math.floor(diff / 60000)} นาทีที่แล้ว`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)} ชม.ที่แล้ว`;
  return `${Math.floor(diff / 86400000)} วันที่แล้ว`;
}

interface Props {
  task: Task;
  onToggle: (id: string, done: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export default function TaskItem({ task, onToggle, onDelete }: Props) {
  return (
    <div className={`${styles.item} ${task.done ? styles.done : ""}`}>
      <button
        className={`${styles.check} ${task.done ? styles.checked : ""}`}
        onClick={() => onToggle(task._id, !task.done)}
        aria-label={task.done ? "Mark as pending" : "Mark as done"}
      />
      <span className={styles.text}>{task.text}</span>
      <span className={`${styles.badge} cat-${task.category}`}>
        {CAT_LABEL[task.category] ?? task.category}
      </span>
      <span className={styles.time}>{timeAgo(task.createdAt)}</span>
      <button
        className={styles.del}
        onClick={() => onDelete(task._id)}
        aria-label="Delete task"
      >
        ×
      </button>
    </div>
  );
}
