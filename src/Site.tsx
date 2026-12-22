import App from './App'
import DesignReference from './components/DesignReference'
import { isDesignPath, localeForPath } from './routing'

export default function Site({ pathname }: { pathname: string }) {
  return isDesignPath(pathname) ? <DesignReference /> : <App locale={localeForPath(pathname)} />
}
