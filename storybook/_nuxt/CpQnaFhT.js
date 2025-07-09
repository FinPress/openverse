import{i as t}from"./DEUIVJZt.js";import{g as u}from"./DwSKpsyW.js";import{V as n,g as m}from"./DP3pNLtM.js";import{u as f}from"./BaS3AvTX.js";import{_ as l}from"./D85iGuhj.js";import{u as g}from"./B9Cuo1Ro.js";import"./CQFAgZBt.js";import"./CTc8I4q_.js";import"./CCLATe4R.js";import"./53SD24Bo.js";import"./DcbM18zS.js";import"./NkAphqA9.js";import"./Dy8JNKRE.js";import"./jYandXpo.js";import"./okj3qyDJ.js";import"./DC8dDziD.js";import"./C7pQ13iT.js";import"./BIuMcD8F.js";import"./ByUNkGcE.js";import"./C1CozObO.js";import"./CvTWgA03.js";import"./DhTbjJlp.js";import"./CW7XI7eC.js";import"./hv6wouUH.js";import"./Cx2pxZ_m.js";import"./C55IAKkn.js";import"./BDb6_-Cq.js";import"./DDR_nNXr.js";import"./DazHR__Q.js";import"./BQrorSEU.js";import"./B06vE1PI.js";import"../sb-preview/runtime.js";(function(){try{var e=typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},r=new e.Error().stack;r&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[r]="03fc55bd-87e9-45de-91c6-65720b2909c5",e._sentryDebugIdIdentifier="sentry-dbid-03fc55bd-87e9-45de-91c6-65720b2909c5")}catch{}})();const a=u({originalTitle:"Test Audio",sensitivity:[],isSensitive:!1}),b={render:e=>({template:`
    <div class="flex flex-col gap-y-2">
      <VLanguageSelect />
      <section class="wrapper flex flex-col p-2 gap-y-2 bg-surface">
        <VMetadata
        v-for="datum in data"
        :key="datum.media.id"
        :metadata="datum.metadata"
        :media="datum.media"
        v-bind="datum"
        class="bg-default"/>
      </section>
    </div>
  `,components:{VMetadata:n,VLanguageSelect:l},setup(){f().$patch({providers:{audio:[{source_name:a.source}],image:[{source_name:t.source}]},sourceNames:{audio:[a.source],image:[t.source]}});const{t:i}=g({useScope:"global"}),c=[{metadata:m(t,i,{width:t.width,height:t.height,type:t.filetype}),media:t},{metadata:m(a,i),media:a}];return{args:e,data:c}}})},U={title:"Components/VMediaInfo/VMetadata",component:n},o={...b,name:"VMetadata"};var s,d,p;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
  ...Template,
  name: "VMetadata"
}`,...(p=(d=o.parameters)==null?void 0:d.docs)==null?void 0:p.source}}};const W=["Default"];export{o as Default,W as __namedExportsOrder,U as default};
