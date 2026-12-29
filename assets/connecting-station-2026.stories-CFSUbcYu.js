import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{N as a,n as e}from"./iframe-DPOgh34n.js";import{l,o,t,u}from"./constants-F_3K-ARP.js";import"./src-jdkdOmlb.js";import{c,s}from"./interchange-station-2024-bK2xlmEn.js";import{n as r,t as i}from"./connecting-station-2026-CbRpLYAx.js";import{n as d,t as f}from"./station-options-CJABa4i2.js";var p,m,h,g,_,v,y,b,x;function S(){return(S=n((()=>{p=a(),u(),c(),o(),r(),f(),m=e(),h=1.3*t,g={Taojin:[{strokeColour:`#C5003E`,lineNum:`5`,stnNum:`08`}],"Jianshe 6th Road":[{strokeColour:`#59621D`,lineNum:`12`,stnNum:`14`},{strokeColour:`#8E8C13`,lineNum:`13`,stnNum:`12`}],...d},_=({firstStationSet:n,secondStationSet:a,firstColumns:e,secondColumns:o,...t})=>{let u=p.useRef(null),[c,s]=p.useState(),{update:r,updateId:d}=p.useContext(l),f=p.useMemo(()=>[g[n],g[a]],[n,a]),h=p.useMemo(()=>[e,o],[e,o]);return p.useEffect(()=>{let n=window;n.update=r,n.ref=u.current},[r]),p.useEffect(()=>{let n,a,e=!1;return document.fonts.ready.then(()=>{e||(n=window.setTimeout(()=>{a=requestAnimationFrame(()=>{u.current&&s(u.current.getCorrectedBBox())})},120))}),()=>{e=!0,n!==void 0&&window.clearTimeout(n),a!==void 0&&cancelAnimationFrame(a)}},[f,h,t.anchorAt,t.connection,t.distance,t.topHeavy,d]),m.jsxs(m.Fragment,{children:[m.jsx(i,{...t,ref:u,stations:f,columns:h}),c&&m.jsxs(m.Fragment,{children:[m.jsx(`rect`,{x:c[0].x,y:c[0].y,width:c[0].width,height:c[0].height,className:`shining-border`}),m.jsx(`rect`,{x:c[1].x,y:c[1].y,width:c[1].width,height:c[1].height,className:`shining-border`})]})]})},v=n=>m.jsx(s,{children:m.jsx(_,{...n})}),y={title:`GZMTR/Connecting Station 2026`,component:v},b={args:{firstStationSet:`Taojin`,secondStationSet:`Jianshe 6th Road`,firstColumns:1,secondColumns:1,connection:[`left`,`below`],distance:h,classNames:{digits:`rmg-name__en`}},argTypes:{firstStationSet:{options:Object.keys(g),control:{type:`select`}},secondStationSet:{options:Object.keys(g),control:{type:`select`}},firstColumns:{control:{type:`range`,min:1,max:5,step:1}},secondColumns:{control:{type:`range`,min:1,max:5,step:1}},connection:{control:`inline-radio`,options:[[`left`,`above`],[`left`,`below`],[`right`,`above`],[`right`,`below`]]},anchorAt:{control:`number`},distance:{control:{type:`range`,min:0,max:50,step:.1}}}},x=[`ConnectingStation2026`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    args: {
        firstStationSet: 'Taojin',
        secondStationSet: 'Jianshe 6th Road',
        firstColumns: 1,
        secondColumns: 1,
        connection: ['left', 'below'],
        distance: DEFAULT_DISTANCE,
        classNames: { digits: 'rmg-name__en' },
    },
    argTypes: {
        firstStationSet: {
            options: Object.keys(extendedStationOptions),
            control: { type: 'select' },
        },
        secondStationSet: {
            options: Object.keys(extendedStationOptions),
            control: { type: 'select' },
        },
        firstColumns: {
            control: { type: 'range', min: 1, max: 5, step: 1 },
        },
        secondColumns: {
            control: { type: 'range', min: 1, max: 5, step: 1 },
        },
        connection: {
            control: 'inline-radio',
            options: [
                ['left', 'above'],
                ['left', 'below'],
                ['right', 'above'],
                ['right', 'below'],
            ],
        },
        anchorAt: {
            control: 'number',
        },
        distance: {
            control: { type: 'range', min: 0, max: 50, step: 0.1 },
        },
    },
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as ConnectingStation2026,x as __namedExportsOrder,y as default};