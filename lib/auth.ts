import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider       from 'next-auth/providers/credentials';
import bcrypt                    from 'bcryptjs';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email:    { label: 'Email',    type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        // Only the configured admin email is allowed
        if (credentials.email !== process.env.ADMIN_EMAIL) return null;

        const hash = process.env.ADMIN_PASSWORD_HASH;
        if (!hash) {
          console.error('[auth] ADMIN_PASSWORD_HASH is not set');
          return null;
        }

        // timingSafe comparison via bcrypt — prevents timing attacks
        const valid = await bcrypt.compare(credentials.password, hash);
        if (!valid) return null;

        return { id: 'admin', email: credentials.email, name: 'Admin' };
      },
    }),
  ],
  callbacks: {
    async session({ session }) {
      return session;
    },
  },
  pages: {
    signIn: '/admin/login',
    error:  '/admin/login',
  },
  session: {
    strategy: 'jwt',
    maxAge:   8 * 60 * 60, // 8 hours
  },
};
