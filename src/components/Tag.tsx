import { tagLabel } from "@/data/tagLabels"
import { useLocale } from "next-intl"

import Link from "@/components/LocaleLink"
import { tagSlug } from "@/lib/tagSlug"

interface Props {
  text: string
}

const Tag = ({ text }: Props) => {
  const locale = useLocale()
  return (
    <Link
      href={`/tags/${tagSlug(text)}`}
      className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400 mr-3 text-sm font-medium uppercase"
    >
      {tagLabel(text, locale)}
    </Link>
  )
}

export default Tag
