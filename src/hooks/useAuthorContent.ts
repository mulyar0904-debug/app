import { useCallback, useEffect, useState } from 'react'

export type Annotation = {
  pinyin: string
  translation: string
}

export type NotebookWord = {
  id: string
  word: string
  pinyin: string
  translation: string
}

export type RuleKind = 'new' | 'review'

export type RuleHighlight = {
  id: string
  text: string
  kind: RuleKind
  note: string
  marker?: string
}

type AuthorContent = {
  vocabularyRussian: Record<number, string>
  annotations: Record<string, Annotation>
  notebookWords: NotebookWord[]
  rules: RuleHighlight[]
  authorMode: boolean
  showPinyin: boolean
  showTranslation: boolean
}

const STORAGE_KEY = 'developing-chinese-author-content-v1'
const emptyContent: AuthorContent = {
  vocabularyRussian: {},
  annotations: {},
  notebookWords: [],
  rules: [],
  authorMode: false,
  showPinyin: true,
  showTranslation: true,
}

function loadContent(): AuthorContent {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') as Partial<AuthorContent>
    return {
      ...emptyContent,
      ...stored,
      vocabularyRussian: stored.vocabularyRussian || {},
      annotations: stored.annotations || {},
      notebookWords: stored.notebookWords || [],
      rules: stored.rules || [],
    }
  } catch {
    return emptyContent
  }
}

export default function useAuthorContent() {
  const [content, setContent] = useState<AuthorContent>(loadContent)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content))
    } catch {
      // Editing remains available for the current session if storage is blocked.
    }
  }, [content])

  const updateVocabularyRussian = useCallback((id: number, value: string) => {
    setContent((current) => ({
      ...current,
      vocabularyRussian: { ...current.vocabularyRussian, [id]: value },
    }))
  }, [])

  const updateAnnotation = useCallback((id: string, field: keyof Annotation, value: string) => {
    setContent((current) => ({
      ...current,
      annotations: {
        ...current.annotations,
        [id]: {
          pinyin: current.annotations[id]?.pinyin || '',
          translation: current.annotations[id]?.translation || '',
          [field]: value,
        },
      },
    }))
  }, [])

  const addNotebookWord = useCallback((word: Omit<NotebookWord, 'id'>) => {
    setContent((current) => ({
      ...current,
      notebookWords: [...current.notebookWords, { ...word, id: crypto.randomUUID() }],
    }))
  }, [])

  const removeNotebookWord = useCallback((id: string) => {
    setContent((current) => ({
      ...current,
      notebookWords: current.notebookWords.filter((word) => word.id !== id),
    }))
  }, [])

  const addRule = useCallback((rule: Omit<RuleHighlight, 'id'>) => {
    setContent((current) => ({
      ...current,
      rules: [...current.rules, { ...rule, id: crypto.randomUUID() }],
    }))
  }, [])

  const removeRule = useCallback((id: string) => {
    setContent((current) => ({
      ...current,
      rules: current.rules.filter((rule) => rule.id !== id),
    }))
  }, [])

  const setAuthorMode = useCallback((value: boolean) => {
    setContent((current) => ({ ...current, authorMode: value }))
  }, [])

  const setShowPinyin = useCallback((value: boolean) => {
    setContent((current) => ({ ...current, showPinyin: value }))
  }, [])

  const setShowTranslation = useCallback((value: boolean) => {
    setContent((current) => ({ ...current, showTranslation: value }))
  }, [])

  return {
    ...content,
    updateVocabularyRussian,
    updateAnnotation,
    addNotebookWord,
    removeNotebookWord,
    addRule,
    removeRule,
    setAuthorMode,
    setShowPinyin,
    setShowTranslation,
  }
}
