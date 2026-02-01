"use client";

import { useEffect, useState } from "react";

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [status, setStatus] = useState("loading");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch("/api/messages", {
          cache: "no-store",
        });
        if (!response.ok) throw new Error("Failed");
        const data = await response.json();
        setMessages(data.items || []);
        setStatus("ready");
      } catch (error) {
        setStatus("error");
      }
    };

    load();
  }, []);

  const handleDelete = async (id) => {
    if (!id) return;

    setDeletingId(id);
    try {
      const response = await fetch(`/api/messages?id=${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Delete failed");

      setMessages((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      alert("حصل خطأ، جرّب تاني.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-rose-50 px-6 py-12">
      <div className="mx-auto max-w-4xl rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="text-2xl font-bold text-rose-800">
          رسائل عيد الميلاد (لوحة الإدارة)
        </h1>
        <p className="mt-2 text-sm text-rose-600">
          هذه الصفحة غير مرتبطة بالموقع العام.
        </p>

        {status === "loading" && (
          <p className="mt-6 text-sm text-rose-600">جاري تحميل الرسائل…</p>
        )}
        {status === "error" && (
          <p className="mt-6 text-sm text-rose-600">
            تعذّر تحميل الرسائل.
          </p>
        )}

        <div className="mt-6 grid gap-4">
          {messages.map((item) => (
            <div
              key={item._id}
              className="rounded-2xl border border-rose-100 bg-rose-50/70 p-4 text-rose-700"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold">{item.name}</p>
                  <p className="mt-2 text-sm">{item.message}</p>
                  <p className="mt-2 text-xs text-rose-400">
                    {new Date(item.createdAt).toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(item._id)}
                  disabled={deletingId === item._id}
                  className="mt-2 inline-flex items-center justify-center rounded-full border border-rose-200 bg-white px-4 py-1 text-xs font-semibold text-rose-500 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-60 sm:mt-0"
                >
                  {deletingId === item._id ? "جاري الحذف..." : "حذف"}
                </button>
              </div>
            </div>
          ))}
          {status === "ready" && messages.length === 0 && (
            <p className="text-sm text-rose-600">لا توجد رسائل بعد.</p>
          )}
        </div>
      </div>
    </div>
  );
}
