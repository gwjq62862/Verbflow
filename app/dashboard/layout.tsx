
import { auth } from '@/lib/auth/server';
import { redirect } from 'next/navigation';

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { data: session } = await auth.getSession();

    if (session?.user?.role !== 'admin') {
        redirect('/dashboard');
    }

    return <>{children}</>;
}
