import{S as e,b as t,c as n,g as r,h as i,i as a,m as o,r as s,u as c,v as l,x as u,y as d}from"./index-DgCMk7Sw.js";function f(e){let t=new Set,n=new Set,r=new Set;e.traverse(e=>{let r=e;if(r.geometry&&n.add(r.geometry),r.material)for(let e of[r.material].flat())t.add(e)});for(let e of t){for(let t of Object.values(e))t instanceof u&&r.add(t);e.dispose()}for(let e of r)e.dispose();for(let e of n)e.dispose()}function p(u,p,m,h){let g=new l,_=new Map;u.traverse(e=>{e.userData.asset_id&&_.set(e.userData.asset_id,e)});let v=_.get(`Time.Vehicle`),y=_.get(`Time.Flow`),b=_.get(`Time.Ring`),x=_.get(`Time.Dust`);if(!v||!y||!b||!x)throw Error(`时空资产缺少已登记的主体`);let S=new a().setFromObject(v),C=S.getCenter(new e),w=S.getSize(new e).length();if(!Number.isFinite(w)||w<.1)throw Error(`时光机尺寸无效`);let T=new r(48,m,.04,59),E=p.style.touchAction,D=new s(T,p);D.enabled=!1,D.enableDamping=!0,D.dampingFactor=.15,D.enablePan=!1,D.minDistance=w*.54,D.maxDistance=w*3.2,D.target.copy(C);let O=new o(new t(28,24,16),new d({side:1,depthWrite:!1,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=normalize(position);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 ray;
      void main(){
        vec3 r=normalize(ray);
        float toward=pow(0.5+0.5*dot(r,normalize(vec3(-.3,.17,1.))),3.4);
        float horizon=pow(1.-abs(r.y),3.);
        vec3 night=vec3(.015,.020,.065);
        vec3 color=night+toward*vec3(.094,.052,.20)+horizon*vec3(.032,.019,.083);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`}));O.renderOrder=-10,g.add(O,u,new c(0xaec8ff,9861565,2.2));let k=new n(0xffeddd,2.75);k.position.set(4,5,-3);let A=new n(7834879,1.55);A.position.set(-5,1,3),g.add(k,A);let j=[y,b,x],M=new Set,N=[7240148,0xb193e3,0xecdefd];j.forEach((e,t)=>e.traverse(e=>{e instanceof o&&([e.material].flat().forEach(e=>M.add(e)),e.material=new i({transparent:!0,depthWrite:!1,side:2,opacity:[.31,.37,.58][t],color:N[t],blending:t===2?2:1,toneMapped:!1,vertexColors:!!e.geometry.getAttribute(`color`)}))}));for(let e of M)e.dispose();h&&(x.visible=!1);let P=!0;D.addEventListener(`change`,()=>{P=!0});function F(t){let n=w*(t===`wide`?1.33:1.05)*(T.aspect<1?Math.min(1.62,Math.max(1.14,.92/T.aspect)):1),r=t===`wide`?new e(-.85,.55,-.57):new e(.79,.47,.67);D.enableDamping=!1,D.update(),D.target.copy(C),T.position.copy(C).addScaledVector(r.normalize(),n),T.lookAt(C),D.update(),D.enableDamping=!0,P=!0}F(`vehicle`);let I=0,L=v.position.y,R=v.rotation.y;return{scene:g,camera:T,controls:D,view:F,resize(e){T.aspect=e,T.updateProjectionMatrix(),P=!0},update(e,t){D.update(),t&&(I+=e,v.position.y=L+Math.sin(I*.98)*.032,v.rotation.y=R+Math.sin(I*.56)*.042,y.rotation.y=I*.045,b.rotation.z=-I*.032,x.rotation.y=I*.065);let n=P||t;return P=!1,n},dispose(){D.dispose(),p.style.touchAction=E,f(g),g.clear()}}}export{p as createTimeSpace,f as disposeTimeModel};