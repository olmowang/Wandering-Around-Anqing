const paths={
 search:'<circle cx="10.5" cy="10.5" r="6.75"/><path d="m15.6 15.6 5.2 5.2"/>',
 sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 1.9v2.2M12 19.9v2.2M22.1 12h-2.2M4.1 12H1.9m17.25-7.15-1.56 1.56M6.41 17.59l-1.56 1.56m14.3 0-1.56-1.56M6.41 6.41 4.85 4.85"/>',
 dusk:'<path d="M3.1 17h17.8M7 20.5h10m-10.7-6a5.7 5.7 0 0 1 11.4 0M12 2.5v2.7M3.8 6l1.8 1.8M20.2 6l-1.8 1.8M1.6 12.4h2.1m16.6 0h2.1"/>',
 night:'<path d="M20.7 14.1A8.8 8.8 0 0 1 9.8 3 9.1 9.1 0 1 0 20.7 14.1Z"/><path d="M17.5 3v5m-2.4-2.5h4.8" stroke-width="1.4"/>',
 water:'<path d="M2 6.5q2.5-2.7 5 0t5 0 5 0 5 0M2 12q2.5-2.7 5 0t5 0 5 0 5 0M2 17.5q2.5-2.7 5 0t5 0 5 0 5 0"/>',
 low:'<path d="M2.5 15q2.4-2.6 4.8 0t4.7 0 4.7 0 4.8 0M2.5 19.8q2.4-2.6 4.8 0t4.7 0 4.7 0 4.8 0M12 2v8M8.8 7l3.2 3.2L15.2 7"/>',
 down:'<path d="m5.5 9 6.5 6.5L18.5 9"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',up:'<path d="m5 15 7-7 7 7"/>',
 home:'<path d="m3 10 9-7.35L21 10v9.3a1.7 1.7 0 0 1-1.7 1.7h-4.6v-6.2H9.3V21H4.7A1.7 1.7 0 0 1 3 19.3Z"/>',
 plus:'<path d="M4 12h16m-8-8v16"/>',minus:'<path d="M4 12h16"/>',
 help:'<circle cx="12" cy="12" r="9.25"/><path d="M9.25 9.2a2.8 2.8 0 1 1 4.79 1.8c-.96.94-2.04 1.2-2.04 2.72m0 3.35v.08" stroke-width="2"/>',
 pin:'<path d="M19.7 9.9C19.7 15 12 22 12 22S4.3 15 4.3 9.9a7.7 7.7 0 0 1 15.4 0Z"/><circle cx="12" cy="9.8" r="2.7"/>',
 walk:'<circle cx="13.6" cy="3.9" r="1.76"/><path d="m5.2 12.35 1.26-3.3 4.5-1.88a1.67 1.67 0 0 1 2 .69l2.28 3.18 3.88 1.22M12 8l-2.04 6 4.32 2.3 1.92 5.3m-6.4-7.2-1.3 4.22L4.71 21"/>',
 air:'<path d="m20.7 3.3-6.9 17.5-2.6-8-8-2.6 17.5-6.9ZM11.2 12.8l9.5-9.5"/><path d="M4 16.1 2.8 17.3M7.8 17l-3.2 3.2"/>',
 tour:'<path d="M3.2 14.8a9.2 9.2 0 1 1 2.94 4.27M2.8 3.8v5.58h5.52"/><path d="m10 8.6 5.5 3.4-5.5 3.4Z" fill="currentColor" stroke-width="1.13"/>',
 map:'<path d="M2.2 5.5 8.9 3l6.2 2.6L21.8 3v15.5L15.1 21l-6.2-2.6L2.2 21zm6.7-2.4v15.2m6.2-12.6v15.2"/>',
 labels:'<path d="M4.6 3.3h14.8c1.32 0 2.3.9 2.3 2.3v9.2c0 1.4-.98 2.3-2.3 2.3h-6.7l-5.56 4.1v-4.1H4.6c-1.42 0-2.3-.9-2.3-2.3V5.6c0-1.4.88-2.3 2.3-2.3Z"/><path d="M7.4 7.9h9.2m-9.2 4.2h5.5"/>',
 play:'<path d="M7 4.9c0-.72.8-1.17 1.42-.82l11.13 7.12a.93.93 0 0 1 0 1.6L8.42 19.92c-.62.35-1.42-.1-1.42-.82Z" fill="currentColor"/>',
 pause:'<path d="M8.1 5v14M15.9 5v14" stroke-width="4.5"/>',
 close:'<path d="m5.7 5.7 12.6 12.6m0-12.6L5.7 18.3"/>',
 external:'<path d="M12 6C9 4 6 3.4 2 4.3V19c4-.8 7-.3 10 1.5C15 18.7 18 18.2 22 19V4.3C18 3.4 15 4 12 6v14.5"/>',
 check:'<path d="m4 12.5 5.4 5.3L20 6.8"/>',
 building:'<path d="M3.35 20.8h17.3M5 20V3.3h10V20m0-11h4v11M8.4 7h3m-3 4h3m-3 4h3"/>',
 road:'<path d="M7 3 3.2 21M17 3l3.8 18M12 4v3m0 4v3m0 4v3"/>',
 expand:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
 city:'<path d="m3 8 9-5 9 5-9 5ZM3 8v9l9 5 9-5V8m-9 5v9"/>'
}
export const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.74" stroke-linecap="round" stroke-linejoin="round">'+paths[k]+'</svg>'
export function symbols(root=document){for(const i of root.querySelectorAll('[data-icon]'))i.innerHTML=icon(i.dataset.icon)}
export const escapeText=s=>String(s??'').replace(/[&"<>']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[a])
