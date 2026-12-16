/**
 * Sends the contact form to Web3Forms without leaving the page,
 * and shows sending / success / error states.
 * Without JavaScript the form still posts normally to Web3Forms.
 */
type State = "sending" | "success" | "error";

export function initContactForm() {
  const form = document.querySelector<HTMLFormElement>("[data-contact-form]");
  if (!form) return;

  const status = form.querySelector<HTMLElement>("[data-form-status]")!;
  const submit = form.querySelector<HTMLButtonElement>("[data-submit]")!;
  const label = form.querySelector<HTMLElement>("[data-submit-label]")!;
  const icon = form.querySelector<SVGElement>("[data-submit-icon]");
  const spinner = form.querySelector<HTMLElement>("[data-submit-spinner]");
  const idleLabel = label.textContent ?? "Send enquiry";

  const setState = (state: State | null, detail?: string) => {
    if (!state) {
      status.classList.add("hidden");
      status.removeAttribute("data-state");
      status.textContent = "";
      return;
    }
    status.dataset.state = state;
    status.classList.remove("hidden");
    status.textContent = detail ?? status.dataset[`msg${state[0]!.toUpperCase()}${state.slice(1)}`] ?? "";

    const busy = state === "sending";
    submit.disabled = busy;
    submit.setAttribute("aria-busy", String(busy));
    label.textContent = busy ? "Sending…" : idleLabel;
    icon?.classList.toggle("hidden", busy);
    spinner?.classList.toggle("hidden", !busy);
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);

    // Honeypot filled in: pretend it worked and stop.
    if (data.get("botcheck")) {
      form.reset();
      setState("success");
      return;
    }

    const key = String(data.get("access_key") ?? "");
    // No form service key: open the visitor's email app with the message filled in.
    if (!key) {
      const subject = `${data.get("service")} — ${data.get("name")}`;
      const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
      window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setState("sending");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const result = (await response.json().catch(() => ({}))) as { success?: boolean };

      if (response.ok && result.success) {
        form.reset();
        setState("success");
        status.focus();
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  });

  // Hide an old error/success message once the visitor starts typing again.
  form.addEventListener("input", () => {
    if (status.dataset.state && status.dataset.state !== "sending") setState(null);
  });
}
