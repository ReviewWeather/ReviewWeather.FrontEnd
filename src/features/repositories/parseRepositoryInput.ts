import type { AddRepositoryRequest } from './types'

// GitHub's own rules: owners are 1-39 letters, digits or hyphens; repo names allow . _ - as well.
const OWNER = '[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})'
const REPO = '[A-Za-z0-9._-]{1,100}'

const SHORT_FORM = new RegExp(`^(${OWNER})/(${REPO})$`)
const URL_FORM = new RegExp(`^(?:https?://)?(?:www\\.)?github\\.com/(${OWNER})/(${REPO})(?:[/?#].*)?$`, 'i')

/**
 * Accepts what people usually paste:
 *   "Drexysw/HouseRentingSystem"
 *   "https://github.com/Drexysw/HouseRentingSystem"
 *   "github.com/Drexysw/HouseRentingSystem.git"
 *   "https://github.com/Drexysw/HouseRentingSystem/pulls"
 * Returns null when the text isn't a repository reference.
 */
export function parseRepositoryInput(input: string): AddRepositoryRequest | null {
  const text = input.trim()
  const match = SHORT_FORM.exec(text) ?? URL_FORM.exec(text)

  const owner = match?.[1]
  const name = match?.[2]?.replace(/\.git$/i, '')

  if (!owner || !name || name === '.' || name === '..') {
    return null
  }

  return { owner, name }
}
