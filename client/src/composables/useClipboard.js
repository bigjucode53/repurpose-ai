import { useToast } from './useToast'

export function useClipboard() {
  const { showToast } = useToast()

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text)
      showToast('Copie dans le presse-papier !', 'success')
      return true
    } catch {
      showToast('Erreur lors de la copie', 'error')
      return false
    }
  }

  return { copy }
}
