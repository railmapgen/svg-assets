import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-D_lY8FQD.js";import{t as n}from"./jsx-runtime-tLXMZmm6.js";import{i as r,r as i}from"./generic-station-number-CHwlPOZ8.js";import"./src-jdkdOmlb.js";import{i as a,n as o,r as s,t as c}from"./svg-assets-context-provider-CJvW1TZk.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{s(),l=t(),o(),r(),u=n(),d=e=>{let[t,n]=l.useState([]),[r,o]=l.useState(),{update:s}=l.useContext(i),c=l.useRef(null);return l.useEffect(()=>{c.current&&(n(c.current.getCoordinates()),o(c.current.getCorrectedBBox()))},[c.current,e.stations,e.columns,e.topHeavy,e.osiPosition]),l.useEffect(()=>{window.update=s,window.ref=c.current},[s,c.current]),u.jsxs(u.Fragment,{children:[u.jsx(a,{...e,ref:c}),u.jsxs(`g`,{transform:`translate(40,40)`,children:[u.jsx(`rect`,{height:60,width:60,fill:`white`}),u.jsx(`text`,{fontSize:10,children:t.map((e,t)=>u.jsxs(`tspan`,{x:0,dy:10,children:[`(`,e.join(`, `),`)`]},t))})]}),r&&u.jsx(`rect`,{x:r.x,y:r.y,width:r.width,height:r.height,className:`shining-border`})]})},f=e=>u.jsx(c,{children:u.jsx(d,{...e})}),p={title:`GZMTR/Interchange Station 2024`,component:f},m=`#00629B`,h=`#ECA154`,g=`#97D700`,_=`#008C95`,v=`#ffb00a`,y=`#0047BA`,b=`#CD5228`,x=`#C4D600`,S=`#F5333F`,C=`#5EB3E4`,w=[{strokeColour:m,lineNum:`2`,stnNum:`01`},{strokeColour:b,lineNum:`22`,stnNum:`03`},{style:`fmetro`,strokeColour:S,lineNum:`F2`,stnNum:`27`},{strokeColour:g,lineNum:`7`,stnNum:`01`}],T={"GZ South":w,Yangang:[{strokeColour:v,lineNum:`11`,stnNum:`25`},{strokeColour:x,lineNum:`GF`,stnNum:`22`}],Linyuexi:[{style:`fmetro`,strokeColour:S,lineNum:`F2`,stnNum:`25`},{style:`fmetro`,strokeColour:C,lineNum:`TNH1`,stnNum:`14`}],"Panyu Square":[{strokeColour:h,lineNum:`3`,stnNum:`01`},{strokeColour:b,lineNum:`22`,stnNum:`01`},{strokeColour:y,lineNum:`18`,stnNum:`03`}],Pazhou:[{strokeColour:_,lineNum:`8`,stnNum:`27`},{strokeColour:v,lineNum:`11`,stnNum:`02`}],test1:[...w,...w],test2:[...w,...w,w[0]]},E={args:{stations:[],classNames:{digits:`rmg-name__en`}},argTypes:{stations:{options:Object.keys(T),mapping:T,control:{type:`select`}},columns:{control:{type:`range`,min:1,max:5,step:1}},topHeavy:{options:[!0,!1],control:{type:`radio`}},anchorAt:{control:{type:`range`,min:-1,max:3,step:1}},osiPosition:{options:[`left`,`right`],control:{type:`radio`}}}},D=[`InterchangeStation2024`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source}}}})))()}O();export{E as InterchangeStation2024,D as __namedExportsOrder,p as default};