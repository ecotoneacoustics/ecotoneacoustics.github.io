import next from 'eslint-config-next/core-web-vitals'
import typescript from 'eslint-config-next/typescript'

const config = [
  ...next,
  ...typescript,
  { ignores: ['out/**', '.next/**', 'public/**', 'next-env.d.ts'] },
  {
    rules: {
      // the pictures are already there in all sizes (srcset), so the image service of Next.js has nothing to add. Without it the website also runs as plain files
      '@next/next/no-img-element': 'off',
      // the App Router has a real <head> in the root layout
      '@next/next/no-head-element': 'off',
      // shader numbers and GSAP targets have no fixed shape
      '@typescript-eslint/no-explicit-any': 'off',
      // `caught || find()` and `let a = 0, b` are used on purpose
      '@typescript-eslint/no-unused-expressions': ['warn', { allowShortCircuit: true, allowTernary: true }],
      '@typescript-eslint/no-unused-vars': ['warn', { args: 'none', caughtErrors: 'none', ignoreRestSiblings: true }],
    },
  },
  // here is no React: a method that is called use() is no hook
  { files: ['src/engine/**'], rules: { 'react-hooks/rules-of-hooks': 'off' } },
]
export default config
