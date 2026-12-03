import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext(null)

const DEMO_SESSION = {
  user: {
    id: 'demo-user-kemenag',
    email: 'demo@kemenag.go.id',
    user_metadata: {
      full_name: 'Pengawas Kemenag / Tamu',
      nip: '19850101 201001 1 001',
      role: 'demo',
    },
  },
}

function checkIsDemo(sess) {
  return Boolean(
    sess?.user &&
    (sess.user.user_metadata?.role === 'demo' || sess.user.id === 'demo-user-kemenag')
  )
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(undefined) // undefined = loading
  const [profileOverride, setProfileOverride] = useState(null)

  useEffect(() => {
    const inDemoMode = localStorage.getItem('is_demo_mode') === 'true'
    if (inDemoMode) {
      setSession(DEMO_SESSION)
    } else {
      // Get initial session
      supabase.auth.getSession().then(({ data: { session: initSession } }) => {
        setSession(initSession)
      })
    }

    // Always listen for auth changes so signing out of demo mode and
    // logging into a real account updates session without requiring refresh.
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (localStorage.getItem('is_demo_mode') === 'true') {
        setSession(DEMO_SESSION)
      } else {
        setSession(nextSession)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  // Derive isDemo and profile synchronously from session (no race condition)
  const isDemo = useMemo(() => checkIsDemo(session), [session])

  const profile = useMemo(() => {
    if (!session?.user) return null
    const meta = session.user.user_metadata
    const base = {
      id:     session.user.id,
      email:  session.user.email,
      name:   meta?.full_name || meta?.name || session.user.email?.split('@')[0] || 'Guru',
      nip:    meta?.nip || '',
      isDemo,
    }
    if (profileOverride && profileOverride.id === session.user.id) {
      return { ...base, ...profileOverride }
    }
    return base
  }, [session, isDemo, profileOverride])

  const signIn = async (email, password) => {
    // Demo credentials shortcut
    if (email.toLowerCase().startsWith('demo') && password === 'demo') {
      return loginAsDemo()
    }
    localStorage.removeItem('is_demo_mode')
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (!error && data?.session) {
      setSession(data.session)
    }
    return { data, error }
  }

  const loginAsDemo = () => {
    localStorage.setItem('is_demo_mode', 'true')
    setProfileOverride(null)
    setSession(DEMO_SESSION)
    return { data: DEMO_SESSION, error: null, isDemo: true }
  }

  const signOut = async () => {
    localStorage.removeItem('is_demo_mode')
    setSession(null)
    setProfileOverride(null)
    try {
      await supabase.auth.signOut()
    } catch {
      // ignore
    }
  }

  /**
   * Update the logged-in user's display name and NIP.
   */
  const updateProfile = async ({ name, nip }) => {
    if (isDemo) {
      setProfileOverride({ id: session?.user?.id, name, nip: nip ?? '' })
      return { data: { name, nip } }
    }
    const { data, error } = await supabase.auth.updateUser({
      data: {
        full_name: name,
        nip: nip ?? '',
      },
    })
    if (error) return { error }
    setProfileOverride({ id: session?.user?.id, name, nip: nip ?? '' })
    return { data }
  }

  const isLoading = session === undefined

  return (
    <AuthContext.Provider
      value={{
        session,
        profile,
        isLoading,
        isDemo,
        signIn,
        loginAsDemo,
        signOut,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
