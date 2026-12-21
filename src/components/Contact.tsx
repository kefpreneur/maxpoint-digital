import { useState, useEffect, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { useReveal } from '@/hooks/useReveal';
import { supabase } from '@/lib/supabase';

type Status = 'idle' | 'submitting' | 'success' | 'error';

interface FormValues {
  fullName: string;
  email: string;
  companyName: string;
  service: string;
  message: string;
}

type Errors = Partial<Record<keyof FormValues, string>>;

const EMPTY: FormValues = {
  fullName: '',
  email: '',
  companyName: '',
  service: '',
  message: '',
};

function validate(values: FormValues): Errors {
  const errors: Errors = {};
  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (e.g. name@company.com).';
  }
  if (!values.service) {
    errors.service = 'Please select the service you are interested in.';
  }
  if (!values.message.trim()) {
    errors.message = 'Please tell us a little about your project or goals.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Your message is a bit short — please add a few more details.';
  }
  return errors;
}

const inputCls = (hasError: boolean) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-300 outline-none transition-colors focus:ring-2 ${
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
      : 'border-navy-200 focus:border-brand-500 focus:ring-brand-100'
  }`;

interface ContactProps {
  presetService?: string | null;
}

export function Contact({ presetService }: ContactProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

  useEffect(() => {
    if (!presetService) return;
    setValues((v) => ({ ...v, service: presetService }));
    setErrors((e) => ({ ...e, service: undefined }));
    setStatus('idle');
  }, [presetService]);

  const set = (field: keyof FormValues) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) {
      setErrors((e) => ({ ...e, [field]: undefined }));
    }
  };

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus('submitting');
    const { error } = await supabase.from('consultation_requests').insert({
      full_name: values.fullName.trim(),
      email: values.email.trim(),
      company_name: values.companyName.trim() || null,
      service: values.service,
      message: values.message.trim(),
    });

    if (error) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setValues(EMPTY);
  }

  return (
    <section id="contact" className="bg-navy-900 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div
            ref={ref}
            className={`reveal ${visible ? 'reveal-visible' : ''} lg:col-span-5`}
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
              Get in Touch
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Book your free consultation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-100">
              Tell us where your business is today and where you want it to go. We
              will review your submission and reach out to schedule a no-pressure
              conversation about how we can help.
            </p>

            <ul className="mt-10 space-y-5">
              {[
                'We reply to every genuine inquiry',
                'No obligation — the first conversation is free',
                'Honest recommendations, even if that means a smaller package',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-navy-100">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500/20">
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand-400" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <p className="mt-10 rounded-xl border border-navy-700 bg-navy-800/60 p-4 text-xs leading-relaxed text-navy-200">
              Your request is saved securely in our system and reviewed by our team.
              Email delivery and CRM notifications are not yet configured — if you
              need an urgent response, please note it in your message.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white p-6 shadow-2xl shadow-navy-950/40 sm:p-10">
              {status === 'success' ? (
                <div className="flex flex-col items-center py-14 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                    <CheckCircle2 className="h-9 w-9 text-green-600" />
                  </span>
                  <h3 className="mt-6 font-heading text-2xl font-bold text-navy-900">
                    Request received
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-navy-500">
                    Thank you — your consultation request has been saved successfully.
                    Our team will review it and get back to you using the email address
                    you provided.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-8 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-navy-700">
                        Full name <span className="text-brand-600">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="Jane Smith"
                        value={values.fullName}
                        onChange={(e) => set('fullName')(e.target.value)}
                        aria-invalid={!!errors.fullName}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                        className={inputCls(!!errors.fullName)}
                      />
                      {errors.fullName && (
                        <p id="fullName-error" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5" /> {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy-700">
                        Email address <span className="text-brand-600">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="jane@company.com"
                        value={values.email}
                        onChange={(e) => set('email')(e.target.value)}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={inputCls(!!errors.email)}
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5" /> {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="companyName" className="mb-1.5 block text-sm font-medium text-navy-700">
                        Company name <span className="text-navy-300">(optional)</span>
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        autoComplete="organization"
                        placeholder="Acme Inc."
                        value={values.companyName}
                        onChange={(e) => set('companyName')(e.target.value)}
                        className={inputCls(false)}
                      />
                    </div>

                    <div>
                      <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-navy-700">
                        Service required <span className="text-brand-600">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={values.service}
                        onChange={(e) => set('service')(e.target.value)}
                        aria-invalid={!!errors.service}
                        aria-describedby={errors.service ? 'service-error' : undefined}
                        className={`${inputCls(!!errors.service)} ${values.service ? '' : 'text-navy-300'}`}
                      >
                        <option value="" disabled>
                          Select a service…
                        </option>
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.id} className="text-navy-900">
                            {s.title}
                          </option>
                        ))}
                        <option value="not-sure" className="text-navy-900">
                          Not sure yet / multiple services
                        </option>
                      </select>
                      {errors.service && (
                        <p id="service-error" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5" /> {errors.service}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy-700">
                        Message <span className="text-brand-600">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        placeholder="Tell us about your business, your goals, and anything else that would help us prepare for the conversation…"
                        value={values.message}
                        onChange={(e) => set('message')(e.target.value)}
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        className={`${inputCls(!!errors.message)} resize-y`}
                      />
                      {errors.message && (
                        <p id="message-error" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5" /> {errors.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {status === 'error' && (
                    <div
                      role="alert"
                      className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4"
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                      <p className="text-sm text-red-700">
                        Something went wrong while saving your request. Please try
                        again — if the problem continues, check your connection or
                        try once more in a moment.
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-500/30 transition-all hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        Request Consultation
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
