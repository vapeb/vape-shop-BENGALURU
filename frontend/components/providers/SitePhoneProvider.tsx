"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { siteConfig } from "@/config/seo";

const PHONE_API_URL =
  "https://analog-mediumvioletred-starling-21.hostingersite.com/api/public/sites/vape-shop-banglore-broken-heart";

const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Vape Shop Bangalore, I would like to inquire about placing an order for same-day delivery.";

export interface SitePhoneState {
  whatsappNumber: string;
  contactPhoneDisplay: string;
  telHref: string;
  buildWhatsAppUrl: (customMessage?: string) => string;
}

function normalizeDigits(raw: unknown): string {
  if (typeof raw !== "string" && typeof raw !== "number") return "";
  const digits = String(raw).replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

function formatDisplayPhone(digits: string): string {
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return digits ? `+${digits}` : siteConfig.contactPhoneDisplay;
}

function extractPhoneFromPayload(json: unknown): {
  whatsappNumber: string;
  contactPhoneDisplay: string;
} | null {
  if (!json || typeof json !== "object") return null;
  const root = json as Record<string, unknown>;
  const nested =
    (root.data as Record<string, unknown> | undefined) ??
    (root.site as Record<string, unknown> | undefined) ??
    root;

  const rawPhone =
    nested.phone ??
    nested.phoneNumber ??
    nested.mobile ??
    nested.number ??
    nested.contact_phone ??
    nested.contactPhone;
  const rawWhatsapp =
    nested.whatsapp ??
    nested.whatsappNumber ??
    nested.waNumber ??
    nested.wa_number ??
    rawPhone;

  const waDigits = normalizeDigits(rawWhatsapp) || normalizeDigits(rawPhone);
  const phoneDigits = normalizeDigits(rawPhone) || waDigits;

  if (!waDigits && !phoneDigits) return null;

  return {
    whatsappNumber: waDigits || siteConfig.whatsappNumber,
    contactPhoneDisplay: phoneDigits
      ? formatDisplayPhone(phoneDigits)
      : siteConfig.contactPhoneDisplay,
  };
}

let cachedFetchPromise: Promise<{
  whatsappNumber: string;
  contactPhoneDisplay: string;
} | null> | null = null;

function fetchLivePhoneOnce() {
  if (!cachedFetchPromise) {
    cachedFetchPromise = fetch(PHONE_API_URL, {
      method: "GET",
      headers: { Accept: "application/json" },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => extractPhoneFromPayload(data))
      .catch(() => null);
  }
  return cachedFetchPromise;
}

const defaultState: SitePhoneState = {
  whatsappNumber: siteConfig.whatsappNumber,
  contactPhoneDisplay: siteConfig.contactPhoneDisplay,
  telHref: `tel:+${siteConfig.whatsappNumber}`,
  buildWhatsAppUrl: (customMessage?: string) => {
    const text = encodeURIComponent(customMessage ?? DEFAULT_WHATSAPP_MESSAGE);
    return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
  },
};

const SitePhoneContext = createContext<SitePhoneState>(defaultState);

export function SitePhoneProvider({ children }: { children: ReactNode }) {
  const [phoneInfo, setPhoneInfo] = useState<{
    whatsappNumber: string;
    contactPhoneDisplay: string;
  }>({
    whatsappNumber: siteConfig.whatsappNumber,
    contactPhoneDisplay: siteConfig.contactPhoneDisplay,
  });

  useEffect(() => {
    let cancelled = false;
    fetchLivePhoneOnce().then((result) => {
      if (cancelled || !result) return;
      setPhoneInfo((prev) => {
        if (
          prev.whatsappNumber === result.whatsappNumber &&
          prev.contactPhoneDisplay === result.contactPhoneDisplay
        ) {
          return prev;
        }
        return result;
      });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo<SitePhoneState>(() => {
    const num = phoneInfo.whatsappNumber || siteConfig.whatsappNumber;
    return {
      whatsappNumber: num,
      contactPhoneDisplay: phoneInfo.contactPhoneDisplay || siteConfig.contactPhoneDisplay,
      telHref: `tel:+${num}`,
      buildWhatsAppUrl: (customMessage?: string) => {
        const text = encodeURIComponent(customMessage ?? DEFAULT_WHATSAPP_MESSAGE);
        return `https://wa.me/${num}?text=${text}`;
      },
    };
  }, [phoneInfo]);

  return (
    <SitePhoneContext.Provider value={value}>{children}</SitePhoneContext.Provider>
  );
}

export function useSitePhone(): SitePhoneState {
  return useContext(SitePhoneContext);
}

export function LivePhoneText() {
  const { contactPhoneDisplay } = useSitePhone();
  return <>{contactPhoneDisplay}</>;
}

export function LivePhoneLink({
  className,
  ariaLabel,
  children,
}: {
  className?: string;
  ariaLabel?: string;
  children?: ReactNode;
}) {
  const { telHref, contactPhoneDisplay } = useSitePhone();
  return (
    <a href={telHref} className={className} aria-label={ariaLabel}>
      {children ?? contactPhoneDisplay}
    </a>
  );
}

export function LiveWhatsAppLink({
  message,
  className,
  ariaLabel,
  children,
}: {
  message?: string;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}) {
  const { buildWhatsAppUrl } = useSitePhone();
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </a>
  );
}
