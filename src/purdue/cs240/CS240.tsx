import { lazy, useState } from 'react'

const Archive = lazy(() => import('./Archive'))

// Preserve the original prompt without shipping the plaintext password.
// This is a client-side gate only. Static files remain directly addressable.
async function acceptsPassword(password: string) {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({
    name: 'PBKDF2',
    hash: 'SHA-256',
    salt: encoder.encode('425b0fbaa2161474aa65ddceb1abf2aa'),
    iterations: 600000,
  }, key, 256)
  return btoa(String.fromCharCode(...new Uint8Array(bits))) === 'c+cXJ5ZNUtlgtapKlbMgFXN3z6Ls7l0QIy4nNrgIQyY='
}

export default function CS240() {
  const [unlocked, setUnlocked] = useState(false)

  return (
    <main className="min-h-screen bg-[#e7e7e7] font-archive text-black">
      <title>CS 240 - Programming in C - Underground Archive</title>
      <link rel="icon" href="/purdue/img/favicon.ico" />
      {unlocked ? <Archive /> : (
        <form
          className="px-4 pt-[20%] text-center text-sm"
          action={async data => {
            if (await acceptsPassword(String(data.get('password')))) setUnlocked(true)
            else window.alert('Incorrect password, please try again.')
          }}
        >
          <h1 className="text-[1.2rem] leading-tight tracking-[-1px]">
            <label htmlFor="password">Please enter the password to access the site</label>
          </h1>
          <input
            type="password" name="password" id="password" placeholder="Password" autoFocus
            className="border border-gray-500 bg-white px-0.5 placeholder:text-gray-500"
          />{' '}
          <button className="cursor-pointer rounded-xs border border-gray-500 bg-[#efefef] px-1.5 hover:bg-gray-200">
            Submit
          </button>
        </form>
      )}
    </main>
  )
}
