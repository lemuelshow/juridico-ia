import { NextRequest, NextResponse } from 'next/server';

type Handler = (req: NextRequest, contexto?: unknown) => Promise<NextResponse>;

export function comTratamentoDeErro(handler: Handler): Handler {
  return async (req: NextRequest, contexto?: unknown): Promise<NextResponse> => {
    try {
      return await handler(req, contexto);
    } catch (erro) {
      // Loga apenas a mensagem e o stack, nunca o corpo da requisição ou dados do usuário
      console.error('[api-handler] Erro não tratado:', erro instanceof Error ? erro.stack : String(erro));

      return NextResponse.json(
        { error: 'Erro interno' },
        { status: 500 },
      );
    }
  };
}