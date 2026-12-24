import {biz} from '../data/business'
export const wa=(msg=`Hello, I found ${biz.name} through your website. I would like to know more about room availability, admission and facilities.`)=>`https://wa.me/${biz.wa}?text=${encodeURIComponent(msg)}`
export const roomMsg=n=>`Hello, I am interested in a ${n}-sharing room at ${biz.name}. Please share the current availability and admission details.`
export const visitMsg=`Hello, I would like to visit ${biz.name}. Please let me know a suitable time.`
export const tel=`tel:+91${biz.phone}`
export const directions=`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(biz.mapQuery)}`
