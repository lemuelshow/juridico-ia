import '../../../lib/env'
import NextAuth from 'next-auth'
import { portalAuthOptions } from '@/lib/auth-portal'

const handler = NextAuth(portalAuthOptions)
export { handler as GET, handler as POST }