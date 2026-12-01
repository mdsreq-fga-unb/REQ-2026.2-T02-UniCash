import { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';

import { CampoDinheiro } from '@/components/receitas/CampoDinheiro';

function Exemplo({ inicial = '' }: { inicial?: string }) {
  const [valor, setValor] = useState(inicial);
  return <CampoDinheiro rotulo="Valor" prefixo="R$" value={valor} onChangeText={setValor} atalhos={[10, 50, 100]} />;
}

describe('CampoDinheiro: atalhos de valor', () => {
  it('soma valores redondos ao valor atual', async () => {
    await render(<Exemplo />);
    await fireEvent.press(screen.getByRole('button', { name: 'Somar 50 reais' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Somar 50 reais' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Somar 10 reais' }));
    expect(screen.getByLabelText('Valor').props.value).toBe('110,00');
  });

  it('agrupa milhares e soma a partir do que já foi digitado', async () => {
    await render(<Exemplo inicial="950,25" />);
    await fireEvent.press(screen.getByRole('button', { name: 'Somar 100 reais' }));
    expect(screen.getByLabelText('Valor').props.value).toBe('1.050,25');
  });

  it('"Zerar" só aparece com valor e volta para zero', async () => {
    await render(<Exemplo />);
    expect(screen.queryByRole('button', { name: 'Zerar valor' })).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: 'Somar 10 reais' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Zerar valor' }));
    expect(screen.getByLabelText('Valor').props.value).toBe('0,00');
  });
});
