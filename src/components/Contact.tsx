import { useState, useEffect, useRef, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Paperclip,
  Phone,
  Trash2,
  X,
} from 'lucide-react';
import { GOOGLE_MAPS_URL, type SiteCopy } from '../data/content';

interface ContactProps {
  copy: SiteCopy;
  preselectedService: string;
}

interface AttachmentState {
  file: File;
  previewUrl: string | null;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  file?: string;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function Contact({ copy, preselectedService }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [attachment, setAttachment] = useState<AttachmentState | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  useEffect(() => {
    return () => {
      if (attachment?.previewUrl) {
        URL.revokeObjectURL(attachment.previewUrl);
      }
    };
  }, [attachment]);

  useEffect(() => {
    if (!toastVisible) return;
    const timer = window.setTimeout(() => {
      setToastVisible(false);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [toastVisible]);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, file: copy.contact.errors.fileTooLarge }));
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      return;
    }

    if (attachment?.previewUrl) {
      URL.revokeObjectURL(attachment.previewUrl);
    }

    const isImage = file.type.startsWith('image/');
    const previewUrl = isImage ? URL.createObjectURL(file) : null;

    setAttachment({ file, previewUrl });
    setErrors((prev) => ({ ...prev, file: undefined }));
  };

  const handleRemoveFile = () => {
    if (attachment?.previewUrl) {
      URL.revokeObjectURL(attachment.previewUrl);
    }
    setAttachment(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      nextErrors.name = copy.contact.errors.nameRequired;
    }
    if (!trimmedEmail) {
      nextErrors.email = copy.contact.errors.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = copy.contact.errors.emailInvalid;
    }
    if (!trimmedMessage) {
      nextErrors.message = copy.contact.errors.messageRequired;
    } else if (trimmedMessage.length < 12) {
      nextErrors.message = copy.contact.errors.messageMin;
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setToastVisible(true);
      setName('');
      setEmail('');
      setService('');
      setMessage('');
      handleRemoveFile();
    }, 350);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#F4EFE4] border-b border-[#E5DEC9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#8C6E34] tracking-wide">
            {copy.contact.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#1B1917] leading-[1.14] tracking-tight text-balance">
            {copy.contact.title}
          </h2>
          <p className="mt-4 text-base text-[#575148] leading-relaxed">
            {copy.contact.subtitle}
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Start Column: Send Message Form */}
          <div className="lg:col-span-7 bg-[#FAF8F4] border border-[#E5DEC9] rounded-sm p-6 sm:p-10">
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#1B1917]">
              {copy.contact.formTitle}
            </h3>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#2C2824] mb-1.5"
                  >
                    {copy.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={copy.contact.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full px-3.5 py-2.5 text-sm text-[#1B1917] bg-white border rounded-sm placeholder:text-[#8E867B] focus:outline-none focus:ring-2 focus:ring-[#8C6E34] transition-colors ${
                      errors.name ? 'border-[#9F2D2D]' : 'border-[#DCD3BE]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9F2D2D]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#2C2824] mb-1.5"
                  >
                    {copy.contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder={copy.contact.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full px-3.5 py-2.5 text-sm text-[#1B1917] bg-white border rounded-sm placeholder:text-[#8E867B] focus:outline-none focus:ring-2 focus:ring-[#8C6E34] transition-colors ${
                      errors.email ? 'border-[#9F2D2D]' : 'border-[#DCD3BE]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9F2D2D]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Service Select */}
              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-sm font-medium text-[#2C2824] mb-1.5"
                >
                  {copy.contact.serviceLabel}
                </label>
                <select
                  id="contact-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm text-[#1B1917] bg-white border border-[#DCD3BE] rounded-sm focus:outline-none focus:ring-2 focus:ring-[#8C6E34] transition-colors"
                >
                  <option value="">{copy.contact.servicePlaceholder}</option>
                  {copy.services.items.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#2C2824] mb-1.5"
                >
                  {copy.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder={copy.contact.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full px-3.5 py-2.5 text-sm text-[#1B1917] bg-white border rounded-sm placeholder:text-[#8E867B] focus:outline-none focus:ring-2 focus:ring-[#8C6E34] transition-colors resize-y ${
                    errors.message ? 'border-[#9F2D2D]' : 'border-[#DCD3BE]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9F2D2D]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* File Attachment with Preview */}
              <div>
                <label
                  htmlFor="contact-attachment"
                  className="block text-sm font-medium text-[#2C2824] mb-1.5"
                >
                  {copy.contact.attachmentLabel}
                </label>

                {!attachment ? (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3.5 bg-[#F4EFE4]/60 border border-dashed border-[#CBBFA4] rounded-sm">
                    <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#575148]">
                      <Paperclip className="w-4 h-4 text-[#8C6E34] shrink-0" aria-hidden="true" />
                      <span>{copy.contact.attachmentHint}</span>
                    </div>

                    <label
                      htmlFor="contact-attachment"
                      className="inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-[#1B1917] bg-white hover:bg-[#EFE9DC] border border-[#DCD3BE] rounded-sm cursor-pointer transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
                    >
                      {copy.contact.attachmentBrowse}
                    </label>
                    <input
                      ref={fileInputRef}
                      id="contact-attachment"
                      type="file"
                      accept="image/*,.pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-4 p-3 bg-[#F4EFE4] border border-[#DCD3BE] rounded-sm">
                    <div className="flex items-center gap-3 min-w-0">
                      {attachment.previewUrl ? (
                        <img
                          src={attachment.previewUrl}
                          alt={attachment.file.name}
                          className="w-12 h-12 object-cover rounded-sm border border-[#DCD3BE] shrink-0"
                        />
                      ) : (
                        <div className="w-12 h-12 flex items-center justify-center bg-white border border-[#DCD3BE] rounded-sm shrink-0">
                          <FileText className="w-5 h-5 text-[#8C6E34]" aria-hidden="true" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#1B1917] truncate">
                          {attachment.file.name}
                        </p>
                        <p className="text-xs text-[#6B6358] tabular-nums">
                          {formatFileSize(attachment.file.size)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleRemoveFile}
                      aria-label={copy.contact.removeFile}
                      className="inline-flex items-center justify-center w-9 h-9 text-[#575148] hover:text-[#9F2D2D] hover:bg-white rounded-sm transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6E34]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {errors.file && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9F2D2D]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.file}</span>
                  </p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium text-[#FAF8F4] bg-[#1B1917] hover:bg-[#332E28] disabled:opacity-60 rounded-sm transition-colors duration-150 whitespace-nowrap min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6E34] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F4]"
                >
                  {isSubmitting ? copy.contact.submittingButton : copy.contact.submitButton}
                </button>
              </div>
            </form>
          </div>

          {/* End Column: Studio Details & Business Hours */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#1B1917] text-[#FAF8F4] rounded-sm p-6 sm:p-10">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#FAF8F4]">
                {copy.contact.detailsTitle}
              </h3>

              <dl className="mt-8 space-y-6 divide-y divide-white/10">
                <div className="pt-1 flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#C8AD72] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#BFB6A5]">{copy.contact.locationLabel}</dt>
                    <dd className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <span className="text-base font-medium text-[#FAF8F4]">
                        {copy.contact.locationValue}
                      </span>
                      <a
                        href={GOOGLE_MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C8AD72] hover:text-[#FAF8F4] underline underline-offset-4 decoration-[#C8AD72]/50 hover:decoration-[#FAF8F4] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8AD72] rounded-sm"
                      >
                        <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{copy.contact.openInMaps}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="pt-6 flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#C8AD72] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#BFB6A5]">{copy.contact.phoneLabel}</dt>
                    <dd className="mt-1">
                      <a
                        href="tel:0566002480"
                        dir="ltr"
                        className="text-base font-medium text-[#FAF8F4] hover:text-[#C8AD72] transition-colors tabular-nums"
                      >
                        {copy.contact.phoneValue}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="pt-6 flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#C8AD72] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#BFB6A5]">{copy.contact.emailContactLabel}</dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${copy.contact.emailContactValue}`}
                        dir="ltr"
                        className="text-base font-medium text-[#FAF8F4] hover:text-[#C8AD72] transition-colors"
                      >
                        {copy.contact.emailContactValue}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Clean Business Hours Table */}
            <div className="mt-10 pt-8 border-t border-white/15">
              <h4 className="text-sm font-medium text-[#C8AD72] mb-4">
                {copy.contact.hoursTitle}
              </h4>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-white/10">
                  {copy.contact.hoursRows.map((row) => (
                    <tr key={row.day}>
                      <td className="py-2.5 text-[#E7DFCE] font-medium">{row.day}</td>
                      <td
                        className={`py-2.5 text-end tabular-nums ${
                          row.closed ? 'text-[#C8AD72]' : 'text-[#FAF8F4]'
                        }`}
                      >
                        {row.hours}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Toast */}
      {toastVisible && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 end-5 z-50 max-w-sm w-[calc(100vw-2.5rem)] bg-[#1B1917] text-[#FAF8F4] border border-[#C8AD72] rounded-sm p-4 shadow-xl"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#C8AD72] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#FAF8F4]">
                {copy.contact.toastSuccessTitle}
              </p>
              <p className="mt-1 text-xs text-[#D7CFC0] leading-relaxed">
                {copy.contact.toastSuccessBody}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setToastVisible(false)}
              aria-label={copy.gallery.lightbox.close}
              className="text-[#BFB6A5] hover:text-white p-1 rounded-sm transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
