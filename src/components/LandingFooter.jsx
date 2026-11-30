import { Link } from 'react-router-dom';
import styles from '../styles/components/LandingFooter.module.css'
function LandingFooter(){
    return(
        <footer className={styles.footer}>
            <span className={styles.marca}>ToDo-List</span>
            <nav className={styles.nav}>
                <Link to='/' className={styles.link}>Inicio</Link>
                <Link to='/about' className={styles.link}>Sobre</Link>
                <Link to='/register' className={styles.link}>Cadastro</Link>
                <Link to='/login' className={styles.link}>Login</Link>
            </nav>
            <p className={styles.copyright}>Desenvolvido por Gabriel O. Freitas - Projeto de estudo SenacTec</p>
        </footer>
    );
}export {LandingFooter}