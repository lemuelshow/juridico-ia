const requiredEnvVars = [
  "DATABASE_URL",
  "NEXTAUTH_SECRET",
  "NEXTAUTH_URL",
  "ANTHROPIC_API_KEY",
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_USER",
  "SMTP_PASSWORD",
  "SMTP_FROM",
] as const;

type RequiredEnvVar = (typeof requiredEnvVars)[number];

function validateEnv(): Record<RequiredEnvVar, string> {
  const ausentes: string[] = [];

  for (const variavel of requiredEnvVars) {
    const valor = process.env[variavel];
    if (!valor || valor.trim() === "") {
      ausentes.push(variavel);
    }
  }

  if (ausentes.length > 0) {
    throw new Error(
      `Variáveis de ambiente obrigatórias não configuradas: ${ausentes.join(", ")}. ` +
        `Verifique o arquivo .env e certifique-se de que todas as variáveis necessárias estão definidas.`
    );
  }

  return requiredEnvVars.reduce(
    (acc, variavel) => {
      acc[variavel] = process.env[variavel] as string;
      return acc;
    },
    {} as Record<RequiredEnvVar, string>
  );
}

export const env = validateEnv();