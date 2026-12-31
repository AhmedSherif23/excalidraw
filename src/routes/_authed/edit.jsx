import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { DEFAULT_LETTER } from "@/lib/letter-defaults";

const FIELDS = [
  ["recipient_name", "الاسم على البطاقة", false],
  ["date_label", "التاريخ", false],
  ["opening_couplet", "أبيات البطاقة", true],
  ["chapter_one_label", "عنوان الفصل الأول", false],
  ["chapter_one_body", "نص الفصل الأول", true],
  ["chapter_two_label", "عنوان الفصل الثاني", false],
  ["chapter_two_body", "نص الفصل الثاني", true],
  ["closing_label", "عنوان الخاتمة", false],
  ["closing_body", "نص الخاتمة", true],
  ["signature", "كلمة الختام", false],
  ["badge_text", "نص شارة القلب", false],
  ["photo_caption", "تعليق الصورة", false],
  ["song_title", "اسم الأغنية", false],
];

const inputClass =
  "w-full rounded-lg border border-[#6b1220]/20 bg-white/60 px-3 text-[15px] text-[#3b0a12] outline-none transition focus:border-[#c5a059]";

export const Route = createFileRoute("/_authed/edit")({
  head: () => ({ meta: [{ title: "تعديل الرسالة" }] }),
  component: EditLetter,
});

function EditLetter() {
  const { user } = Route.useRouteContext();
  const [form, setForm] = useState(null);
  const [recordId, setRecordId] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      const res = await base44.entities.LetterSettings.list({ sort: "-updated_date", limit: 1 });
      const rec = (res?.items ?? (Array.isArray(res) ? res : []))[0];
      if (rec) {
        setRecordId(rec.id);
        setForm(
          Object.fromEntries(Object.keys(DEFAULT_LETTER).map((k) => [k, rec[k] ?? DEFAULT_LETTER[k]])),
        );
      } else {
        setForm({ ...DEFAULT_LETTER });
      }
    })();
  }, []);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  async function uploadFile(e, key) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      set(key, file_url);
      toast.success(key === "song_url" ? "تم رفع الأغنية" : "تم رفع الصورة");
    } catch {
      toast.error("لم يتم الرفع، حاول مرة أخرى");
    }
  }

  async function save() {
    setSaving(true);
    try {
      if (recordId) {
        await base44.entities.LetterSettings.update(recordId, form);
      } else {
        const rec = await base44.entities.LetterSettings.create(form);
        setRecordId(rec.id);
      }
      toast.success("تم الحفظ");
    } catch {
      toast.error("لم يتم الحفظ، تأكد من الصلاحيات");
    } finally {
      setSaving(false);
    }
  }

  if (user?.role !== "admin") {
    return (
      <main className="paper-field flex min-h-[100svh] items-center justify-center px-6">
        <div className="max-w-md text-center">
          <p className="text-[20px] leading-relaxed text-[#6b1220]">
            هذه الصفحة لصاحب التطبيق فقط.
          </p>
          <Link to="/" className="mt-6 inline-block text-[15px] text-[#8c3a46] underline">
            العودة إلى الرسالة
          </Link>
        </div>
      </main>
    );
  }

  if (!form) {
    return (
      <main className="paper-field flex min-h-[100svh] items-center justify-center px-6">
        <p className="text-[16px] text-[#8c3a46]">جارٍ التحميل…</p>
      </main>
    );
  }

  return (
    <main className="paper-field min-h-[100svh] px-5 py-14">
      <div className="mx-auto w-full max-w-2xl">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h1 className="text-[26px] text-[#6b1220]">تعديل الرسالة</h1>
          <Link to="/" className="text-[14px] text-[#8c3a46] underline">
            عرض الرسالة
          </Link>
        </div>

        <div className="space-y-5">
          {FIELDS.map(([key, label, long]) => (
            <label key={key} className="block">
              <span className="mb-1.5 block text-[13px] text-[#8c3a46]">{label}</span>
              {long ? (
                <textarea
                  rows={key.includes("body") ? 9 : 3}
                  value={form[key] || ""}
                  onChange={(e) => set(key, e.target.value)}
                  className={`${inputClass} py-3 leading-[1.9]`}
                />
              ) : (
                <input
                  value={form[key] || ""}
                  onChange={(e) => set(key, e.target.value)}
                  className={`${inputClass} h-11`}
                />
              )}
            </label>
          ))}

          <div className="grid gap-5 rounded-xl border border-[#6b1220]/15 bg-white/50 p-5">
            <div>
              <p className="text-[13px] text-[#8c3a46]">الصورة المؤطرة</p>
              <label className="mt-2 inline-block cursor-pointer rounded-full border border-[#6b1220]/40 px-5 py-2 text-[14px] text-[#6b1220] transition hover:bg-white/70">
                اختر صورة
                <input type="file" accept="image/*" className="hidden" onChange={(e) => uploadFile(e, "photo_url")} />
              </label>
              {form.photo_url ? (
                <p className="mt-2 truncate text-[12px] text-[#8c3a46]">تم اختيار الصورة</p>
              ) : null}
            </div>

            <div>
              <p className="text-[13px] text-[#8c3a46]">الأغنية</p>
              <label className="mt-2 inline-block cursor-pointer rounded-full border border-[#6b1220]/40 px-5 py-2 text-[14px] text-[#6b1220] transition hover:bg-white/70">
                اختر ملف الأغنية
                <input type="file" accept="audio/*" className="hidden" onChange={(e) => uploadFile(e, "song_url")} />
              </label>
              {form.song_url ? (
                <p className="mt-2 truncate text-[12px] text-[#8c3a46]">تم اختيار الأغنية</p>
              ) : null}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="mt-8 min-h-12 w-full rounded-full border border-[#6b1220]/50 bg-[#6b1220] px-7 text-[16px] text-[#f4e8d2] transition hover:bg-[#7d1626] disabled:opacity-60"
        >
          {saving ? "جارٍ الحفظ…" : "حفظ"}
        </button>
      </div>
    </main>
  );
}