import {Routes,Route} from 'react-router-dom'
import Layout from './components/Layout'
import * as P from './pages'
export default ()=><Layout><Routes>{Object.entries({'/':P.Home,'/about':P.About,'/rooms':P.RoomsPage,'/facilities':P.Facilities,'/food':P.Food,'/gallery':P.Gallery,'/contact':P.Contact,'*':P.NotFound}).map(([p,C])=><Route key={p} path={p} element={<C/>}/>)}</Routes></Layout>
