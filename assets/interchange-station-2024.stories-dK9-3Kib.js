import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-D_lY8FQD.js";import{t as n}from"./jsx-runtime-tLXMZmm6.js";import{l as r,u as i}from"./constants-Ck7THwVy.js";import"./src-jdkdOmlb.js";import{a,c as o,o as s,s as c}from"./interchange-station-2024-DRY0WRck.js";import{n as l,t as u}from"./station-options-lnlrgXAH.js";var d,f,p,m,h,g,_;function v(){return(v=e((()=>{a(),d=t(),i(),o(),u(),f=n(),p=e=>{let[t,n]=d.useState([]),[i,a]=d.useState(),{update:o}=d.useContext(r),c=d.useRef(null);return d.useEffect(()=>{c.current&&(n(c.current.getCoordinates()),a(c.current.getCorrectedBBox()))},[c.current,e.stations,e.columns,e.topHeavy,e.anchorAt,e.osiPosition]),d.useEffect(()=>{let e=window;e.update=o,e.ref=c.current},[o,c.current]),f.jsxs(f.Fragment,{children:[f.jsx(s,{...e,ref:c}),f.jsxs(`g`,{transform:`translate(40,40)`,children:[f.jsx(`rect`,{height:60,width:60,fill:`white`}),f.jsx(`text`,{fontSize:10,children:t.map((e,t)=>f.jsxs(`tspan`,{x:0,dy:10,children:[`(`,e.join(`, `),`)`]},t))})]}),i&&f.jsx(`rect`,{x:i.x,y:i.y,width:i.width,height:i.height,className:`shining-border`})]})},m=e=>f.jsx(c,{children:f.jsx(p,{...e})}),h={title:`GZMTR/Interchange Station 2024`,component:m},g={args:{stations:[],classNames:{digits:`rmg-name__en`}},argTypes:{stations:{options:Object.keys(l),mapping:l,control:{type:`select`}},columns:{control:{type:`range`,min:1,max:5,step:1}},topHeavy:{options:[!0,!1],control:{type:`radio`}},anchorAt:{control:{type:`range`,min:-1,max:3,step:1}},osiPosition:{options:[`left`,`right`],control:{type:`radio`}}}},_=[`InterchangeStation2024`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    stations: [],
    classNames: {
      digits: 'rmg-name__en'
    }
  },
  argTypes: {
    stations: {
      options: Object.keys(stationOptions),
      mapping: stationOptions,
      control: {
        type: 'select'
      }
    },
    columns: {
      control: {
        type: 'range',
        min: 1,
        max: 5,
        step: 1
      }
    },
    topHeavy: {
      options: [true, false],
      control: {
        type: 'radio'
      }
    },
    anchorAt: {
      control: {
        type: 'range',
        min: -1,
        max: 3,
        step: 1
      }
    },
    osiPosition: {
      options: ['left', 'right'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as InterchangeStation2024,_ as __namedExportsOrder,h as default};