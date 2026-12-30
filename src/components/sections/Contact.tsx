"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { buildWhatsAppUrl, cn, formatTemplate, getText } from "@/lib/utils";
import type { Dictionary, Locale } from "@/types";
import { Button } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/InstagramVideoCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FacebookIcon, LinkHubIcon } from "@/components/ui/SocialIcons";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface ContactProps {
  locale: Locale;
  dict: Dictionary;
  asHeading?: "h1" | "h2";
}

interface PreparedInquiry {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

export function Contact({ locale, dict, asHeading = "h2" }: ContactProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const announceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [prepared, setPrepared] = useState<PreparedInquiry | null>(null);
  const [mapView, setMapView] = useState<"satellite" | "map">("satellite");

  // Sync aria-invalid, aria-describedby error links & polite announcements with :user-invalid
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const dirtyState = new WeakMap<Element, { interacted: boolean; blurred: boolean }>();
    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    const supportsUserInvalid =
      typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const announce = (el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement) => {
      const errorId = el.dataset.error;
      if (!errorId || !announcerRef.current) return;
      const errorEl = document.getElementById(errorId);
      if (!errorEl) return;
      const labelText = el.labels?.[0]?.textContent?.replace("*", "").trim() ?? "";
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
      announcerRef.current.textContent = "";
      announceTimerRef.current = setTimeout(() => {
        if (announcerRef.current) {
          announcerRef.current.textContent = `${labelText ? `${labelText}: ` : ""}${errorEl.textContent?.trim() ?? ""}`;
        }
      }, 400);
    };

    const syncField = (
      el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
      shouldAnnounce = false
    ) => {
      let isInvalid = false;
      if (supportsUserInvalid) {
        isInvalid = el.matches(":user-invalid");
      } else {
        const st = dirtyState.get(el);
        isInvalid = Boolean(st?.interacted && st?.blurred && !el.validity.valid);
        el.classList.toggle("user-invalid-fallback", isInvalid);
        el.classList.toggle(
          "user-valid-fallback",
          Boolean(st?.interacted && st?.blurred && el.validity.valid)
        );
      }

      if (isInvalid) {
        if (shouldAnnounce && !announced.has(el)) {
          announce(el);
          announced.add(el);
        }
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
      }
    };

    const isField = (
      target: EventTarget | null
    ): target is HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement =>
      target instanceof HTMLElement && target.matches("input, select, textarea");

    form.querySelectorAll("input, select, textarea").forEach((el) => {
      el.setAttribute("aria-invalid", "false");
    });

    const onBlur = (e: Event) => {
      if (!isField(e.target)) return;
      const st = dirtyState.get(e.target) || { interacted: false, blurred: false };
      st.blurred = true;
      dirtyState.set(e.target, st);
      syncField(e.target, true);
    };

    const onInput = (e: Event) => {
      if (!isField(e.target)) return;
      const st = dirtyState.get(e.target) || { interacted: false, blurred: false };
      st.interacted = true;
      dirtyState.set(e.target, st);
      syncField(e.target, false);
    };

    const onChange = (e: Event) => {
      if (!isField(e.target)) return;
      const st = dirtyState.get(e.target) || { interacted: false, blurred: false };
      st.interacted = true;
      st.blurred = true;
      dirtyState.set(e.target, st);
      syncField(e.target, true);
    };

    const onInvalid = (e: Event) => {
      if (!isField(e.target)) return;
      dirtyState.set(e.target, { interacted: true, blurred: true });
      announced.add(e.target);
      syncField(e.target, false);
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onChange, true);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onChange, true);
      form.removeEventListener("invalid", onInvalid, true);
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    };
  }, [prepared]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    const data = new FormData(form);
    const serviceSlug = String(data.get("service") || "");
    const matched = services.find((s) => s.slug === serviceSlug);
    const serviceName = matched ? getText(matched.title, locale) : serviceSlug;

    setPrepared({
      name: String(data.get("name") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      email: String(data.get("email") || "").trim(),
      service: serviceName,
      message: String(data.get("message") || "").trim(),
    });
  };

  const preparedWaMessage = prepared
    ? formatTemplate(dict.whatsappMessages.contactForm, {
        name: prepared.name,
        phone: prepared.phone,
        email: prepared.email,
        service: prepared.service,
        message: prepared.message,
      })
    : dict.whatsappMessages.general;

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-rv-border/70 bg-rv-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={dict.contact.eyebrow}
          title={dict.contact.title}
          subtitle={dict.contact.subtitle}
          locale={locale}
          as={asHeading}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rv-card-surface rounded-3xl p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rv-border pb-4">
                <h3 className="text-xl font-semibold text-rv-navy dark:text-white">
                  {dict.contact.formHeading}
                </h3>
                <span className="rounded-full bg-rv-cream px-3 py-1 text-[0.7rem] font-medium text-rv-navy dark:text-slate-200">
                  {dict.common.placeholderTag}
                </span>
              </div>

              <p className="mt-4 rounded-xl border border-rv-border bg-rv-bg px-4 py-3 text-xs leading-relaxed text-rv-muted">
                {dict.contact.frontendOnlyNote}
              </p>

              {/* Single polite live region for deferred field announcements */}
              <div
                ref={announcerRef}
                aria-live="polite"
                className="visually-hidden"
              />

              {prepared ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-2xl border border-[#166534]/30 bg-[#f0fdf4] p-6 dark:border-[#25D366]/35 dark:bg-[#25D366]/10"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#166534] dark:text-[#4ade80]"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-lg font-semibold text-rv-navy dark:text-white">
                        {dict.contact.demoSuccessTitle}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-rv-muted">
                        {dict.contact.demoSuccessBody}
                      </p>
                    </div>
                  </div>

                  <dl className="mt-5 grid gap-3 rounded-xl border border-rv-border bg-rv-white p-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-medium text-rv-muted">
                        {dict.contact.nameLabel}
                      </dt>
                      <dd className="mt-0.5 font-medium text-rv-navy dark:text-white">{prepared.name}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-rv-muted">
                        {dict.contact.phoneLabel}
                      </dt>
                      <dd className="mt-0.5 font-medium text-rv-navy dark:text-white" dir="ltr">
                        {prepared.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-rv-muted">
                        {dict.contact.emailLabel}
                      </dt>
                      <dd className="mt-0.5 break-all font-medium text-rv-navy dark:text-white" dir="ltr">
                        {prepared.email}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-rv-muted">
                        {dict.contact.serviceLabel}
                      </dt>
                      <dd className="mt-0.5 font-medium text-rv-navy dark:text-white">{prepared.service}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-rv-muted">
                        {dict.contact.messageLabel}
                      </dt>
                      <dd className="mt-0.5 whitespace-pre-line text-rv-navy dark:text-white">
                        {prepared.message}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <WhatsAppButton
                      label={dict.contact.sendViaWhatsapp}
                      message={preparedWaMessage}
                      variant="whatsapp"
                    />
                    <Button
                      variant="outline"
                      onClick={() => setPrepared(null)}
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>{dict.contact.resetButton}</span>
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="rv-name"
                        className="block text-sm font-semibold text-rv-navy dark:text-slate-100"
                      >
                        {dict.contact.nameLabel}{" "}
                        <span aria-hidden="true" className="text-[#b42318]">
                          *
                        </span>
                      </label>
                      <span
                        id="rv-name-hint"
                        className="mt-1 mb-2 block text-xs text-rv-muted"
                      >
                        {dict.contact.nameHint}
                      </span>
                      <input
                        id="rv-name"
                        name="name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={100}
                        autoComplete="name"
                        aria-describedby="rv-name-hint"
                        data-error="rv-name-error"
                        className="rv-field-input"
                      />
                      <div id="rv-name-error" className="rv-field-error">
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{dict.contact.nameError}</span>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="rv-phone"
                        className="block text-sm font-semibold text-rv-navy dark:text-slate-100"
                      >
                        {dict.contact.phoneLabel}{" "}
                        <span aria-hidden="true" className="text-[#b42318]">
                          *
                        </span>
                      </label>
                      <span
                        id="rv-phone-hint"
                        className="mt-1 mb-2 block text-xs text-rv-muted"
                        dir="ltr"
                      >
                        {dict.contact.phoneHint}
                      </span>
                      <input
                        id="rv-phone"
                        name="phone"
                        type="tel"
                        required
                        minLength={7}
                        maxLength={24}
                        autoComplete="tel"
                        inputMode="tel"
                        pattern="[+\d\s()\-]{7,24}"
                        aria-describedby="rv-phone-hint"
                        data-error="rv-phone-error"
                        dir="ltr"
                        className={cn(
                          "rv-field-input",
                          locale === "ar" && "text-end"
                        )}
                      />
                      <div id="rv-phone-error" className="rv-field-error">
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{dict.contact.phoneError}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="rv-email"
                        className="block text-sm font-semibold text-rv-navy dark:text-slate-100"
                      >
                        {dict.contact.emailLabel}{" "}
                        <span aria-hidden="true" className="text-[#b42318]">
                          *
                        </span>
                      </label>
                      <span
                        id="rv-email-hint"
                        className="mt-1 mb-2 block text-xs text-rv-muted"
                      >
                        {dict.contact.emailHint}
                      </span>
                      <input
                        id="rv-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        aria-describedby="rv-email-hint"
                        data-error="rv-email-error"
                        dir="ltr"
                        className={cn(
                          "rv-field-input",
                          locale === "ar" && "text-end"
                        )}
                      />
                      <div id="rv-email-error" className="rv-field-error">
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{dict.contact.emailError}</span>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="rv-service"
                        className="block text-sm font-semibold text-rv-navy dark:text-slate-100"
                      >
                        {dict.contact.serviceLabel}{" "}
                        <span aria-hidden="true" className="text-[#b42318]">
                          *
                        </span>
                      </label>
                      <span className="mt-1 mb-2 block text-xs text-rv-muted">
                        {dict.contact.requiredLabel}
                      </span>
                      <select
                        id="rv-service"
                        name="service"
                        required
                        defaultValue=""
                        data-error="rv-service-error"
                        className="rv-field-input"
                      >
                        <option value="" disabled>
                          {dict.contact.servicePlaceholder}
                        </option>
                        {services.map((service) => (
                          <option key={service.id} value={service.slug}>
                            {getText(service.title, locale)}
                          </option>
                        ))}
                      </select>
                      <div id="rv-service-error" className="rv-field-error">
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{dict.contact.serviceError}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="rv-message"
                      className="block text-sm font-semibold text-rv-navy dark:text-slate-100"
                    >
                      {dict.contact.messageLabel}{" "}
                      <span aria-hidden="true" className="text-[#b42318]">
                        *
                      </span>
                    </label>
                    <span
                      id="rv-message-hint"
                      className="mt-1 mb-2 block text-xs text-rv-muted"
                    >
                      {dict.contact.messageHint}
                    </span>
                    <textarea
                      id="rv-message"
                      name="message"
                      required
                      minLength={10}
                      maxLength={1200}
                      rows={5}
                      aria-describedby="rv-message-hint"
                      data-error="rv-message-error"
                      className="rv-field-input min-h-[8rem] resize-y"
                    />
                    <div id="rv-message-error" className="rv-field-error">
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{dict.contact.messageError}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Button type="submit" variant="navy" size="lg">
                      <span>{dict.contact.submitButton}</span>
                    </Button>
                    {buildWhatsAppUrl(dict.whatsappMessages.general) ? (
                      <a
                        href={buildWhatsAppUrl(dict.whatsappMessages.general)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 items-center gap-2 px-4 text-sm font-semibold text-[#166534] underline decoration-[#166534]/35 underline-offset-4 transition-colors hover:text-[#14532D] dark:text-[#4ade80] dark:decoration-[#4ade80]/40"
                      >
                        <WhatsAppIcon variant="brand" className="h-5 w-5" />
                        <span>{dict.common.whatsappCta}</span>
                      </a>
                    ) : (
                      <span
                        aria-disabled="true"
                        className="inline-flex min-h-12 items-center gap-2 px-4 text-sm font-medium text-rv-muted cursor-default"
                      >
                        <WhatsAppIcon variant="brand" className="h-5 w-5 opacity-70" />
                        <span>{dict.common.whatsappCta}</span>
                      </span>
                    )}
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Direct Contact Details & Map Placeholder */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-3xl bg-rv-navy p-7 text-white shadow-[0_24px_50px_-24px_rgba(12,35,57,0.5)]">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25D366]/15 ring-1 ring-[#25D366]/35">
                <WhatsAppIcon variant="brand" className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-semibold">
                {dict.contact.directWhatsappTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {dict.contact.directWhatsappBody}
              </p>
              <div className="mt-6">
                <WhatsAppButton
                  label={dict.common.whatsappCta}
                  message={dict.whatsappMessages.general}
                  variant="primary"
                  className="w-full"
                />
              </div>
            </div>

            <div className="rv-card-surface rounded-3xl p-7">
              <h3 className="text-lg font-semibold text-rv-navy dark:text-white">
                {dict.contact.infoTitle}
              </h3>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rv-cream text-rv-navy dark:text-white">
                    <Phone className="h-4 w-4 text-rv-green-text" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-xs font-medium text-rv-muted">
                      {dict.contact.phoneTitle}
                    </div>
                    <div className="mt-0.5 font-semibold text-rv-navy dark:text-white" dir="ltr">
                      {siteConfig.contact.phoneDisplay}
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rv-cream text-rv-navy dark:text-white">
                    <Mail className="h-4 w-4 text-rv-green-text" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-xs font-medium text-rv-muted">
                      {dict.contact.emailTitle}
                    </div>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="mt-0.5 block break-all font-semibold text-rv-navy hover:text-rv-green-text dark:text-white"
                      dir="ltr"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rv-cream text-rv-navy dark:text-white">
                    <MapPin className="h-4 w-4 text-rv-green-text" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-xs font-medium text-rv-muted">
                      {dict.contact.addressTitle}
                    </div>
                    <a
                      href={siteConfig.contact.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block font-medium text-rv-navy transition-colors hover:text-rv-green-text dark:text-slate-100"
                    >
                      {getText(siteConfig.contact.address, locale)}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rv-cream text-rv-navy dark:text-white">
                    <Clock className="h-4 w-4 text-rv-green-text" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-xs font-medium text-rv-muted">
                      {dict.contact.hoursTitle}
                    </div>
                    <div className="mt-0.5 font-medium text-rv-navy dark:text-slate-100">
                      {getText(siteConfig.contact.hours, locale)}
                    </div>
                  </div>
                </li>
              </ul>

              <div className="mt-6 border-t border-rv-border pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-rv-muted">
                  {dict.footer.socialHeading}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {siteConfig.social.instagramUrl ? (
                    <a
                      href={siteConfig.social.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-full border border-rv-border bg-rv-bg px-3.5 text-xs font-semibold text-rv-navy transition-colors hover:border-rv-navy hover:bg-rv-cream dark:text-slate-100 dark:hover:border-rv-green"
                    >
                      <InstagramIcon className="h-4 w-4 text-[#E1306C]" />
                      <span>{siteConfig.social.instagramHandle}</span>
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="inline-flex min-h-10 items-center gap-2 rounded-full border border-rv-border bg-rv-bg px-3.5 text-xs font-medium text-rv-muted cursor-default"
                    >
                      <InstagramIcon className="h-4 w-4 text-[#E1306C] opacity-70" />
                      <span>{siteConfig.social.instagramHandle}</span>
                    </span>
                  )}
                  {siteConfig.social.facebookUrl ? (
                    <a
                      href={siteConfig.social.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-full border border-rv-border bg-rv-bg px-3.5 text-xs font-semibold text-rv-navy transition-colors hover:border-rv-navy hover:bg-rv-cream dark:text-slate-100 dark:hover:border-rv-green"
                    >
                      <FacebookIcon className="h-4 w-4 text-[#1877F2]" />
                      <span>Facebook</span>
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="inline-flex min-h-10 items-center gap-2 rounded-full border border-rv-border bg-rv-bg px-3.5 text-xs font-medium text-rv-muted cursor-default"
                    >
                      <FacebookIcon className="h-4 w-4 text-[#1877F2] opacity-70" />
                      <span>Facebook</span>
                    </span>
                  )}
                  {siteConfig.social.linktreeUrl ? (
                    <a
                      href={siteConfig.social.linktreeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-full border border-rv-border bg-rv-bg px-3.5 text-xs font-semibold text-rv-navy transition-colors hover:border-rv-navy hover:bg-rv-cream dark:text-slate-100 dark:hover:border-rv-green"
                    >
                      <LinkHubIcon className="h-4 w-4 text-rv-green-text" />
                      <span>Linktree</span>
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="inline-flex min-h-10 items-center gap-2 rounded-full border border-rv-border bg-rv-bg px-3.5 text-xs font-medium text-rv-muted cursor-default"
                    >
                      <LinkHubIcon className="h-4 w-4 text-rv-green-text opacity-70" />
                      <span>Linktree</span>
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Google Maps Satellite View Embed (default Satellite, toggleable to Map) */}
            <div className="rv-card-surface overflow-hidden rounded-3xl">
              {siteConfig.contact.googleMapsEmbedUrl ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rv-border px-4 py-3">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-rv-navy dark:text-white">
                      <MapPin className="h-4 w-4 text-rv-green-text" aria-hidden="true" />
                      <span>{dict.contact.mapTitle}</span>
                    </span>

                    <div
                      role="group"
                      aria-label={locale === "ar" ? "نمط عرض الخريطة" : "Map view style"}
                      className="rv-liquid-capsule-light inline-flex items-center gap-0.5 rounded-full p-0.5"
                    >
                      <button
                        type="button"
                        aria-pressed={mapView === "satellite"}
                        onClick={() => setMapView("satellite")}
                        className={cn(
                          "min-h-7 rounded-full px-3 text-xs font-semibold transition-colors cursor-pointer",
                          mapView === "satellite"
                            ? "rv-liquid-pill-active-light text-rv-navy dark:text-white"
                            : "text-rv-muted hover:text-rv-navy dark:hover:text-white"
                        )}
                      >
                        {locale === "ar" ? "قمر صناعي" : "Satellite"}
                      </button>
                      <button
                        type="button"
                        aria-pressed={mapView === "map"}
                        onClick={() => setMapView("map")}
                        className={cn(
                          "min-h-7 rounded-full px-3 text-xs font-semibold transition-colors cursor-pointer",
                          mapView === "map"
                            ? "rv-liquid-pill-active-light text-rv-navy dark:text-white"
                            : "text-rv-muted hover:text-rv-navy dark:hover:text-white"
                        )}
                      >
                        {locale === "ar" ? "خريطة" : "Map"}
                      </button>
                    </div>
                  </div>

                  <iframe
                    src={
                      mapView === "satellite"
                        ? siteConfig.contact.googleMapsEmbedUrl
                        : siteConfig.contact.googleMapsRoadEmbedUrl
                    }
                    title={
                      locale === "ar"
                        ? "موقع رويال فيليج للتجارة والمقاولات على خرائط جوجل"
                        : "Royal Village trading and Contracting on Google Maps"
                    }
                    className="aspect-[16/10] w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rv-border px-4 py-3 text-xs">
                    <span className="font-mono text-rv-muted" dir="ltr">
                      {siteConfig.contact.geo.lat.toFixed(5)}, {siteConfig.contact.geo.lng.toFixed(5)}
                    </span>
                    <a
                      href={siteConfig.contact.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-rv-navy transition-colors hover:text-rv-green-text dark:text-white"
                    >
                      <span>{locale === "ar" ? "فتح في خرائط جوجل" : "Open in Google Maps"}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-rv-white text-rv-navy shadow-xs dark:text-white">
                    <MapPin className="h-5 w-5 text-rv-green-text" aria-hidden="true" />
                  </span>
                  <h4 className="mt-4 text-sm font-semibold text-rv-navy dark:text-white">
                    {dict.contact.mapPlaceholderTitle}
                  </h4>
                  <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-rv-muted">
                    {dict.contact.mapPlaceholderBody}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
