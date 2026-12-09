// Datas relativas ao dia da execução, para o gráfico do UC07 (janela de 6 meses).
// Cria output.dataM0 ... output.dataM6 (dia 1 de cada mês, DD/MM/AAAA, M0 = mês atual;
// dia 1 nunca é data futura, então nenhum lançamento aparece como previsto),
// output.barraM0 ... output.barraM6 (testID da barra) e output.nomeM0 ... output.nomeM6
// (texto do seletor de mês, ex.: "Outubro/2026").
const NOMES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho',
  'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const hoje = new Date();
for (let i = 0; i <= 6; i++) {
  const d = new Date(hoje.getFullYear(), hoje.getMonth() - i, 1);
  const ano = d.getFullYear();
  const mes = d.getMonth() + 1;
  output['dataM' + i] = '01/' + (mes < 10 ? '0' + mes : '' + mes) + '/' + ano;
  output['barraM' + i] = 'barra-' + ano + '-' + mes;
  output['nomeM' + i] = NOMES[mes - 1] + '/' + ano;
}
