/*! Physics Reader (Science Readers). Copyright (c) 2026 Wasema Farzana. All rights reserved. Proprietary; see LICENSE. */
/*!
 * Physics Reader (Science Readers)
 * Copyright (c) 2026 Wasema Farzana. All rights reserved.
 * Proprietary and confidential. No use, copying, modification or distribution
 * without written permission. See LICENSE.
 */const a={2:[0,1,1,0],3:[2,0,1,0,2,1,1,2,0,2,1,0],4:[2,0,3,1,1,3,0,2,3,0,2,1,0,2,1,3]},b=/^(none|all|both|neither|same)\b/i;function m(c,{opts:r="opts",ans:e="ans",from:g=0}={}){const i={};for(const n of c){const t=n[r],o=a[t.length];if(!o||t.some(f=>b.test(f)))continue;const l=i[t.length]??g;i[t.length]=l+1;const s=o[l%o.length],h=t.filter((f,u)=>u!==n[e]);n[r]=[...h.slice(0,s),t[n[e]],...h.slice(s)],n[e]=s}return c}export{m as s};
