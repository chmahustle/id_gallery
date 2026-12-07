import { featureFlags } from '../../data/featureFlags'
import { showrooms } from '../../data/showrooms'

/**
 * Блок «Шоурумы» на главной — при включённом флаге и хотя бы одном шоуруме
 * в списке (как и сама страница «Шоурумы»). Текст и фото блока свои,
 * поэтому адрес и часы шоурума для него не нужны.
 */
export function hasShowrooms(): boolean {
  return featureFlags.showShowrooms && showrooms.length > 0
}
