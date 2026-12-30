"use client";

import { useActionState } from "react";
import { updateProject } from "../../actions";
import { SubmitButton } from "../../../_components/SubmitButton";
import Link from "next/link";
import type { Project, Skill } from "@prisma/client";

const initialState = { error: "" };

type SkillsByCategory = Record<string, Skill[]>;

const inputClass =
  "w-full px-4 py-2.5 bg-th-soft border border-th-border text-th-ink placeholder:text-th-muted focus:outline-none focus:border-th-ink transition-colors text-sm";
const labelClass = "block text-xs font-bold uppercase tracking-wider text-th-muted mb-1.5";

export function EditProjectForm({
  project,
  selectedSkillIds,
  skillsByCategory,
}: {
  project: Project;
  selectedSkillIds: string[];
  skillsByCategory: SkillsByCategory;
}) {
  const updateWithId = updateProject.bind(null, project.id);
  const [state, formAction] = useActionState(updateWithId, initialState);

  return (
    <form action={formAction} className="bg-th-card border border-th-border p-6 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>
            Judul Proyek <span className="text-[#d30005]">*</span>
          </label>
          <input
            name="title"
            required
            defaultValue={project.title}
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
            defaultValue={project.category}
            className={inputClass}
          />
          <datalist id="category-suggestions">
            <option value="Backend" />
            <option value="Frontend" />
            <option value="Full-Stack" />
            <option value="Machine Learning" />
            <option value="Data Science" />
            <option value="Mobile" />
            <option value="DevOps" />
          </datalist>
        </div>

        <div>
          <label className={labelClass}>URL Live Website</label>
          <input
            name="project_url"
            type="url"
            defaultValue={project.project_url ?? ""}
            className={inputClass}
            placeholder="https://... (opsional)"
          />
        </div>

        <div>
          <label className={labelClass}>URL GitHub</label>
          <input
            name="github_url"
            type="url"
            defaultValue={project.github_url ?? ""}
            className={inputClass}
            placeholder="https://github.com/... (opsional)"
          />
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass}>Deskripsi Proyek</label>
          <textarea
            name="description"
            rows={5}
            defaultValue={project.description}
            className={`${inputClass} resize-none`}
            placeholder="Mendukung format Markdown."
          />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              name="featured"
              defaultChecked={project.featured}
              className="w-4 h-4 accent-[var(--btn-primary-bg)]"
            />
            <span className="text-sm text-th-ink">
              Tampilkan sebagai proyek unggulan di halaman utama
            </span>
          </label>
        </div>

        {Object.keys(skillsByCategory).length > 0 && (
          <div className="sm:col-span-2">
            <label className={labelClass}>Skill yang Digunakan</label>
            <div className="space-y-3 mt-2">
              {Object.entries(skillsByCategory).map(([category, skills]) => (
                <div key={category}>
                  <p className="text-[11px] font-bold text-th-muted uppercase tracking-widest mb-2">
                    {category}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <label
                        key={skill.id}
                        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-th-soft border border-th-border cursor-pointer hover:border-th-ink transition-colors has-[:checked]:bg-th-btn has-[:checked]:text-th-btn-ink has-[:checked]:border-th-btn"
                      >
                        <input
                          type="checkbox"
                          name="skill_ids"
                          value={skill.id}
                          defaultChecked={selectedSkillIds.includes(skill.id)}
                          className="sr-only"
                        />
                        <span className="text-xs font-medium">{skill.name}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {state?.error && <p className="text-[#d30005] text-sm font-medium">{state.error}</p>}

      <div className="flex items-center gap-3 pt-2">
        <SubmitButton label="Perbarui Proyek" />
        <Link
          href="/admin/projects"
          className="px-5 py-2.5 rounded-full border border-th-border bg-th-soft text-th-ink hover:border-th-ink text-sm font-medium transition-colors"
        >
          Batal
        </Link>
      </div>
    </form>
  );
}
