export const platforms = {
  linkedin: {
    key: 'linkedin',
    label: 'LinkedIn',
    icon: '💼',
    color: 'bg-blue-700',
    textColor: 'text-blue-700',
    borderColor: 'border-blue-700',
    bgLight: 'bg-blue-50',
    maxLength: 3000,
    description: 'Post professionnel avec hashtags'
  },
  instagram: {
    key: 'instagram',
    label: 'Instagram',
    icon: '📸',
    color: 'bg-pink-500',
    textColor: 'text-pink-500',
    borderColor: 'border-pink-500',
    bgLight: 'bg-pink-50',
    maxLength: 2200,
    description: 'Caption avec emojis et hashtags'
  },
  twitter: {
    key: 'twitter',
    label: 'Twitter / X',
    icon: '🐦',
    color: 'bg-sky-500',
    textColor: 'text-sky-500',
    borderColor: 'border-sky-500',
    bgLight: 'bg-sky-50',
    maxLength: 280,
    description: 'Tweet percutant avec hashtags'
  },
  facebook: {
    key: 'facebook',
    label: 'Facebook',
    icon: '👥',
    color: 'bg-blue-600',
    textColor: 'text-blue-600',
    borderColor: 'border-blue-600',
    bgLight: 'bg-blue-50',
    maxLength: 5000,
    description: 'Post engageant avec call-to-action'
  },
  newsletter: {
    key: 'newsletter',
    label: 'Newsletter',
    icon: '📧',
    color: 'bg-emerald-600',
    textColor: 'text-emerald-600',
    borderColor: 'border-emerald-600',
    bgLight: 'bg-emerald-50',
    maxLength: 10000,
    description: 'Email structuré avec objet et corps'
  },
  tiktok: {
    key: 'tiktok',
    label: 'TikTok',
    icon: '🎵',
    color: 'bg-gray-900',
    textColor: 'text-gray-900',
    borderColor: 'border-gray-900',
    bgLight: 'bg-gray-50',
    maxLength: 2200,
    description: 'Script vidéo courte avec hooks'
  }
}

export const platformList = Object.values(platforms)
export const platformKeys = Object.keys(platforms)
