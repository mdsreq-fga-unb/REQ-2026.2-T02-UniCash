import { mascararData } from '@/features/receitas/dates';
import { Campo } from './Campo';
import type { CampoDataProps } from './CampoData';

export function CampoData({ mesReferencia, onChangeText, rotulo, value, compacto, erro, abaixo, editable, testID }: CampoDataProps) {
  return (
    <Campo
      rotulo={rotulo}
      value={value}
      compacto={compacto}
      erro={erro}
      abaixo={abaixo}
      editable={editable}
      testID={testID}
      placeholder={mesReferencia ? 'AAAA-MM' : 'DD/MM/AAAA'}
      keyboardType="number-pad"
      onChangeText={(texto) => onChangeText(mesReferencia
        ? texto.replace(/\D/g, '').slice(0, 6).replace(/^(\d{4})(\d)/, '$1-$2')
        : mascararData(texto))}
    />
  );
}
