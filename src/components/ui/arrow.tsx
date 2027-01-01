import { Icon } from '@/components/ui/icon'
import { arrowRight } from '@/icons/paths'

const TWICE = `<g>${arrowRight}</g><g>${arrowRight}</g>`

/** the arrow on buttons: when one points at the button it runs out on the right, and a second one comes in from the left */
export const Arrow = () => <Icon className="run" drawing={TWICE} />
