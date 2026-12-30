"use client";

import { useActionState } from "react";
import { updateSkill } from "../../actions";
import { SubmitButton } from "../../../_components/SubmitButton";
import Link from "next/link";
import type { Skill } from "@prisma/client";

const initialState = { error: "" };

const inputClass =
  "w-full px-4 py-2.5 bg-th-soft border border-th-border text-th-ink placeholder:text-th-muted focus:outline-none focus:border-th-ink transition-colors text-sm";
const labelClass = "block text-xs font-bold uppercase tracking-wider text-th-muted mb-1.5";

export function EditSkillForm({ skill }: { skill: Skill }) {
  const updateWithId = updateSkill.bind(null, skill.id);
  const [state, formAction] = useActionState(updateWithId, initialState);

  return (
    <form action={formAction} className="bg-th-card border border-th-border p-6 space-y-4">
      <div>
        <label className={labelClass}>
          Nama Skill <span className="text-[#d30005]">*</span>
        </label>
        <input
          name="name"
          required
          defaultValue={skill.name}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>
          Kategori <span className="text-[#d30005]">*</span>
        </label>
        <input
          name="category"
          required
          list="category-suggestions"
          defaultValue={skill.category}
          className={inputClass}
        />
        <datalist id="category-suggestions">
          <option value="Language" />
          <option value="Framework" />
          <option value="Database" />
          <option value="Tool" />
          <option value="Platform" />
          <option value="Library" />
          <option value="DevOps" />
        </datalist>
      </div>

      {state?.error && (
        <p className="text-[#d30005] text-sm font-medium">{state.error}</p>
      )}

      <div className="flex items-center gap-3 pt-2">
        <SubmitButton label="Perbarui Skill" />
        <Link
          href="/admin/skills"
          className="px-5 py-2.5 rounded-full border border-th-border bg-th-soft text-th-ink hover:border-th-ink text-sm font-medium transition-colors"
        >
          Batal
        </Link>
      </div>
    </form>
  );
}
