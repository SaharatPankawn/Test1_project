"use client";

import { useEffect, useState, useCallback } from "react";
import { Task, FilterType, Category } from "@/types";
import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
  clearDoneTasks,
} from "@/lib/api";
import TaskForm from "@/components/TaskForm";
import TaskItem from "@/components/TaskItem";
import FilterBar from "@/components/FilterBar";
import styles from "./page.module.css";

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterType>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTasks = useCallback(async () => {
    try {
      setError("");
      const data = await fetchTasks();
      setTasks(data);
    } catch {
      setError("ไม่สามารถโหลดข้อมูลได้ — กรุณาตรวจสอบ Backend");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleAdd = async (text: string, category: Category) => {
    const newTask = await createTask(text, category);
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleToggle = async (id: string, done: boolean) => {
    const updated = await updateTask(id, { done });
    setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
  };

  const handleDelete = async (id: string) => {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  const handleClearDone = async () => {
    await clearDoneTasks();
    setTasks((prev) => prev.filter((t) => !t.done));
  };

  // Filter tasks client-side for snappy UX
  const filtered = tasks.filter((t) => {
    if (filter === "done") return t.done;
    if (filter === "pending") return !t.done;
    if (["work", "personal", "shopping", "other"].includes(filter))
      return t.category === filter;
    return true;
  });

  const pendingTasks = filtered.filter((t) => !t.done);
  const doneTasks = filtered.filter((t) => t.done);
  const totalDone = tasks.filter((t) => t.done).length;

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Test</h1>
          <p className={styles.sub}>Next.js + Node.js + MongoDB</p>
        </div>

        {/* Stats */}
        <div className={styles.stats}>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>ทั้งหมด</span>
            <span className={styles.statValue}>{tasks.length}</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>เสร็จแล้ว</span>
            <span className={styles.statValue}>{totalDone}</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statLabel}>ค้างอยู่</span>
            <span className={styles.statValue}>{tasks.length - totalDone}</span>
          </div>
        </div>

        {/* Add task */}
        <TaskForm onAdd={handleAdd} />

        {/* Filters */}
        <FilterBar current={filter} onChange={setFilter} />

        {/* Error */}
        {error && <p className={styles.error}>{error}</p>}

        {/* Task list */}
        {loading ? (
          <p className={styles.loading}>กำลังโหลด...</p>
        ) : filtered.length === 0 ? (
          <p className={styles.empty}>ไม่มีงานในหมวดนี้</p>
        ) : (
          <div className={styles.list}>
            {pendingTasks.map((t) => (
              <TaskItem
                key={t._id}
                task={t}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            ))}

            {doneTasks.length > 0 && (
              <>
                <div className={styles.sectionLabel}>เสร็จแล้ว</div>
                {doneTasks.map((t) => (
                  <TaskItem
                    key={t._id}
                    task={t}
                    onToggle={handleToggle}
                    onDelete={handleDelete}
                  />
                ))}
              </>
            )}
          </div>
        )}

        {/* Clear done button */}
        {totalDone > 0 && (
          <button className={styles.clearBtn} onClick={handleClearDone}>
            ลบงานที่เสร็จแล้วทั้งหมด ({totalDone})
          </button>
        )}
      </div>
    </main>
  );
}
