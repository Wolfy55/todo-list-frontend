import { AppRoutes } from './routes/appRoutes';
import { AuthProvider } from './context/AuthContext.jsx';

function App() {
  return (
    <AuthProvider>
     <AppRoutes />
    </AuthProvider>
  )
}
export default App