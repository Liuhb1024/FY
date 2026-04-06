"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ?? "http://127.0.0.1:8000";

type FormState = {
  name: string;
  phone: string;
  email: string;
  organization: string;
  lead_type: string;
  event_date: string;
  event_location: string;
  budget_range: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  organization: "",
  lead_type: "cooperation",
  event_date: "",
  event_location: "",
  budget_range: "",
  message: "",
};

type ContactFormCopy = {
  sourcePage: string;
  errorText: string;
  submitIdle: string;
  submitLoading: string;
  fields: {
    name: { label: string; placeholder: string };
    phone: { label: string; placeholder: string };
    email: { label: string; placeholder: string };
    organization: { label: string; placeholder: string };
    leadType: { label: string };
    eventDate: { label: string; placeholder: string };
    eventLocation: { label: string; placeholder: string };
    budgetRange: { label: string; placeholder: string };
    message: { label: string; placeholder: string };
  };
  leadTypeOptions: Array<{ value: string; label: string }>;
  successPath: string;
};

const zhCopy: ContactFormCopy = {
  sourcePage: "/contact",
  errorText: "提交失败，请稍后再试，或先通过微信/电话联系我们。",
  submitIdle: "提交合作需求",
  submitLoading: "提交中...",
  fields: {
    name: { label: "联系人姓名", placeholder: "请输入联系人姓名" },
    phone: { label: "手机 / 微信", placeholder: "便于我们尽快联系" },
    email: { label: "邮箱", placeholder: "用于接收资料和回执" },
    organization: { label: "单位名称", placeholder: "公司 / 学校 / 机构 / 媒体" },
    leadType: { label: "合作类型" },
    eventDate: { label: "活动时间", placeholder: "如：2026年国庆期间 / 2026-10-01" },
    eventLocation: { label: "活动地点", placeholder: "如：广州 / 深圳 / 海外" },
    budgetRange: { label: "预算范围", placeholder: "可选填写，如：1万以内 / 3-5万 / 预算待沟通" },
    message: { label: "需求描述", placeholder: "请简单描述活动背景、合作方向、时间地点或你最关心的问题。" },
  },
  leadTypeOptions: [
    { value: "cooperation", label: "演出合作 / 商务合作" },
    { value: "contact", label: "媒体采访 / 资料联系" },
    { value: "booking", label: "活动邀约 / 档期咨询" },
    { value: "custom", label: "其他合作" },
  ],
  successPath: "/contact/success",
};

const enCopy: ContactFormCopy = {
  sourcePage: "/en/contact",
  errorText: "Submission failed. Please try again later, or contact us by phone or WeChat first.",
  submitIdle: "Send Inquiry",
  submitLoading: "Submitting...",
  fields: {
    name: { label: "Contact Name", placeholder: "Your name" },
    phone: { label: "Phone / WeChat", placeholder: "Best way for us to reach you" },
    email: { label: "Email", placeholder: "For decks and follow-up replies" },
    organization: { label: "Organization", placeholder: "Company / school / institution / media" },
    leadType: { label: "Cooperation Type" },
    eventDate: { label: "Event Date", placeholder: "For example: Oct 1, 2026 / National Day week" },
    eventLocation: { label: "Event Location", placeholder: "For example: Guangzhou / Shenzhen / overseas" },
    budgetRange: { label: "Budget Range", placeholder: "Optional, such as below 10k / 30k-50k / to be discussed" },
    message: { label: "Project Brief", placeholder: "Tell us the event background, collaboration direction, time, location, or key questions." },
  },
  leadTypeOptions: [
    { value: "cooperation", label: "Performance / Commercial Cooperation" },
    { value: "contact", label: "Media Inquiry / Information Request" },
    { value: "booking", label: "Event Invitation / Schedule Inquiry" },
    { value: "custom", label: "Other" },
  ],
  successPath: "/en/contact/success",
};

export function ContactForm({ locale = "zh" }: { locale?: "zh" | "en" }) {
  return <ConfiguredContactForm locale={locale} />;
}

type ContactFormConfig = {
  showBudgetField?: boolean;
  showEventDateField?: boolean;
  showEventLocationField?: boolean;
  successPath?: string;
};

export function ConfiguredContactForm({
  locale = "zh",
  config,
}: {
  locale?: "zh" | "en";
  config?: ContactFormConfig;
}) {
  const copy = locale === "en" ? enCopy : zhCopy;
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [errorText, setErrorText] = useState("");
  const showBudgetField = config?.showBudgetField ?? true;
  const showEventDateField = config?.showEventDateField ?? true;
  const showEventLocationField = config?.showEventLocationField ?? true;
  const successPath = config?.successPath ?? copy.successPath;

  function updateField<Key extends keyof FormState>(key: Key, value: FormState[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setErrorText("");

    try {
      const response = await fetch(`${apiBaseUrl}/api/portal/leads`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          lead_type: form.lead_type,
          source_page: copy.sourcePage,
          name: form.name,
          phone: form.phone || null,
          email: form.email || null,
          organization: form.organization || null,
          event_date: form.event_date || null,
          event_location: form.event_location || null,
          budget_range: form.budget_range || null,
          message: form.message || null,
        }),
      });

      if (!response.ok) {
        throw new Error("submit_failed");
      }

      setForm(initialState);
      router.push(successPath);
    } catch {
      setErrorText(copy.errorText);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="field">
          <span>{copy.fields.name.label}</span>
          <input
            onChange={(event) => updateField("name", event.target.value)}
            placeholder={copy.fields.name.placeholder}
            required
            value={form.name}
          />
        </label>
        <label className="field">
          <span>{copy.fields.phone.label}</span>
          <input
            onChange={(event) => updateField("phone", event.target.value)}
            placeholder={copy.fields.phone.placeholder}
            value={form.phone}
          />
        </label>
        <label className="field">
          <span>{copy.fields.email.label}</span>
          <input
            onChange={(event) => updateField("email", event.target.value)}
            placeholder={copy.fields.email.placeholder}
            type="email"
            value={form.email}
          />
        </label>
        <label className="field">
          <span>{copy.fields.organization.label}</span>
          <input
            onChange={(event) => updateField("organization", event.target.value)}
            placeholder={copy.fields.organization.placeholder}
            value={form.organization}
          />
        </label>
        <label className="field field--full">
          <span>{copy.fields.leadType.label}</span>
          <select
            onChange={(event) => updateField("lead_type", event.target.value)}
            value={form.lead_type}
          >
            {copy.leadTypeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        {showEventDateField ? (
          <label className="field">
            <span>{copy.fields.eventDate.label}</span>
            <input
              onChange={(event) => updateField("event_date", event.target.value)}
              placeholder={copy.fields.eventDate.placeholder}
              value={form.event_date}
            />
          </label>
        ) : null}
        {showEventLocationField ? (
          <label className="field">
            <span>{copy.fields.eventLocation.label}</span>
            <input
              onChange={(event) => updateField("event_location", event.target.value)}
              placeholder={copy.fields.eventLocation.placeholder}
              value={form.event_location}
            />
          </label>
        ) : null}
        {showBudgetField ? (
          <label className="field field--full">
            <span>{copy.fields.budgetRange.label}</span>
            <input
              onChange={(event) => updateField("budget_range", event.target.value)}
              placeholder={copy.fields.budgetRange.placeholder}
              value={form.budget_range}
            />
          </label>
        ) : null}
        <label className="field field--full">
          <span>{copy.fields.message.label}</span>
          <textarea
            onChange={(event) => updateField("message", event.target.value)}
            placeholder={copy.fields.message.placeholder}
            rows={7}
            value={form.message}
          />
        </label>
      </div>
      {errorText ? <p className="form-error">{errorText}</p> : null}
      <button className="primary-link form-submit" disabled={submitting} type="submit">
        {submitting ? copy.submitLoading : copy.submitIdle}
      </button>
    </form>
  );
}
