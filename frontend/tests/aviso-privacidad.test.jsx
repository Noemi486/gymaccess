import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AvisoPrivacidad from '../src/pages/AvisoPrivacidad.jsx';

// GAGP-29: aviso de privacidad integral, público y enlazado desde el consentimiento facial.
describe('Aviso de privacidad', () => {
  function pintar() {
    render(
      <MemoryRouter>
        <AvisoPrivacidad />
      </MemoryRouter>,
    );
  }

  it('muestra el título y las secciones obligatorias', () => {
    pintar();
    expect(screen.getByRole('heading', { level: 1, name: 'Aviso de privacidad integral' })).toBeInTheDocument();
    for (const seccion of ['1. Responsable', '2. Datos que recabamos', '3. Para qué usamos tus datos',
      '4. Dato biométrico y consentimiento expreso', '6. Derechos ARCO']) {
      expect(screen.getByRole('heading', { level: 2, name: seccion })).toBeInTheDocument();
    }
  });

  it('aclara que no se guardan fotografías y que el reconocimiento es opcional', () => {
    pintar();
    const seccion = screen.getByRole('article');
    expect(within(seccion).getByText(/No se guarda ninguna fotografía/)).toBeInTheDocument();
    expect(within(seccion).getByText('opcional')).toBeInTheDocument();
  });
});
