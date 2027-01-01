import type { ReactNode } from 'react'
import { publicUrl } from '@/lib/asset-url'

/** What a browser without JavaScript says, on every page. other: a link in place of the button that closes the notice, for a page that is nothing without a script */
export function NoScript({ other }: { other?: ReactNode }) {
  return (
    <noscript>
      {!other && <input className="nojs-off" type="checkbox" id="nojs-off" aria-label="Continue without JavaScript" />}
      <section className="nojs" aria-labelledby="nojs-title" data-nosnippet="">
        <div className="nojs-plate paper">
          <img src={publicUrl('assets/images/khushnuma-mark-ink.svg')} alt="" width={64} height={64} />
          <p className="eyebrow">JavaScript is switched off</p>
          <h2 id="nojs-title">Please turn on&nbsp;JavaScript.</h2>
          <p>
            This website needs JavaScript to work properly. Without it the 3D rooms and other parts of the page
            are&nbsp;missing.
          </p>
          <p>Open the settings of your browser, allow JavaScript for this website, and then reload the&nbsp;page.</p>
          <p className="actions">
            <a className="button prime" href="">
              Reload the page
            </a>
            {other ?? (
              <label className="button line" htmlFor="nojs-off">
                Continue without it
              </label>
            )}
          </p>
        </div>
      </section>
    </noscript>
  )
}
