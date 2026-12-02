import Image from "next/image"
import { COMPANY } from "@/data/company"
import Logo from "@/data/logo.png"
import { useLocale, useTranslations } from "next-intl"

import { localizeHref } from "@/lib/localizeHref"

import SectionContainer from "./SectionContainer"

const FAQ_DOCS = {
  pl: "https://docs.omnimes.com/s/1c357062-fcc1-4fbe-a88e-09285cda6e02/doc/faq-XN4QKuFPZL",
  en: "https://docs.omnimes.com/s/cb8b19e0-ec6d-4e1a-8690-b0ddd67ad1cd/doc/faq-IFQjCNYt1Q",
}

export const Footer = () => {
  const t = useTranslations("Footer")
  const locale = useLocale()
  const tl = useTranslations("HeaderLinks")
  // BO-1558: kolumny Produkt / Firma / Kontakt z danymi firmy
  const product = ["system-mes", "omnienergy", "implementation", "offer", "changelog"]
  const company = ["about", "news", "blog", "faq", "security", "contact"]
  const legal = ["privacy-policy", "terms", "tags"]
  const linkClass =
    "text-gray-700 hover:text-gray-900 hover:underline dark:text-gray-300 dark:hover:text-white"
  const headClass =
    "mb-3 text-sm font-semibold uppercase tracking-wide text-gray-900 dark:text-white"

  return (
    <SectionContainer>
      <footer className="mx-auto max-w-screen-xl pb-4 text-center md:p-8 lg:p-10">
        <a
          href={localizeHref("/", locale)}
          className="my-6 flex items-center justify-center text-2xl font-semibold text-gray-900 dark:text-white"
        >
          <Image
            src={Logo.src}
            alt="OmniMES logo"
            width={40}
            height={40}
            className="z-1 mr-2"
            style={{ width: "44px", height: "auto" }}
          />
          <span>OmniMES</span>
        </a>

        <p className="mx-auto max-w-2xl text-gray-700 dark:text-gray-300">{t("title")}</p>

        <div className="mt-10 grid gap-8 text-left sm:grid-cols-3">
          <nav aria-label={t("product")}>
            <p className={headClass}>{t("product")}</p>
            <ul className="space-y-2">
              {product.map((link) => (
                <li key={link}>
                  <a href={localizeHref(`/${link}`, locale)} className={linkClass}>
                    {link === "omnienergy" ? tl("energyTitle") : tl(link)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={t("company")}>
            <p className={headClass}>{t("company")}</p>
            <ul className="space-y-2">
              {company.map((link) => (
                <li key={link}>
                  <a
                    href={
                      // BO-1566: FAQ prowadzi do dokumentacji (ta sama strona co w menu „Zasoby”)
                      link === "faq"
                        ? FAQ_DOCS[locale === "en" ? "en" : "pl"]
                        : localizeHref(`/${link}`, locale)
                    }
                    className={linkClass}
                  >
                    {tl(link)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className={headClass}>{t("contact")}</p>
            <address className="space-y-2 not-italic text-gray-700 dark:text-gray-300">
              <p>
                <a href={COMPANY.phoneHref} className={linkClass}>
                  {COMPANY.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${COMPANY.email}`} className={linkClass}>
                  {COMPANY.email}
                </a>
              </p>
              <p className="text-sm">
                {COMPANY.name}
                <br />
                {COMPANY.street}, {COMPANY.city}
                <br />
                {t("nip")}: {COMPANY.nip}
              </p>
            </address>
            <div className="mt-4 flex items-center gap-4 text-gray-900 dark:text-white">
              <a
                href={COMPANY.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter) – OmnimesOfficial"
                className="transition-colors hover:text-blue-500"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26L24 21.75h-6.828l-5.316-6.977-6.087 6.977H2.46l7.73-8.86L0 2.25h7.078l4.843 6.41 6.323-6.41z" />
                </svg>
              </a>
              <a
                href={COMPANY.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube – @omni-mes"
                className="transition-colors hover:text-red-500"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M23.5 6.2s-.2-1.7-.9-2.5c-.8-.9-1.7-.9-2.1-1C16.9 2.3 12 2.3 12 2.3h0s-4.9 0-8.5.4c-.4 0-1.3.1-2.1 1-.7.8-.9 2.5-.9 2.5S0 8.1 0 10v1.9c0 1.9.2 3.8.2 3.8s.2 1.7.9 2.5c.8.9 1.9.9 2.4 1 1.8.2 7.5.4 7.5.4s4.9 0 8.5-.4c.4 0 1.3-.1 2.1-1 .7-.8.9-2.5.9-2.5s.2-1.9.2-3.8V10c0-1.9-.2-3.8-.2-3.8zM9.6 14.8V8.9l6.3 2.9-6.3 3z" />
                </svg>
              </a>
              <a
                href={COMPANY.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn – OmniMES | Smart MES System"
                className="transition-colors hover:text-[#0A66C2]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <nav
          aria-label={t("legal")}
          className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-gray-200 pt-6 text-sm dark:border-gray-800"
        >
          {legal.map((link) => (
            <a key={link} href={localizeHref(`/${link}`, locale)} className={linkClass}>
              {tl(link)}
            </a>
          ))}
        </nav>

        <span className="mt-4 block text-sm text-gray-500 sm:text-center dark:text-gray-400">
          © 2021–{new Date().getFullYear()}{" "}
          <a href={localizeHref("/", locale)} className="hover:underline">
            OmniMES™
          </a>
          . {t("rights")}
        </span>
      </footer>
    </SectionContainer>
  )
}
