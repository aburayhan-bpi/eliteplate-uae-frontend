# UAEPL8 Frontend – i18n Guide

This document explains how the translation system in this project works, which pages are already localized, what’s left, and how you can reuse the same pattern in other projects.

---

## 1. Current i18n Coverage

### 1.1 Pages/components already using translations

These use `useTranslation()` with the message namespaces under `src/lib/i18n/messages`:

- **Global layout & shell**
  - `src/app/layout.tsx` – reads locale from cookies, sets `<html lang dir>`, wraps app in `LanguageProvider`.
  - `src/providers/LanguageProvider.tsx` – core language context and `t()`.
  - `src/hooks/useTranslation.ts` – small hook that exposes `{ t, locale, dir, setLocale }`.
  - `src/components/shared/LanguageSwitcher.tsx`
  - `src/components/shared/Navbar.tsx` – desktop + mobile menus and auth buttons.
  - `src/components/shared/Footer.tsx`

- **Home**
  - `src/components/pages/home/Homepage.tsx` – hero title, subtitle, buttons (namespace: `home`).
  - `src/components/pages/home/SellUrgent.tsx` – labels, placeholders, CTA, submit states (`home`).
  - `src/components/pages/home/Testimonial/Testimonial.tsx` – section title (`home`).

- **PL8Check**
  - `src/components/pages/pl8check/PL8Check.tsx` – headings, labels, placeholders, submit button (`pl8check`).

- **Buy**
  - `src/components/pages/buy/Buy.tsx` – filter labels, placeholders, section heading, empty state text (`buy`).
  - `src/components/pages/buy/PlateCard.tsx` – VIP badge and Chat/Call buttons (`buy`).

- **Sell**
  - `src/components/pages/sell/Sell.tsx` – hero title/subtitle (create vs edit), CTA buttons, “steps” cards (`sell`).
  - `src/components/pages/sell/ListYourPlateForm.tsx` – form title/subtitle, labels, placeholders, contact method labels, submit button states, toasts via `system`.

- **VIP**
  - `src/components/pages/vip/VIP.tsx` – hero title, subtitle, CTA button, feature cards (`vip`).
  - `src/components/pages/vip/VipRequestForm.tsx` – all labels, placeholders, submit button, and toasts (`vip`, `system`).

- **Contact**
  - `src/components/pages/contact-us/ContactUs.tsx` – hero + contact cards (`contact`).
  - `src/components/pages/contact-us/Form.tsx` – form labels, placeholders, subject dropdown options, submit button, toasts (`contact`, `system`).

- **Auth & system pages**
  - `src/app/(authRoutes)/auth/login/page.tsx` – headings, labels, placeholders, submit button, toasts (`auth`, `system`).
  - `src/app/(authRoutes)/auth/verify-phone/page.tsx` – headings, consent text, terms/privacy labels, OTP button, resend labels and countdown, toasts (`auth`, `system`).
  - `src/app/error.tsx` – error title, body, buttons (`system`).
  - `src/app/not-found.tsx` – 404 title, heading, body, buttons (`system`).

### 1.2 Places that still use hard‑coded English

These are the main remaining areas to localize if you want **everything** translated.

#### A. Static legal pages

- `src/components/pages/privacy-policy/PrivacyPolicy.tsx`
- `src/components/pages/privacy-policy/PrivacyPolicyContent.tsx`
- `src/components/pages/terms-of-service/TermsOfService.tsx`
- `src/components/pages/terms-of-service/TermsOfServiceContent.tsx`

These contain full English legal text. If you want them localized:

- Create a new namespace (e.g. `legal`) in `src/lib/i18n/messages/legal.ts`.
- Move headings and key paragraphs into translation keys.
- Use `t("legal", "pp_title")`, `t("legal", "tos_intro")`, etc.

#### B. Admin dashboard

- `src/components/pages/admin-pages/my-lists/MyLists.tsx`
  - Text like `"Active Listings"`, `"Expired Listings"`, `"Add New Plate"`.
  - Delete/reactivate toasts (currently English strings, can be mapped to `system` messages).

- `src/components/pages/admin-pages/search/Search.tsx`
  - Input placeholder: `"Search Plate by number"`.
  - Button text: `"Search"`.
  - Toasts for login required, delete success/failure.

#### C. User dashboard (“My Lists”)

- `src/components/pages/user-pages/my-lists/MyLists.tsx`
  - `"Active Listings (x/5 slots used)"`, `"Expired Listings"`.
  - Delete/reactivate toasts.

- Empty states (both admin and user):
  - `user-pages/my-lists/ActiveListingsEmptyState.tsx`
  - `user-pages/my-lists/ExpiredListingsEmptyState.tsx`
  - `admin-pages/my-lists/ActiveListingsEmptyState.tsx`

You can add a `dashboard` namespace for these texts.

---

## 2. How the i18n system is structured

### 2.1 Locale config

**File:** `src/lib/i18n/config.ts`

- Defines the supported locales and helpers for RTL and HTML `<lang>`.

```ts
export type Locale = "en-US" | "ar-AE";

export const LOCALES: Locale[] = ["en-US", "ar-AE"];

export const DEFAULT_LOCALE: Locale = "en-US";

export const isRTL = (locale: Locale) => locale === "ar-AE";

export const toHtmlLang = (locale: Locale) => (locale === "ar-AE" ? "ar" : "en");
```

**To reuse in another project:**

1. Decide your locales, e.g. `"en-US"`, `"bn-BD"`.
2. Update `Locale`, `LOCALES`, `DEFAULT_LOCALE`.
3. Adjust `isRTL` and `toHtmlLang` based on which languages are RTL.

---

### 2.2 Message catalogs (namespaces)

**Structure:** `src/lib/i18n/messages/` contains files like:

- `home.ts`
- `navbar.ts`
- `footer.ts`
- `pl8check.ts`
- `buy.ts`
- `sell.ts`
- `auth-system.ts` (auth + system messages)
- `vip-contact.ts` (VIP + contact)
- `index.ts` (registry)

Example: `home.ts`

```ts
import type { Locale } from "../config";

type HomeMessages = {
  hero_title: Record<Locale, string>;
  hero_subtitle: Record<Locale, string>;
  hero_browse_button: Record<Locale, string>;
  // ...
};

export const homeMessages: HomeMessages = {
  hero_title: {
    "en-US": "Every Emirate. Every Plate. Always Premium.",
    "ar-AE": "كل إمارة. كل لوحة. دائماً مميزة.",
  },
  // ...
};
```

Message registry: `index.ts`

```ts
import { homeMessages } from "./home";
import { navbarMessages } from "./navbar";
import { footerMessages } from "./footer";
import { pl8checkMessages } from "./pl8check";
import { buyMessages } from "./buy";
import { sellMessages } from "./sell";
import { authMessages, systemMessages } from "./auth-system";
import { vipMessages, contactMessages } from "./vip-contact";

export const messages = {
  home: homeMessages,
  navbar: navbarMessages,
  footer: footerMessages,
  pl8check: pl8checkMessages,
  buy: buyMessages,
  sell: sellMessages,
  auth: authMessages,
  system: systemMessages,
  vip: vipMessages,
  contact: contactMessages,
};

export type MessageNamespace = keyof typeof messages;
export type MessageKey<N extends MessageNamespace> = keyof (typeof messages)[N];
```

**Adding a new namespace (e.g. `dashboard`):**

1. Create `src/lib/i18n/messages/dashboard.ts` and export `dashboardMessages`.
2. In `index.ts`, import and add it:

   ```ts
   import { dashboardMessages } from "./dashboard";

   export const messages = {
     // ...,
     dashboard: dashboardMessages,
   };
   ```

3. Use it with `t("dashboard", "some_key")`.

---

### 2.3 LanguageProvider and `useTranslation`

**File:** `src/providers/LanguageProvider.tsx`

- Holds the current locale and provides the `t` function.
- Syncs `document.documentElement.lang` and `dir` for proper RTL.
- Persists the locale in a `locale` cookie.

Key ideas:

```ts
const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider = ({ initialLocale, children }: LanguageProviderProps) => {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const dir: "ltr" | "rtl" = isRTL(locale) ? "rtl" : "ltr";

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    Cookies.set("locale", next, { expires: 365 });

    if (typeof document !== "undefined") {
      document.documentElement.lang = toHtmlLang(next);
      document.documentElement.dir = isRTL(next) ? "rtl" : "ltr";
    }
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = toHtmlLang(locale);
      document.documentElement.dir = dir;
    }
  }, [locale, dir]);

  const t = useCallback<LanguageContextValue["t"]>((ns, key) => {
    const nsMessages = (messages as any)[ns];
    const entry = nsMessages?.[key as string];
    if (!entry) return "";
    return entry[locale] ?? entry[DEFAULT_LOCALE] ?? "";
  }, [locale]);

  const value = useMemo(() => ({ locale, setLocale, t, dir }), [locale, setLocale, t, dir]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
```

**Hook:** `src/hooks/useTranslation.ts`

```ts
"use client";

import { useLanguage } from "@/providers/LanguageProvider";

export const useTranslation = () => {
  const { t, locale, dir, setLocale } = useLanguage();
  return { t, locale, dir, setLocale };
};
```

Use `useTranslation()` in any client component to get translations.

---

### 2.4 Root layout integration

**File:** `src/app/layout.tsx`

- Reads `locale` from cookies using `next/headers`.
- Sets `<html lang dir>`.
- Wraps the app with `LanguageProvider`.

Simplified example:

```ts
import { cookies } from "next/headers";
import { DEFAULT_LOCALE, isRTL, toHtmlLang, type Locale } from "@/lib/i18n/config";
import { LanguageProvider } from "@/providers/LanguageProvider";

function getInitialLocaleFromCookies(): Locale {
  const store = cookies();
  const value = store.get("locale")?.value as Locale | undefined;
  if (!value) return DEFAULT_LOCALE;
  return value;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const initialLocale = getInitialLocaleFromCookies();
  const dir = isRTL(initialLocale) ? "rtl" : "ltr";

  return (
    <html lang={toHtmlLang(initialLocale)} dir={dir} className="dark" suppressHydrationWarning>
      <body>
        {/* ReduxProvider, etc. */}
        <LanguageProvider initialLocale={initialLocale}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
```

In another project, do the same idea in your root component.

---

### 2.5 Language switcher component

**File:** `src/components/shared/LanguageSwitcher.tsx`

- Uses `useTranslation()` to read `locale` and `setLocale`.
- Displays flag and label for the active language.

Core logic:

```ts
const { locale, setLocale } = useTranslation();

const handleSelect = (next: Locale) => {
  setLocale(next); // updates cookie + html dir/lang + context
};
```

You can customize this UI for any project (different flags, dropdown style, etc.) as long as you call `setLocale(...)`.

---

### 2.6 Using translations in components

**Pattern:**

```ts
import { useTranslation } from "@/hooks/useTranslation";

const Example = () => {
  const { t } = useTranslation();

  return (
    <>
      <h1>{t("home", "hero_title")}</h1>
      <button>{t("navbar", "login")}</button>
    </>
  );
};
```

**Rules of thumb:**

- Do **not** hardcode UI strings like `"Sell Your Plate Fast"`.
- Instead, put them in the right namespace and call `t(namespace, key)`.
- Reuse namespaces logically:
  - `home` – landing page content.
  - `navbar`, `footer` – nav items.
  - `sell`, `buy`, `pl8check` – feature‑specific labels.
  - `auth`, `system` – auth UI and generic system messages.

---

### 2.7 Generic system messages (toasts, errors)

You already have a `system` namespace (`auth-system.ts`) with keys like:

- `error_title`, `error_body`, `error_try_again`, `error_go_dashboard`
- `not_found_title`, `not_found_body`, etc.
- `action_success`, `action_failed`
- `login_required`

Use them for:

- Toasts such as logout success, OTP success/failure.
- Generic "Something went wrong" messages.
- "Please login" errors.

Example:

```ts
const { t } = useTranslation();

toast.success(t("system", "action_success"));

toast.error(t("system", "action_failed"));

if (!token) toast.error(t("system", "login_required"));
```

This keeps the experience consistent and easy to translate.

---

### 2.8 Optional: localizing validation errors

Right now, Zod validation messages are in English, e.g.:

```ts
z.string().min(1, "Full name is required");
```

If you want to localize these as well:

1. Create a `validation` namespace in `messages`, or extend `system`.
2. Replace inline strings with small error codes and map them using Zod's `errorMap` or `superRefine`.

This is more advanced, but the idea is the same: **no user‑visible string should be hardcoded.**

---

## 3. Step‑by‑step checklist for adding i18n to a new project

You can follow this for future projects.

1. **Define locales**
   - Create a `config.ts` with `Locale`, `LOCALES`, `DEFAULT_LOCALE`, `isRTL`, `toHtmlLang`.

2. **Create message namespaces**
   - Make a `messages/` folder.
   - For each section (home, navbar, auth, etc.) create a typed message file.
   - Export `messages`, `MessageNamespace`, `MessageKey` from `messages/index.ts`.

3. **Implement a LanguageProvider**
   - Store current `locale` in React context.
   - Implement `t(ns, key)` using your `messages` object.
   - Sync `<html lang>` and `dir` if applicable.
   - Persist locale in a cookie or localStorage.

4. **Create a `useTranslation` hook**
   - Wrap `useContext(LanguageContext)` and return `{ t, locale, dir, setLocale }`.

5. **Wrap your app**
   - In the root layout / root component:
     - Read initial locale (cookie, browser, etc.).
     - Wrap your app in `LanguageProvider initialLocale={...}`.

6. **Add a language switcher**
   - Build a dropdown/button that calls `setLocale("en-US")`, `setLocale("ar-AE")`, etc.

7. **Migrate components one by one**
   - Search for hardcoded text.
   - Move it into the right namespace.
   - Replace it with `t(namespace, key)`.

8. **Centralize repeated messages**
   - Use a `system` namespace for common messages (toasts, errors, empty states).

9. **Test RTL and language switching**
   - Switch to an RTL locale and navigate all pages.
   - Check text direction, alignments, and layout.

---

If you follow this pattern, you can very quickly add multi‑language support to any Next.js/React project with predictable, type‑safe translations and clean UI behavior for both LTR and RTL languages.
