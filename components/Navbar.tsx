'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import Button from './Button';
import ButtonLink from './ButtonLink';

const linkClass =
    'text-body text-muted hover:text-foreground transition-colors';

export default function Navbar() {
    const { data: session } = useSession();
    const [menuOpen, setMenuOpen] = useState<boolean>(false);

    function closeMenu() {
        setMenuOpen(false);
    }

    return (
        <nav className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
                <Link
                    href="/"
                    className="flex items-center gap-2 font-semibold"
                >
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-body">
                        S
                    </span>
                    Study Hub
                </Link>

                <Button
                    variant="outline"
                    className="md:hidden"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? 'Close' : 'Menu'}
                </Button>

                <div
                    className={`${menuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-16 flex-col items-start gap-4 border-b border-border bg-background px-4 py-4 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0`}
                >
                    {session ? (
                        <>
                            <Link
                                href="/dashboard"
                                className={linkClass}
                                onClick={closeMenu}
                            >
                                Dashboard
                            </Link>
                            <Link
                                href="/categories"
                                className={linkClass}
                                onClick={closeMenu}
                            >
                                Categories
                            </Link>
                            <Button
                                variant="danger"
                                onClick={() => signOut({ callbackUrl: '/' })}
                            >
                                Logout
                            </Button>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/login"
                                className={linkClass}
                                onClick={closeMenu}
                            >
                                Login
                            </Link>
                            <ButtonLink href="/register" onClick={closeMenu}>
                                Get started
                            </ButtonLink>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
