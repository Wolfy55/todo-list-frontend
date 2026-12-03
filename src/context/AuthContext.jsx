
import { useEffect, useState } from 'react'
import { registrarAoSessaoInvalida } from '../services/httpClient'
import { usuarioService } from '../services/userService'
import { lerToken, persistirToken } from './authStorage'
import { AuthContext } from './authContext'

function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let cancel = false

        registrarAoSessaoInvalida(() => {
            persistirToken(null)
            setUser(null)
        })

        async function hydrate() {
            if (!lerToken()) return

            try {
                const account = await usuarioService.buscarContaAtual()

                if (!cancel) {
                    setUser(account)
                }
            } catch {
                persistirToken(null)
            }
        }

        hydrate().finally(() => {
            if (!cancel) setLoading(false)
        })

        return () => {
            cancel = true
        }
    }, [])

function openSession(session) {
    persistirToken(session.accessToken)
    setUser(session.user)
    return session.user
}

async function login(email, password) {
    const session = await usuarioService.verificarCredenciais(email, password)

    console.log('Resposta do login:', {
        recebeuSessao: Boolean(session),
        campos: session ? Object.keys(session) : [],
        temAccessToken: Boolean(session?.access_token),
        temAccessTokenCamelCase: Boolean(session?.accessToken),
    })

    if (!session) {
        return null
    }

    return openSession(session)
}
    function logout() {
        setUser(null)
        persistirToken(null)
    }

    async function register(data) {
        await usuarioService.criar(data)
        return login(data.email, data.senha)
    }

    const value = {
        user,
        authenticated: !!user,
        loading,
        login,
        logout,
        register
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export { AuthProvider }
