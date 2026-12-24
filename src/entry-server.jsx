import {renderToString} from 'react-dom/server'
import {StaticRouter} from 'react-router-dom/server'
import App from './App'
export {seo,biz} from './data/business'
export const render=url=>renderToString(<StaticRouter location={url}><App/></StaticRouter>)
