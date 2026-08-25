import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  if (process.env.NODE_ENV === 'production') {
    console.error('Este seed de exemplos não deve ser executado em produção.')
    process.exit(1)
  }

  const escritorio = await prisma.escritorio.findFirst({ where: { email: 'demo@escritorio.com' } })
  if (!escritorio) { console.error('Escritório demo não encontrado. Rode o seed principal primeiro.'); return }

  const hoje = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })

  const exemplos = [
    // ─── EXEMPLO 1: TRABALHISTA COMPLETO ───
    {
      form: {
        nome: 'Marcos Antônio Silveira',
        cpf: '000.000.000-00',
        email: 'exemplo@teste.invalid',
        telefone: '(00) 00000-0000',
        tipoCaso: 'trabalhista',
        escritorioId: escritorio.id,
        dadosExtra: '{}',
        status: 'concluido',
        descricao: `Qual o nome da empresa que trabalhava e o endereço?\n→ Transportadora Norte Sul Ltda., Av. das Indústrias, 4.500, Galpão 12, Guarulhos - SP, CEP 07252-000\n\nQual era o seu cargo?\n→ Motorista de Cargas\n\nData de admissão:\n→ 2019-08-12\n\nÚltimo dia de trabalho:\n→ 2024-03-30\n\nSalário:\n→ R$ 3.800,00\n\nHorário de trabalho:\n→ Segunda a sábado, das 06h às 20h, com apenas 30 minutos de intervalo\n\nFazia horas extras?\n→ Sim. Cerca de 4h por dia, sem receber nenhuma hora extra.\n\nTrabalhou em feriados?\n→ Sim, todos os feriados, sem receber em dobro.\n\nAdicionais noturnos?\n→ Frequentemente saía após as 22h sem receber adicional noturno.\n\nMotivo do desligamento:\n→ Pediu demissão pois a empresa atrasava o salário há 3 meses consecutivos e não recolhia o FGTS há mais de 1 ano.`,
      },
      peticao: {
        tokensUsados: 18420,
        modeloUsado: 'claude-sonnet-4-6',
        conteudo: `EXCELENTÍSSIMO(A) SENHOR(A) DOUTOR(A) JUIZ(A) DO TRABALHO DA __ª VARA DO TRABALHO DE GUARULHOS - SP

MARCOS ANTÔNIO SILVEIRA, brasileiro, solteiro, motorista de cargas, inscrito no CPF/MF sob nº 000.000.000-00, residente e domiciliado em Guarulhos - SP, por intermédio de seus