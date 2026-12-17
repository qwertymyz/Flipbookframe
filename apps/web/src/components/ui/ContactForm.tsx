'use client';

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Mail } from "lucide-react";
import { sendContactMessage } from "@/lib/api";

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMsg, setStatusMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("submitting");
    try {
      const res = await sendContactMessage(formData);
      if (res.success) {
        setStatus("success");
        setStatusMsg(res.message || "Message sent directly to irfanazhat@gmail.com!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setStatusMsg(res.message || "Failed to send message. Please try again.");
      }
    } catch (e) {
      setStatus("error");
      setStatusMsg("An error occurred while submitting.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-neutral-200/50 bg-white/70 backdrop-blur-md p-8 shadow-xl shadow-amber-500/5 dark:border-neutral-800/50 dark:bg-neutral-900/60 transition-all hover:shadow-2xl hover:shadow-amber-500/10"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
        <h3 className="font-display text-2xl font-bold text-neutral-900 dark:text-white">
          Let&apos;s Build &amp; Draw Together
        </h3>
        <a
          href="mailto:irfanazhat@gmail.com"
          className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-500 hover:bg-amber-500/20 transition-colors"
        >
          <Mail size={14} />
          irfanazhat@gmail.com
        </a>
      </div>

      <p className="text-sm text-neutral-600 dark:text-neutral-400">
        Got a project, animation commission, or full-stack opportunity? Drop me a message below — it will be sent directly to <strong>irfanazhat@gmail.com</strong>.
      </p>

      {status === "success" && (
        <div className="mt-6 flex items-center gap-3 rounded-xl bg-emerald-500/10 p-4 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
          <CheckCircle2 size={20} />
          <span className="text-sm font-medium">{statusMsg}</span>
        </div>
      )}

      {status === "error" && (
        <div className="mt-6 flex items-center gap-3 rounded-xl bg-red-500/10 p-4 text-red-600 dark:text-red-400 border border-red-500/20">
          <AlertCircle size={20} />
          <span className="text-sm font-medium">{statusMsg}</span>
        </div>
      )}

      <div className="mt-6 space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1.5">
            Your Name
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Jane Doe"
            className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-900 outline-none transition-colors hover:border-amber-400/60 focus:border-amber-500 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white dark:focus:border-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1.5">
            Your Email
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="jane@example.com"
            className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-900 outline-none transition-colors hover:border-amber-400/60 focus:border-amber-500 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white dark:focus:border-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1.5">
            Message
          </label>
          <textarea
            rows={4}
            required
            minLength={10}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Tell me about your project or animation idea..."
            className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-900 outline-none transition-colors hover:border-amber-400/60 focus:border-amber-500 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white dark:focus:border-amber-500"
          />
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-bold text-neutral-950 transition-colors hover:bg-amber-400 disabled:opacity-50 shadow-md"
        >
          {status === "submitting" ? (
            "Sending to irfanazhat@gmail.com..."
          ) : (
            <>
              Send Message to irfanazhat@gmail.com
              <Send size={16} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
