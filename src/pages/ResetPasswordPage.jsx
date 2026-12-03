import { ResetPasswordForm } from '../components/ResetPasswordForm'

import styles from '../styles/pages/RecuperarSenhaPage.module.css'


function ResetPasswordPage() {
    return (
        <div className={styles.wrapper}>
            <ResetPasswordForm />
        </div>
    )
}

export { ResetPasswordPage }