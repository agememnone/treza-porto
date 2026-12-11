import { useState } from 'react';
import { collaborationForm, contact } from '../data/content';
import { useReveal } from '../hooks/useReveal';

type FormState = {
  name: string;
  phone: string;
  email: string;
  request: string;
};

const initialState: FormState = { name: '', phone: '', email: '', request: '' };

export default function CollaborationForm() {
  const ref = useReveal<HTMLDivElement>();
  const [form, setForm] = useState<FormState>(initialState);
  const [sent, setSent] = useState(false);

  const update = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = `New project inquiry from ${form.name || 'website visitor'}`;
    const body = [
      `Name: ${form.name}`,
      `Phone (WhatsApp): ${form.phone}`,
      `Email: ${form.email}`,
      '',
      'Project request:',
      form.request,
    ].join('\n');

    const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    setSent(true);
  };

  return (
    <div ref={ref} className="reveal mx-auto mt-20 max-w-[640px] rounded-card bg-off-white p-8 md:mt-28 md:p-12">
      <div className="mb-8 flex flex-col items-center gap-2 text-center">
        <p className="eyebrow">{collaborationForm.eyebrow}</p>
        <h3 className="text-[26px] font-semibold tracking-tight2 md:text-[30px]">{collaborationForm.heading}</h3>
        <p className="max-w-sm text-[15px] text-text-secondary">{collaborationForm.subhead}</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left">
        <Field
          id="cf-name"
          label={collaborationForm.fields.name.label}
          placeholder={collaborationForm.fields.name.placeholder}
          value={form.name}
          onChange={update('name')}
          required
        />
        <Field
          id="cf-phone"
          label={collaborationForm.fields.phone.label}
          placeholder={collaborationForm.fields.phone.placeholder}
          value={form.phone}
          onChange={update('phone')}
          type="tel"
          required
        />
        <Field
          id="cf-email"
          label={collaborationForm.fields.email.label}
          placeholder={collaborationForm.fields.email.placeholder}
          value={form.email}
          onChange={update('email')}
          type="email"
          required
        />
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cf-request" className="text-[13px] font-medium text-near-black">
            {collaborationForm.fields.request.label}
          </label>
          <textarea
            id="cf-request"
            required
            rows={4}
            placeholder={collaborationForm.fields.request.placeholder}
            value={form.request}
            onChange={update('request')}
            className="resize-none rounded-[14px] border border-black/10 bg-white px-4 py-3 text-[15px] text-near-black outline-none transition-colors placeholder:text-text-secondary/70 focus:border-accent"
          />
        </div>

        <button type="submit" className="pill-button mt-2 justify-center text-[16px]">
          {collaborationForm.submitLabel}
        </button>
        <p className="text-center text-[12px] text-text-secondary">
          {sent ? 'Your email app should now be open with the details filled in.' : collaborationForm.note}
        </p>
      </form>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  required,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-medium text-near-black">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="rounded-[14px] border border-black/10 bg-white px-4 py-3 text-[15px] text-near-black outline-none transition-colors placeholder:text-text-secondary/70 focus:border-accent"
      />
    </div>
  );
}
