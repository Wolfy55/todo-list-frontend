
import { ErroHttp, requisicao } from './httpClient'

async function verificarCredenciais(email, senha) {
    try {
        return await requisicao('/users/login', {
            metodo: 'POST',
            corpo: { email, password: senha }
        })
    } catch (erro) {
        if (erro instanceof ErroHttp && erro.status === 401) {
            return null
        }
        throw erro
    }
}

async function criar({ nome, email, senha }) {
    return requisicao('/users', {
        metodo: 'POST',
        corpo: {
            name: nome,
            email,
            password: senha
        }
    })
}

async function buscarContaAtual() {
    return requisicao('/users/me')
}

async function requestReset(email) {
    return requisicao('/users/esqueci-senha', {
        metodo: 'POST',
        corpo: { email }
    })
}

async function resetPassword(token, newPassword) {
    return requisicao('/users/redefinir-senha', {
        metodo: 'POST',
        corpo: {
            token,
            new_password: newPassword
        }
    })
}

const usuarioService = {
    verificarCredenciais,
    criar,
    buscarContaAtual,
    requestReset,
    resetPassword
}

export { usuarioService }