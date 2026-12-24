import { RECAPTCHA_SITE_KEY } from "@/consts.ts";

interface Captcha {
  ready: (callback: () => void) => void;
  execute: (key: string, options: { action: string }) => Promise<string>;
}

const captcha = () =>
  (window as unknown as { grecaptcha?: Captcha }).grecaptcha;

let loading: Promise<void> | undefined;

/** Google's spam check. One copy serves the badge, both forms and the chat. */
export const loadCaptcha = (): Promise<void> =>
  (loading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}&badge=bottomleft`;
    script.addEventListener("load", () => captcha()?.ready(resolve));
    script.addEventListener("error", () => {
      loading = undefined;
      reject(new Error("reCAPTCHA was blocked"));
    });
    document.head.append(script);
  }));

/** A pass from the spam check, or nothing after ten seconds so a slow line never blocks an enquiry. */
export const captchaToken = (action: string): Promise<string> => {
  const wait = new Promise<string>((resolve) => {
    setTimeout(resolve, 10_000, "");
  });
  const ask = loadCaptcha().then(
    () => captcha()?.execute(RECAPTCHA_SITE_KEY, { action }) ?? "",
  );
  return Promise.race([ask, wait]).catch(() => "");
};
