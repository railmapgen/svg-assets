import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{N as i,n as e}from"./iframe-DOT3-jWb.js";import{l,u}from"./constants-Dx6jYUKC.js";import"./src-jdkdOmlb.js";import{a,c,o,s}from"./interchange-station-2024-t0mGq1wZ.js";import{n as r,t}from"./station-options-CJABa4i2.js";var d,f,p,m,h,g,_;function v(){return(v=n((()=>{a(),d=i(),u(),c(),t(),f=e(),p=n=>{let[i,e]=d.useState([]),[u,a]=d.useState(),{update:c}=d.useContext(l),s=d.useRef(null);return d.useEffect(()=>{s.current&&(e(s.current.getCoordinates()),a(s.current.getCorrectedBBox()))},[s.current,n.stations,n.columns,n.topHeavy,n.anchorAt,n.osiPosition]),d.useEffect(()=>{let n=window;n.update=c,n.ref=s.current},[c,s.current]),f.jsxs(f.Fragment,{children:[f.jsx(o,{...n,ref:s}),f.jsxs(`g`,{transform:`translate(40,40)`,children:[f.jsx(`rect`,{height:60,width:60,fill:`white`}),f.jsx(`text`,{fontSize:10,children:i.map((n,i)=>f.jsxs(`tspan`,{x:0,dy:10,children:[`(`,n.join(`, `),`)`]},i))})]}),u&&f.jsx(`rect`,{x:u.x,y:u.y,width:u.width,height:u.height,className:`shining-border`})]})},m=n=>f.jsx(s,{children:f.jsx(p,{...n})}),h={title:`GZMTR/Interchange Station 2024`,component:m},g={args:{stations:[],classNames:{digits:`rmg-name__en`}},argTypes:{stations:{options:Object.keys(r),mapping:r,control:{type:`select`}},columns:{control:{type:`range`,min:1,max:5,step:1}},topHeavy:{options:[!0,!1],control:{type:`radio`}},anchorAt:{control:{type:`range`,min:-1,max:3,step:1}},osiPosition:{options:[`left`,`right`],control:{type:`radio`}}}},_=[`InterchangeStation2024`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: {
        stations: [],
        classNames: { digits: 'rmg-name__en' },
    },
    argTypes: {
        stations: {
            options: Object.keys(stationOptions),
            mapping: stationOptions,
            control: {
                type: 'select',
            },
        },
        columns: {
            control: { type: 'range', min: 1, max: 5, step: 1 },
        },
        topHeavy: {
            options: [true, false],
            control: { type: 'radio' },
        },
        anchorAt: {
            control: { type: 'range', min: -1, max: 3, step: 1 },
        },
        osiPosition: {
            options: ['left', 'right'],
            control: { type: 'radio' },
        },
    },
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as InterchangeStation2024,_ as __namedExportsOrder,h as default};