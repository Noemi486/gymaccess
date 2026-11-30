import { Link } from 'react-router-dom';

// Aviso de privacidad integral (GAGP-29). Página pública: se puede leer sin iniciar sesión,
// desde el inicio de sesión y desde la casilla de consentimiento del registro facial.
// Los datos entre corchetes los completa el gimnasio antes de usar el sistema con clientes reales.
export const RESPONSABLE = {
  nombre: '[Nombre o razón social del gimnasio]',
  domicilio: '[Domicilio del gimnasio]',
  correo: '[Correo de contacto para privacidad]',
};

export const FECHA_ACTUALIZACION = '30 de noviembre de 2026';

export default function AvisoPrivacidad() {
  return (
    <main className="aviso-privacidad">
      <article>
        <p className="aviso-volver">
          <Link to="/login">← Volver</Link>
        </p>
        <h1>Aviso de privacidad integral</h1>
        <p className="texto-suave">Última actualización: {FECHA_ACTUALIZACION}</p>

        <h2>1. Responsable</h2>
        <p>
          {RESPONSABLE.nombre}, con domicilio en {RESPONSABLE.domicilio}, es responsable del tratamiento de
          los datos personales que se recaban mediante el sistema GymAccess, conforme a la Ley Federal de
          Protección de Datos Personales en Posesión de los Particulares.
        </p>

        <h2>2. Datos que recabamos</h2>
        <ul>
          <li>
            <strong>Identificación y contacto:</strong> nombre, teléfono, correo electrónico y fecha de
            registro.
          </li>
          <li>
            <strong>Membresía y pagos:</strong> plan contratado, fechas de vigencia, pagos realizados y
            adeudos.
          </li>
          <li>
            <strong>Uso del gimnasio:</strong> fecha y hora de cada entrada.
          </li>
          <li>
            <strong>Entrenamiento:</strong> rutinas, objetivos y registros de progreso, cuando se asigna
            un entrenador.
          </li>
          <li>
            <strong>Dato biométrico (sensible):</strong> una representación numérica del rostro que sirve
            para reconocerte en la entrada. <strong>No se guarda ninguna fotografía</strong>; la
            representación se almacena cifrada.
          </li>
        </ul>

        <h2>3. Para qué usamos tus datos</h2>
        <p>Finalidades necesarias para el servicio:</p>
        <ul>
          <li>Registrarte como cliente y administrar tu membresía.</li>
          <li>Registrar tus pagos y avisarte de vencimientos dentro del sistema.</li>
          <li>Controlar el acceso a las instalaciones.</li>
          <li>Dar seguimiento a tu entrenamiento cuando lo solicitas.</li>
        </ul>
        <p>No usamos tus datos para publicidad ni los vendemos.</p>

        <h2>4. Dato biométrico y consentimiento expreso</h2>
        <p>
          El reconocimiento facial es <strong>opcional</strong>. Solo se registra tu rostro si das tu
          consentimiento expreso, que el personal marca en el sistema en tu presencia. Si no lo autorizas, el personal de
          recepción te da acceso revisando tu membresía en el sistema y conservas todos tus servicios. Puedes retirar
          tu consentimiento en cualquier momento; en ese caso tu registro facial se desactiva.
        </p>

        <h2>5. Transferencias</h2>
        <p>
          No compartimos tus datos con terceros, salvo cuando lo exija una autoridad competente. El sistema
          se aloja con un proveedor de servicios en la nube que solo resguarda la información y no la usa
          para fines propios.
        </p>

        <h2>6. Derechos ARCO</h2>
        <p>
          Puedes solicitar el <strong>Acceso</strong>, la <strong>Rectificación</strong>, la{' '}
          <strong>Cancelación</strong> u <strong>Oposición</strong> al tratamiento de tus datos, así como
          revocar tu consentimiento, escribiendo a {RESPONSABLE.correo} o en la recepción del gimnasio.
          Indica tu nombre, lo que solicitas y una identificación. Te responderemos en un plazo máximo de
          20 días hábiles.
        </p>

        <h2>7. Cómo protegemos tus datos</h2>
        <p>
          Contraseñas cifradas, acceso por roles (cada persona ve solo lo que le corresponde), dato
          biométrico cifrado, registro de las acciones del personal y respaldos de la información.
        </p>

        <h2>8. Cambios a este aviso</h2>
        <p>Cualquier cambio se publicará en esta misma página y en la recepción del gimnasio.</p>
      </article>
    </main>
  );
}
