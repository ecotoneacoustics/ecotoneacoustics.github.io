import { publicUrl } from '@/lib/asset-url'
import { getMakersOnShow } from '@/services/products'

/** The logos of the makers, in a row that moves (features/products/maker-strip). A click shows their products */
export async function MakerButtons() {
  return (await getMakersOnShow()).map(({ id, name, w, h, count }) => (
    <li key={id}>
      <button
        type="button"
        className="maker"
        data-maker={id}
        aria-pressed="false"
        aria-label={`${name}: show ${count > 1 ? 'their products' : 'their product'}`}
      >
        <img
          src={publicUrl(`assets/images/makers/${id}.svg`)}
          alt=""
          width={w}
          height={h}
          decoding="async"
          fetchPriority="low"
          draggable={false}
        />
      </button>
    </li>
  ))
}
