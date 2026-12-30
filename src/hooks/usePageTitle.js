import { useEffect } from 'react'

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Visit Jimma` : 'Visit Jimma, southwestern Ethiopia'
  }, [title])
}
