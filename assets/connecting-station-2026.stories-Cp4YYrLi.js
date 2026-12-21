import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-D_lY8FQD.js";import{t as n}from"./jsx-runtime-tLXMZmm6.js";import{a as r,i,r as a,u as o}from"./generic-station-number-CHwlPOZ8.js";import"./src-jdkdOmlb.js";import{c as s,s as c}from"./interchange-station-2024-8m58XbeW.js";import{n as l,t as u}from"./station-options-lnlrgXAH.js";import{n as d,t as f}from"./connecting-station-2026-DsOV-HiZ.js";var p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{p=t(),s(),i(),u(),d(),o(),m=n(),h=1.3*r,g={Taojin:[{strokeColour:`#C5003E`,lineNum:`5`,stnNum:`08`}],"Jianshe 6th Road":[{strokeColour:`#59621D`,lineNum:`12`,stnNum:`14`},{strokeColour:`#8E8C13`,lineNum:`13`,stnNum:`12`}],...l},_=({firstStationSet:e,secondStationSet:t,firstColumns:n,secondColumns:r,...i})=>{let o=p.useRef(null),[s,c]=p.useState(),{update:l,updateId:u}=p.useContext(a),d=p.useMemo(()=>[g[e],g[t]],[e,t]),h=p.useMemo(()=>[n,r],[n,r]);return p.useEffect(()=>{window.update=l,window.ref=o.current},[l]),p.useEffect(()=>{let e,t,n=!1;return document.fonts.ready.then(()=>{n||(e=window.setTimeout(()=>{t=requestAnimationFrame(()=>{o.current&&c(o.current.getCorrectedBBox())})},120))}),()=>{n=!0,e!==void 0&&window.clearTimeout(e),t!==void 0&&cancelAnimationFrame(t)}},[d,h,i.anchorAt,i.connection,i.distance,i.topHeavy,u]),m.jsxs(m.Fragment,{children:[m.jsx(f,{...i,ref:o,stations:d,columns:h}),s?.map((e,t)=>m.jsx(`rect`,{x:e.x,y:e.y,width:e.width,height:e.height,className:`shining-border`},t))]})},v=e=>m.jsx(c,{children:m.jsx(_,{...e})}),y={title:`GZMTR/Connecting Station 2026`,component:v},b={args:{firstStationSet:`Taojin`,secondStationSet:`Jianshe 6th Road`,firstColumns:1,secondColumns:1,connection:[`left`,`below`],distance:h,classNames:{digits:`rmg-name__en`}},argTypes:{firstStationSet:{options:Object.keys(g),control:{type:`select`}},secondStationSet:{options:Object.keys(g),control:{type:`select`}},firstColumns:{control:{type:`range`,min:1,max:5,step:1}},secondColumns:{control:{type:`range`,min:1,max:5,step:1}},connection:{control:`inline-radio`,options:[[`left`,`above`],[`left`,`below`],[`right`,`above`],[`right`,`below`]]},anchorAt:{control:`number`},distance:{control:{type:`range`,min:0,max:50,step:.1}}}},x=[`ConnectingStation2026`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    firstStationSet: 'Taojin',
    secondStationSet: 'Jianshe 6th Road',
    firstColumns: 1,
    secondColumns: 1,
    connection: ['left', 'below'],
    distance: DEFAULT_DISTANCE,
    classNames: {
      digits: 'rmg-name__en'
    }
  },
  argTypes: {
    firstStationSet: {
      options: Object.keys(extendedStationOptions),
      control: {
        type: 'select'
      }
    },
    secondStationSet: {
      options: Object.keys(extendedStationOptions),
      control: {
        type: 'select'
      }
    },
    firstColumns: {
      control: {
        type: 'range',
        min: 1,
        max: 5,
        step: 1
      }
    },
    secondColumns: {
      control: {
        type: 'range',
        min: 1,
        max: 5,
        step: 1
      }
    },
    connection: {
      control: 'inline-radio',
      options: [['left', 'above'], ['left', 'below'], ['right', 'above'], ['right', 'below']]
    },
    anchorAt: {
      control: 'number'
    },
    distance: {
      control: {
        type: 'range',
        min: 0,
        max: 50,
        step: 0.1
      }
    }
  }
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as ConnectingStation2026,x as __namedExportsOrder,y as default};