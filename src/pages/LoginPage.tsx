import { Auth } from '@supabase/auth-ui-react'
import { ThemeSupa } from '@supabase/auth-ui-shared'
import { supabase } from '@/integrations/supabase/client'
import { useNavigate } from 'react-router-dom'
import { useSession } from '@/contexts/SessionContext'
import { useEffect } from 'react'

const LoginPage = () => {
  const navigate = useNavigate()
  const { session } = useSession()

  useEffect(() => {
    if (session) {
      navigate('/')
    }
  }, [session, navigate])

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-center text-eu-blue">GrantBuilder</h1>
        <Auth
          supabaseClient={supabase}
          appearance={{ theme: ThemeSupa }}
          providers={[]}
          theme="light"
        />
      </div>
    </div>
  )
}

export default LoginPage