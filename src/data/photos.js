// Drop .jpg/.png/.webp files into src/assets/photos/<category>/ and they appear automatically.
const files=import.meta.glob('../assets/photos/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}',{eager:true,query:'?url',import:'default'})
export const categories={exterior:'Hostel exterior',rooms:'Rooms',bathrooms:'Bathrooms',food:'Food',dining:'Dining area',facilities:'Facilities'}
export const photos=Object.entries(files).map(([p,src])=>({src,cat:p.split('/').at(-2)}))
export const first=(c,i=0)=>photos.filter(p=>p.cat===c)[i]?.src
