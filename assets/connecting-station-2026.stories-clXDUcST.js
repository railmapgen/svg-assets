import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,n}from"./iframe-CWyZNrPs.js";import{l as r,o as i,t as a,u as o}from"./constants-Boa1_UPM.js";import"./src-jdkdOmlb.js";import{c as s,s as c}from"./interchange-station-2024-ixULbHWg.js";import{n as l,t as u}from"./connecting-station-2026-CnYxZhoC.js";import{n as d,t as f}from"./station-options-lnlrgXAH.js";var p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{p=t(),o(),s(),i(),l(),f(),m=n(),h=1.3*a,g={Taojin:[{strokeColour:`#C5003E`,lineNum:`5`,stnNum:`08`}],"Jianshe 6th Road":[{strokeColour:`#59621D`,lineNum:`12`,stnNum:`14`},{strokeColour:`#8E8C13`,lineNum:`13`,stnNum:`12`}],...d},_=({firstStationSet:e,secondStationSet:t,firstColumns:n,secondColumns:i,...a})=>{let o=p.useRef(null),[s,c]=p.useState(),{update:l,updateId:d}=p.useContext(r),f=p.useMemo(()=>[g[e],g[t]],[e,t]),h=p.useMemo(()=>[n,i],[n,i]);return p.useEffect(()=>{let e=window;e.update=l,e.ref=o.current},[l]),p.useEffect(()=>{let e,t,n=!1;return document.fonts.ready.then(()=>{n||(e=window.setTimeout(()=>{t=requestAnimationFrame(()=>{o.current&&c(o.current.getCorrectedBBox())})},120))}),()=>{n=!0,e!==void 0&&window.clearTimeout(e),t!==void 0&&cancelAnimationFrame(t)}},[f,h,a.anchorAt,a.connection,a.distance,a.topHeavy,d]),m.jsxs(m.Fragment,{children:[m.jsx(u,{...a,ref:o,stations:f,columns:h}),s&&m.jsxs(m.Fragment,{children:[m.jsx(`rect`,{x:s[0].x,y:s[0].y,width:s[0].width,height:s[0].height,className:`shining-border`}),m.jsx(`rect`,{x:s[1].x,y:s[1].y,width:s[1].width,height:s[1].height,className:`shining-border`})]})]})},v=e=>m.jsx(c,{children:m.jsx(_,{...e})}),y={title:`GZMTR/Connecting Station 2026`,component:v},b={args:{firstStationSet:`Taojin`,secondStationSet:`Jianshe 6th Road`,firstColumns:1,secondColumns:1,connection:[`left`,`below`],distance:h,classNames:{digits:`rmg-name__en`}},argTypes:{firstStationSet:{options:Object.keys(g),control:{type:`select`}},secondStationSet:{options:Object.keys(g),control:{type:`select`}},firstColumns:{control:{type:`range`,min:1,max:5,step:1}},secondColumns:{control:{type:`range`,min:1,max:5,step:1}},connection:{control:`inline-radio`,options:[[`left`,`above`],[`left`,`below`],[`right`,`above`],[`right`,`below`]]},anchorAt:{control:`number`},distance:{control:{type:`range`,min:0,max:50,step:.1}}}},x=[`ConnectingStation2026`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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