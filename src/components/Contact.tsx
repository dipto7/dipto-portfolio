import Field from "./Field";
import Icon from "./Icon";
import Tag from "./Tag";
import { contact } from "../data/content";
import { site, whatsappLink, emailLink } from "../data/site";


export default function Contact() {

  return (
    <>
<section id="contact" aria-labelledby="contact-title" className="section-space bg-soft">
  <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-6">
    <div className="lg:col-span-5">
      <Tag text={contact.kicker} />
      <h2 id="contact-title" className="title-xl mt-5 max-w-[12ch]">{contact.title}</h2>
      <p className="mt-6 max-w-[24rem] text-body">{contact.intro}</p>

      <h3 className="kicker mt-12 font-sans">{contact.directTitle}</h3>
      <ul className="mt-4 border-t border-ink/15">
        <li className="border-b border-ink/15">
          <a href={whatsappLink} target="_blank" rel="noopener" className="group flex items-center justify-between gap-4 py-5">
            <span className="text-2xl font-medium tracking-[-0.02em] md:text-3xl">{contact.whatsappLabel}</span>
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-lime transition-transform duration-500 group-hover:rotate-45">
              <Icon name="arrow-up-right" className="size-5" />
            </span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
        <li className="border-b border-ink/15">
          <a href={emailLink} className="group flex items-center justify-between gap-4 py-5">
            <span className="min-w-0 text-2xl font-medium tracking-[-0.02em] break-all md:text-3xl">{site.email}</span>
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink text-lime transition-transform duration-500 group-hover:rotate-45">
              <Icon name="arrow-up-right" className="size-5" />
            </span>
          </a>
        </li>
      </ul>
      <p className="mt-5 text-body">Based in {site.city}, {site.country}. Phone: {site.phoneLabel}</p>
    </div>

    <form
      className="rounded-3xl bg-paper p-6 md:p-10 lg:col-span-6 lg:col-start-7"
      action="https://api.web3forms.com/submit"
      method="POST"
      data-email={site.email}
      data-contact-form
      aria-labelledby="form-title"
    >
      <h3 id="form-title" className="text-3xl md:text-4xl">{contact.formTitle}</h3>

      <input type="hidden" name="access_key" value={site.web3formsKey} />
      <input type="hidden" name="subject" value={`New message from your portfolio`} />
      <input type="hidden" name="from_name" value="Portfolio website" />
      {/* Honeypot: humans never see this; bots that tick it are rejected */}
      <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

      <div className="mt-8 grid gap-x-6 gap-y-7 sm:grid-cols-2">
        <Field name="name" label="Your name" required autoComplete="name" />
        <Field name="email" label="Email" type="email" required autoComplete="email" />
        <Field name="service" label="Topic" type="select" options={contact.serviceOptions} required className="sm:col-span-2" />
        <Field name="message" label="Your message" type="textarea" required className="sm:col-span-2" />
      </div>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className="group inline-flex items-center disabled:cursor-wait disabled:opacity-70" data-submit>
          <span className="inline-flex h-14 items-center gap-3 rounded-full bg-ink px-8 text-[0.875rem] font-bold tracking-[0.04em] text-paper uppercase">
            <span data-submit-label>Send message</span>
            <span className="spinner hidden size-4 rounded-full border-2 border-paper/30 border-t-paper" aria-hidden="true" data-submit-spinner></span>
          </span>
          <span className="-ml-px flex size-14 items-center justify-center rounded-full bg-ink text-lime transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" data-submit-icon>
            <Icon name="arrow-up-right" className="size-5" />
          </span>
        </button>
        <p className="text-sm text-body">I only use your details to reply to you.</p>
      </div>

      <div
        className="mt-8 hidden rounded-xl border-l-4 bg-soft px-5 py-4 data-[state=error]:border-ink data-[state=sending]:border-ink/30 data-[state=success]:border-lime"
        role="status"
        aria-live="polite"
        tabIndex={-1}
        data-form-status
        data-msg-sending={contact.messages.sending}
        data-msg-success={contact.messages.success}
        data-msg-error={contact.messages.error}
      >
      </div>
    </form>
  </div>
</section>
    </>
  );
}
