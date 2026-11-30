"use client"

import { useState } from "react"
import Image from "next/image"
import { usePathname } from "next/navigation"
import {
  headerContactLink,
  headerNavLinks,
  headerProductLinks,
  headerResources,
  resolveResourceHref,
} from "@/data/headerNavLinks"
import Logo from "@/data/logo.png"
import {
  Button,
  Divider,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownSection,
  DropdownTrigger,
  Link,
  Navbar,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
} from "@nextui-org/react"
import { SessionProvider } from "next-auth/react"
import { useLocale, useTranslations } from "next-intl"
import { LuChevronDown } from "react-icons/lu"

import { localizeHref } from "@/lib/localizeHref"
import { Notification } from "@/components/Notification"

import { UserAccountNavClient } from "./auth/UserAccountNavClient"
import LocaleSwitcher from "./LocaleSwitcher"
import SearchButton from "./SearchButton"
import ThemeSwitch from "./ThemeSwitch"

// BO-1554: menu główne — „System MES” i „Zarządzanie energią” (OmniEnergy) jako dwie pozycje
// produktowe, linki, jedno menu „Zasoby” (dokumentacja, szkolenia, FAQ, nowości, galeria)
// i „Kontakt” jako przycisk.
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const t = useTranslations("HeaderLinks")
  const locale = useLocale()
  const pathname = usePathname() ?? ""

  const isActive = (href: string) => {
    const target = localizeHref(href, locale)
    return pathname === target || pathname.startsWith(`${target}/`)
  }

  const iconClasses = "text-xl text-default-500 pointer-events-none flex-shrink-0"
  const contactHref = localizeHref(headerContactLink.href, locale)

  return (
    <SessionProvider>
      <Navbar
        isBordered
        maxWidth="xl"
        isMenuOpen={isMenuOpen}
        onMenuOpenChange={setIsMenuOpen}
        className="navbar !border-border sticky top-0 border-b xl:px-0"
      >
        <NavbarContent className="min-[1024px]:hidden" justify="start">
          <NavbarMenuToggle
            aria-label={isMenuOpen ? t("menuClose") : t("menuOpen")}
            srOnlyText={isMenuOpen ? t("menuClose") : t("menuOpen")}
          />
        </NavbarContent>
        <NavbarContent className="gap-4" justify="start">
          <li className="text-medium box-border flex grow basis-0 flex-row flex-nowrap items-center justify-start whitespace-nowrap bg-transparent no-underline">
            <Link
              href={localizeHref("/", locale)}
              className="flex items-center gap-2 font-bold text-inherit"
              aria-label="OmniMES"
            >
              <Image
                src={Logo.src}
                alt=""
                width={40}
                height={40}
                style={{ width: "40px", height: "40px" }}
              />
              <span className="hidden min-[1180px]:inline">OmniMES</span>
            </Link>
          </li>
        </NavbarContent>

        <NavbarContent justify="center" className="hidden gap-5 min-[1024px]:flex">
          {headerProductLinks.map((p) => (
            <NavbarItem key={p.href} isActive={isActive(p.href)}>
              <Link
                href={localizeHref(p.href, locale)}
                color="foreground"
                title={t(p.aria ?? p.title)}
                aria-label={t(p.aria ?? p.title)}
                className="flex flex-col items-start leading-tight"
              >
                <span
                  className={`whitespace-nowrap font-semibold ${
                    isActive(p.href) ? "text-[#7c3aed] dark:text-[#c4a7ff]" : ""
                  }`}
                >
                  {t(p.title)}
                </span>
                <span className="text-tiny text-default-500 font-medium uppercase tracking-wider">
                  {t(p.sub)}
                </span>
              </Link>
            </NavbarItem>
          ))}

          <li aria-hidden="true" className="bg-default-200 h-8 w-px" />

          {headerNavLinks
            .filter((link) => link.href !== "/")
            .map((link) => (
              <NavbarItem key={link.title} isActive={isActive(link.href)}>
                <Link
                  href={localizeHref(link.href, locale)}
                  color="foreground"
                  className={`whitespace-nowrap ${
                    isActive(link.href) ? "font-semibold text-[#7c3aed] dark:text-[#c4a7ff]" : ""
                  }`}
                >
                  {t(link.title)}
                </Link>
              </NavbarItem>
            ))}

          {/* Menu „Zasoby” */}
          <Dropdown
            type="menu"
            backdrop="blur"
            showArrow
            classNames={{
              base: "before:bg-default-200",
              content:
                "py-1 px-1 border border-default-200 bg-gradient-to-br from-white to-default-200 dark:from-default-50 dark:to-black",
            }}
            shouldBlockScroll={false}
            closeOnSelect
          >
            <NavbarItem>
              <DropdownTrigger>
                <Button
                  disableRipple
                  className="text-medium box-border list-none whitespace-nowrap bg-transparent p-0 data-[hover=true]:bg-transparent data-[active=true]:font-semibold"
                  endContent={<LuChevronDown />}
                  aria-label={t("resourcesAria")}
                  title={t("resourcesAria")}
                >
                  {t("resources")}
                </Button>
              </DropdownTrigger>
            </NavbarItem>
            <DropdownMenu
              key="resourcesDropDown"
              aria-label={t("resources")}
              className="w-[min(460px,90vw)]"
              itemClasses={{ base: "gap-4" }}
              variant="faded"
            >
              {headerResources.map((section, i) => (
                <DropdownSection
                  key={section.title}
                  title={t(section.title)}
                  showDivider={i < headerResources.length - 1}
                >
                  {section.items.map((item) => (
                    <DropdownItem
                      key={item.title}
                      href={localizeHref(resolveResourceHref(item, locale), locale)}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      description={t(item.desc)}
                      startContent={
                        <item.icon size={25} color={item.color} className={iconClasses} />
                      }
                      classNames={{
                        base: "gap-4",
                        description: "text-wrap text-gray-500 whitespace-normal",
                      }}
                    >
                      {t(item.title)}
                    </DropdownItem>
                  ))}
                </DropdownSection>
              ))}
            </DropdownMenu>
          </Dropdown>

          <NavbarItem>
            <Link
              href={contactHref}
              className="whitespace-nowrap rounded-full bg-gradient-to-tr from-[#FF1CF7] to-[#b249f8] px-5 py-2 font-semibold text-white shadow-md transition-transform hover:scale-105"
            >
              {t(headerContactLink.title)}
            </Link>
          </NavbarItem>
        </NavbarContent>

        <NavbarContent justify="end" className="items-center justify-center gap-2">
          <li className="flex items-center justify-center">
            <LocaleSwitcher />
          </li>
          <li className="flex items-center justify-center">
            <UserAccountNavClient />
          </li>
          <Notification />
          <li className="flex items-center justify-center">
            <SearchButton />
          </li>
          <li className="flex items-center justify-center">
            <ThemeSwitch />
          </li>
        </NavbarContent>

        <NavbarMenu>
          {headerProductLinks.map((p) => (
            <NavbarMenuItem key={p.href}>
              <Link
                href={localizeHref(p.href, locale)}
                color="foreground"
                size="lg"
                className="flex flex-col items-start leading-tight"
                onPress={() => setIsMenuOpen(false)}
              >
                <span className="font-semibold">{t(p.title)}</span>
                <span className="text-tiny text-default-500 uppercase tracking-wider">
                  {t(p.sub)}
                </span>
              </Link>
            </NavbarMenuItem>
          ))}
          <Divider />
          {headerNavLinks.map((link) => (
            <NavbarMenuItem key={link.title}>
              <Link
                href={localizeHref(link.href, locale)}
                color="foreground"
                size="lg"
                onPress={() => setIsMenuOpen(false)}
              >
                {t(link.title)}
              </Link>
            </NavbarMenuItem>
          ))}
          <NavbarMenuItem>
            <Link
              href={contactHref}
              size="lg"
              className="font-semibold text-[#7c3aed] dark:text-[#c4a7ff]"
              onPress={() => setIsMenuOpen(false)}
            >
              {t(headerContactLink.title)}
            </Link>
          </NavbarMenuItem>
          {headerResources.map((section) => (
            <div key={section.title} className="flex flex-col gap-2">
              <Divider />
              <p className="text-tiny text-default-500 font-semibold uppercase tracking-wider">
                {t(section.title)}
              </p>
              {section.items.map((item) => (
                <NavbarMenuItem key={item.title}>
                  <Link
                    href={localizeHref(resolveResourceHref(item, locale), locale)}
                    color="foreground"
                    size="lg"
                    isExternal={item.external}
                    showAnchorIcon={item.external}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="gap-3"
                  >
                    <item.icon size={20} color={item.color} />
                    {t(item.title)}
                  </Link>
                </NavbarMenuItem>
              ))}
            </div>
          ))}
        </NavbarMenu>
      </Navbar>
    </SessionProvider>
  )
}
