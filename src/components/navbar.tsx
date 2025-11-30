import Link from 'next/link'

const links: { href: string; text: string }[] = [
  {
    text: 'Home',
    href: '/',
  },
  {
    text: 'Productions',
    href: '/productions',
  },
]

export function Navbar() {
  return (
    <header className="pb-4">
      <img src="/cookie.png" alt="cookie" className="w-20 pb-2" />
      <h1 className="text-4xl font-semibold text-white">Marcus Leonas Harvey</h1>
      <h2 className="text-xl font-semibold text-white">Lighting Designer & Operator</h2>
      <div className="inline-flex gap-2">
        {links.map((link) => (
          <Link
            href={link.href}
            key={link.href}
            className="underline text-white hover:text-lime-500 duration-200"
          >
            {link.text}
          </Link>
        ))}
      </div>
    </header>
  )
}
