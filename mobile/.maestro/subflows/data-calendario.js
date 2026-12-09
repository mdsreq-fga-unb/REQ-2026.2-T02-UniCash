// Prepara a escolha de uma data no calendário nativo do Android (CampoData abre o
// DatePickerDialog no modo calendário, que não aceita digitação).
// Entrada: DATA (DD/MM/AAAA). Saída: output.dia (sem zero à esquerda) e output.voltas
// (quantos meses voltar a partir do mês atual; negativo = avançar).
const partes = DATA.split('/');
const dia = Number(partes[0]);
const mes = Number(partes[1]);
const ano = Number(partes[2]);
const hoje = new Date();
output.dia = String(dia);
output.voltas = (hoje.getFullYear() * 12 + hoje.getMonth() + 1) - (ano * 12 + mes);
