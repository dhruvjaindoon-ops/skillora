import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { getCourse, lessonsOf } from './data'

const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)

const read = (k, fb) => {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb } catch { return fb }
}
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* storage unavailable */ } }

export function StoreProvider({ children }) {
  const [user, setUser] = useState(() => read('skillora_user', null))
  const [enrolled, setEnrolled] = useState(() => read('skillora_enrolled', []))
  const [progress, setProgress] = useState(() => read('skillora_progress', {}))

  useEffect(() => write('skillora_user', user), [user])
  useEffect(() => write('skillora_enrolled', enrolled), [enrolled])
  useEffect(() => write('skillora_progress', progress), [progress])

  const login = useCallback((u) => setUser(u), [])
  const logout = useCallback(() => setUser(null), [])
  const enroll = useCallback((id) => setEnrolled((e) => (e.includes(id) ? e : [...e, id])), [])
  const toggleLesson = useCallback((cid, key) =>
    setProgress((p) => {
      const done = p[cid] || []
      return { ...p, [cid]: done.includes(key) ? done.filter((k) => k !== key) : [...done, key] }
    }), [])
  const percent = (cid) => {
    const c = getCourse(cid)
    return c ? Math.round(((progress[cid] || []).length / lessonsOf(c).length) * 100) : 0
  }

  return (
    <Ctx.Provider value={{ user, login, logout, enrolled, enroll, progress, toggleLesson, percent }}>
      {children}
    </Ctx.Provider>
  )
}
