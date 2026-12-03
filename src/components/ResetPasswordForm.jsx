import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useSearchParams } from 'react-router-dom'
import { z } from 'zod'

import { Button } from './Button'
import { Card } from './Card'
import { Input } from './Input'

import { usuarioService } from '../services/userService'

import styles from '../styles/components/PasswordRecoveryForm.module.css'


const schema = z
    .object({
        newPassword: z.string().min(6, 'A senha precisa ter pelo menos 6 caracteres.'),
        confirmPassword: z.string().min(1, 'Confirme a nova senha.'),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
        message: 'As senhas não conferem.',
        path: ['confirmPassword'],
    })


function ResetPasswordForm() {
    const [searchParams] = useSearchParams()
    const token = searchParams.get('token')

    const [message, setMessage] = useState(null)
    const [generalError, setGeneralError] = useState(null)

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(schema),
    })

    async function onSubmit({ newPassword }) {
        setGeneralError(null)

        try {
            const response = await usuarioService.redefinirSenha(
                token,
                newPassword,
            )

            setMessage(response.mensagem)
        } catch (error) {
            setGeneralError(error.message)
        }
    }

    if (!token) {
        return (
            <Card className={styles.card}>
                <h1 className={styles.titulo}>Link incompleto</h1>

                <p className={styles.mensagem}>
                    Abra o link exatamente como chegou no e-mail, ou peça um novo.
                </p>

                <Link to="/recuperar-senha" className={styles.link}>
                    Pedir um novo link
                </Link>
            </Card>
        )
    }

    if (message) {
        return (
            <Card className={styles.card}>
                <h1 className={styles.titulo}>Senha alterada</h1>

                <p className={styles.mensagem}>{message}</p>

                <Link to="/login" className={styles.link}>
                    Ir para o login
                </Link>
            </Card>
        )
    }

    return (
        <Card className={styles.card}>
            <h1 className={styles.titulo}>Criar nova senha</h1>

            <p className={styles.mensagem}>
                Escolha uma senha com pelo menos 6 caracteres.
            </p>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className={styles.formulario}
                noValidate
            >
                <Input
                    label="Nova senha"
                    id="novaSenha"
                    type="password"
                    placeholder="••••••••"
                    autoComplete="new-password"
                    error={errors.newPassword?.message}
                    {...register('newPassword')}
                />

                <Input
                    label="Confirmar nova senha"
                    id="confirmarSenha"
                    type="password"
                    placeholder="••••••••"
                    autoComplete="new-password"
                    error={errors.confirmPassword?.message}
                    {...register('confirmPassword')}
                />

                {generalError && (
                    <p role="alert" className={styles.erroGeral}>
                        {generalError}
                    </p>
                )}

                <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Salvando...' : 'Salvar nova senha'}
                </Button>
            </form>

            <p className={styles.rodape}>
                <Link to="/recuperar-senha">Pedir um novo link</Link>
            </p>
        </Card>
    )
}

export { ResetPasswordForm }