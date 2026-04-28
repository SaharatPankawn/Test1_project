"use client";

import { FilterType } from "@/types";
import styles from "./FilterBar.module.css";

const FILTERS: { value: FilterType; label: string }[] = [
  { value: "all", label: "ทั้งหมด" },
  { value: "pending", label: "ยังค้างอยู่" },
  { value: "done", label: "เสร็จแล้ว" },
  { value: "work", label: "งาน" },
  { value: "personal", label: "ส่วนตัว" },
  { value: "shopping", label: "ช้อปปิ้ง" },
  { value: "other", label: "อื่นๆ" },
];

interface Props {
  current: FilterType;
  onChange: (f: FilterType) => void;
}

export default function FilterBar({ current, onChange }: Props) {
  return (
    <div className={styles.bar}>
      {FILTERS.map((f) => (
        <button
          key={f.value}
          className={`${styles.btn} ${current === f.value ? styles.active : ""}`}
          onClick={() => onChange(f.value)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
