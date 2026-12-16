// The elevation plane and coast distance masks retain their original integer
// samples. Inflate raster prediction residuals before creating GPU textures.
export function expandRaster(field,width){
 // The prediction wraps horizontally at column zero. The encoder uses the
 // same rule. A flat all-zero run costs virtually no transmission bytes.
 for(let k=1;k<width;k++)field[k]+=field[k-1]
 for(let k=width;k<field.length;k++){
  let p=field[k-1]+field[k-width]-(k===width?0:field[k-width-1])
  field[k]+=p<0?0:p>255?255:p
 }
 return field
}
export function heightsFromBytes(buffer,w=810){
 const n=buffer.byteLength/2,z=new Uint16Array(n),p=new Uint8Array(buffer)
 for(let k=0;k<n;k++)z[k]=(p[k]|p[n+k]<<8)+(k<w?0:z[k-w])
 return z.buffer
}
