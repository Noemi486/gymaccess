import { Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { ToastProvider } from './components/ui/Toast.jsx';
import Layout from './components/ui/Layout.jsx';
import RutaProtegida from './components/RutaProtegida.jsx';
import ClienteDetalle from './pages/ClienteDetalle.jsx';
import ClienteForm from './pages/ClienteForm.jsx';
import Accesos from './pages/Accesos.jsx';
import Adeudos from './pages/Adeudos.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Pagos from './pages/Pagos.jsx';
import Clientes from './pages/Clientes.jsx';
import EstacionAcceso from './pages/EstacionAcceso.jsx';
import Inicio from './pages/Inicio.jsx';
import Login from './pages/Login.jsx';
import AvisoPrivacidad from './pages/AvisoPrivacidad.jsx';
import NoEncontrado from './pages/NoEncontrado.jsx';
import SinPermiso from './pages/SinPermiso.jsx';
import TiposMembresia from './pages/TiposMembresia.jsx';
import MiPerfil from './pages/MiPerfil.jsx';
import UsuarioForm from './pages/UsuarioForm.jsx';
import Usuarios from './pages/Usuarios.jsx';
import Entrenadores from './pages/Entrenadores.jsx';
import EntrenadorForm from './pages/EntrenadorForm.jsx';
import EntrenadorDetalle from './pages/EntrenadorDetalle.jsx';
import MisClientes from './pages/MisClientes.jsx';
import EntrenamientoCliente from './pages/EntrenamientoCliente.jsx';
import MiEntrenamiento from './pages/MiEntrenamiento.jsx';

const PERSONAL = ['administrador', 'recepcionista', 'entrenador'];
const ESCRITURA_CLIENTES = ['administrador', 'recepcionista'];

// Pantalla que exige ciertos roles (la seguridad real la valida siempre el backend).
function Con({ roles, children }) {
  return <RutaProtegida roles={roles}>{children}</RutaProtegida>;
}

function Rutas() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      {/* Pública: el aviso se puede leer sin iniciar sesión */}
      <Route path="/aviso-privacidad" element={<AvisoPrivacidad />} />

      {/* La estación de acceso es pantalla completa: va FUERA del Layout (sin menú ni encabezado) */}
      <Route
        path="/estacion"
        element={
          <Con roles={['administrador', 'recepcionista']}>
            <EstacionAcceso />
          </Con>
        }
      />

      {/* Todas las pantallas autenticadas comparten el mismo marco: menú lateral + barra superior */}
      <Route
        element={
          <RutaProtegida>
            <Layout />
          </RutaProtegida>
        }
      >
        <Route path="/" element={<Inicio />} />
        <Route
          path="/usuarios"
          element={
            <Con roles={['administrador']}>
              <Usuarios />
            </Con>
          }
        />
        <Route
          path="/usuarios/nuevo"
          element={
            <Con roles={['administrador']}>
              <UsuarioForm />
            </Con>
          }
        />
        <Route
          path="/usuarios/:id/editar"
          element={
            <Con roles={['administrador']}>
              <UsuarioForm />
            </Con>
          }
        />
        <Route
          path="/mi-perfil"
          element={
            <Con roles={['cliente']}>
              <MiPerfil />
            </Con>
          }
        />
        <Route
          path="/clientes"
          element={
            <Con roles={PERSONAL}>
              <Clientes />
            </Con>
          }
        />
        <Route
          path="/clientes/:id"
          element={
            <Con roles={PERSONAL}>
              <ClienteDetalle />
            </Con>
          }
        />
        <Route
          path="/clientes/nuevo"
          element={
            <Con roles={ESCRITURA_CLIENTES}>
              <ClienteForm />
            </Con>
          }
        />
        <Route
          path="/clientes/:id/editar"
          element={
            <Con roles={ESCRITURA_CLIENTES}>
              <ClienteForm />
            </Con>
          }
        />

        <Route
          path="/accesos"
          element={
            <Con roles={PERSONAL}>
              <Accesos />
            </Con>
          }
        />

        <Route
          path="/tipos-membresia"
          element={
            <Con roles={['administrador', 'recepcionista']}>
              <TiposMembresia />
            </Con>
          }
        />

        <Route
          path="/dashboard"
          element={
            <Con roles={['administrador']}>
              <Dashboard />
            </Con>
          }
        />
        <Route
          path="/pagos"
          element={
            <Con roles={['administrador', 'recepcionista']}>
              <Pagos />
            </Con>
          }
        />
        <Route
          path="/adeudos"
          element={
            <Con roles={['administrador', 'recepcionista']}>
              <Adeudos />
            </Con>
          }
        />

        <Route
          path="/entrenadores"
          element={
            <Con roles={['administrador', 'recepcionista']}>
              <Entrenadores />
            </Con>
          }
        />
        <Route
          path="/entrenadores/nuevo"
          element={
            <Con roles={['administrador']}>
              <EntrenadorForm />
            </Con>
          }
        />
        <Route
          path="/entrenadores/:id"
          element={
            <Con roles={['administrador', 'recepcionista']}>
              <EntrenadorDetalle />
            </Con>
          }
        />
        <Route
          path="/entrenadores/:id/editar"
          element={
            <Con roles={['administrador']}>
              <EntrenadorForm />
            </Con>
          }
        />
        <Route
          path="/mis-clientes"
          element={
            <Con roles={['entrenador']}>
              <MisClientes />
            </Con>
          }
        />
        <Route
          path="/mis-clientes/:id"
          element={
            <Con roles={['entrenador']}>
              <EntrenamientoCliente />
            </Con>
          }
        />
        <Route
          path="/clientes/:id/entrenamiento"
          element={
            <Con roles={['administrador']}>
              <EntrenamientoCliente />
            </Con>
          }
        />
        <Route
          path="/mi-entrenamiento"
          element={
            <Con roles={['cliente']}>
              <MiEntrenamiento />
            </Con>
          }
        />
        <Route path="/sin-permiso" element={<SinPermiso />} />
        {/* Cualquier otra dirección: con sesión muestra "No encontrado"; sin sesión lleva a /login */}
        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <Rutas />
      </AuthProvider>
    </ToastProvider>
  );
}
