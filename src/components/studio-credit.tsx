import { siteConfig } from "@/config/site";

export function StudioCopyright({ locale }: { locale: string }) {
  return (
    <small>
      © 2026 {siteConfig.studio}.{" "}
      {locale === "es"
        ? "Todos los derechos reservados."
        : "All rights reserved."}
    </small>
  );
}

export function StudioCredit({
  locale,
  copyright = false,
}: {
  locale: string;
  copyright?: boolean;
}) {
  return (
    <p className="studio-credit">
      {locale === "es" ? "Una app de " : "An app by "}
      <span>{siteConfig.studio}</span>
      {copyright && <StudioCopyright locale={locale} />}
    </p>
  );
}
