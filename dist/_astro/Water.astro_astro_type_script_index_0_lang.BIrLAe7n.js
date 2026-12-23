var e=document.querySelector(`[data-water-on]`)&&matchMedia(`(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`).matches,t=300,n=4e3,r=`#version 300 es
    in vec2 corner;
    out vec2 at;
    void main() {
      at = corner * 0.5 + 0.5;
      gl_Position = vec4(corner, 0.0, 1.0);
    }`,i=`#version 300 es
    precision highp float;
    uniform sampler2D water;
    uniform vec2 cell;
    uniform vec2 drop;
    uniform float radius;
    uniform float force;
    uniform float aspect;
    in vec2 at;
    out vec4 result;
    void main() {
      vec2 state = texture(water, at).rg;
      float around = (
        texture(water, at + vec2(cell.x, 0.0)).r +
        texture(water, at - vec2(cell.x, 0.0)).r +
        texture(water, at + vec2(0.0, cell.y)).r +
        texture(water, at - vec2(0.0, cell.y)).r
      ) * 0.25;
      state.g = (state.g + (around - state.r) * 1.6) * 0.975;
      state.r = (state.r + state.g) * 0.995;
      float away = length((at - drop) * vec2(aspect, 1.0)) / radius;
      state.r += force * exp(-away * away * 4.0);
      result = vec4(state, 0.0, 1.0);
    }`,a=`#version 300 es
    precision highp float;
    uniform sampler2D water;
    uniform sampler2D picture;
    uniform vec2 cell;
    uniform vec2 crop;
    uniform vec2 focus;
    uniform float bend;
    in vec2 at;
    out vec4 color;
    void main() {
      vec2 slope = vec2(
        texture(water, at + vec2(cell.x, 0.0)).r -
          texture(water, at - vec2(cell.x, 0.0)).r,
        texture(water, at + vec2(0.0, cell.y)).r -
          texture(water, at - vec2(0.0, cell.y)).r
      );
      vec2 seen = (at - slope * bend) * crop + (1.0 - crop) * focus;
      vec3 light = texture(picture, vec2(seen.x, 1.0 - seen.y)).rgb;
      float shine = clamp(dot(slope, vec2(-0.7, 0.7)) * 5.0, -0.06, 0.1);
      color = vec4(light + shine, 1.0);
    }`,o=(e,t,n)=>{let r=parseFloat(e);return e.endsWith(`%`)?r/100:n<1?r/(t-t/n):.5},s=class{photo;canvas=document.createElement(`canvas`);gl;step;draw;pools=[];wide=t;tall=t;drops=[];touched=0;frame=0;before=0;owed=0;resized=new ResizeObserver(()=>this.fit());constructor(){let e=this.canvas.getContext(`webgl2`,{alpha:!1});if(!e||!e.getExtension(`EXT_color_buffer_float`))throw Error(`No water here`);this.gl=e,this.canvas.className=`video water_canvas`,this.canvas.setAttribute(`aria-hidden`,`true`),this.step=this.program(i),this.draw=this.program(a),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.activeTexture(e.TEXTURE1),this.texture(),e.activeTexture(e.TEXTURE0)}cover(e,t){let{gl:n,canvas:r}=this;cancelAnimationFrame(this.frame),this.frame=0,this.drops=[],r.classList.remove(`moving`),n.activeTexture(n.TEXTURE1),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),n.activeTexture(n.TEXTURE0),this.photo&&this.resized.unobserve(this.photo),this.photo=e,this.fit(),e.after(r),this.resized.observe(e)}program(e){let{gl:t}=this,n=t.createProgram();for(let[i,a]of[[t.VERTEX_SHADER,r],[t.FRAGMENT_SHADER,e]]){let e=t.createShader(i);t.shaderSource(e,a),t.compileShader(e),t.attachShader(n,e)}if(t.bindAttribLocation(n,0,`corner`),t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))throw Error(`The water could not be drawn`);return n}texture(){let{gl:e}=this,t=e.createTexture();return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t}fit(){let{gl:e,canvas:n,photo:r}=this;if(!r)return;let i=r.offsetWidth,a=r.offsetHeight;if(!i||!a)return;let o=Math.min(devicePixelRatio,1.5);n.width=Math.round(i*o),n.height=Math.round(a*o),Object.assign(n.style,{left:`${r.offsetLeft}px`,top:`${r.offsetTop}px`,width:`${i}px`,height:`${a}px`});let s=i/a;this.wide=Math.round(s>1?t:t*s),this.tall=Math.round(s>1?t/s:t);for(let{texture:t,target:n}of this.pools)e.deleteTexture(t),e.deleteFramebuffer(n);this.pools=[0,1].map(()=>{let t=this.texture();e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,this.wide,this.tall,0,e.RGBA,e.HALF_FLOAT,null);let n=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),{texture:t,target:n}})}drop(e,t,n,r){this.drops.push([e,1-t,n,r]),this.touched=performance.now(),this.canvas.classList.add(`moving`),this.frame||=(this.before=this.touched,requestAnimationFrame(this.run))}flow(){let{gl:e,step:t}=this,[n,r]=this.pools;if(!n||!r)return;let i=n=>e.getUniformLocation(t,n),[a,o,s,c]=this.drops.shift()??[0,0,1,0];e.useProgram(t),e.viewport(0,0,this.wide,this.tall),e.bindFramebuffer(e.FRAMEBUFFER,r.target),e.bindTexture(e.TEXTURE_2D,n.texture),e.uniform2f(i(`cell`),1/this.wide,1/this.tall),e.uniform2f(i(`drop`),a,o),e.uniform1f(i(`radius`),s),e.uniform1f(i(`force`),c),e.uniform1f(i(`aspect`),this.wide/this.tall),e.drawArrays(e.TRIANGLES,0,3),this.pools=[r,n]}run=e=>{let{gl:t,draw:r,canvas:i,photo:a}=this;for(this.owed=Math.min(3,this.owed+(e-this.before)/16.7),this.before=e;this.owed>=1;)this.flow(),--this.owed;let[s]=this.pools;if(s&&a){let e=i.width/i.height,n=a.naturalWidth/a.naturalHeight,c=e=>t.getUniformLocation(r,e);t.useProgram(r),t.viewport(0,0,i.width,i.height),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,s.texture),t.uniform1i(c(`picture`),1),t.uniform2f(c(`cell`),1/this.wide,1/this.tall),t.uniform1f(c(`bend`),Math.min(.7,1200/a.offsetWidth));let l=Math.min(1,e/n),u=Math.min(1,n/e);t.uniform2f(c(`crop`),l,u);let[d=`50%`,f=`50%`]=getComputedStyle(a).objectPosition.split(` `),p=o(d,a.offsetWidth,l),m=o(f,a.offsetHeight,u);t.uniform2f(c(`focus`),p,1-m),t.drawArrays(t.TRIANGLES,0,3)}e-this.touched>n?(this.frame=0,i.classList.remove(`moving`)):this.frame=requestAnimationFrame(this.run)}};if(e){let e=[...document.querySelectorAll(`main img.image:not(.transparent, [data-still])`)],t,n,r=!1,i=!1,a=0,o=0,c=async e=>{n=e;try{let r=await createImageBitmap(e);n===e&&(t??=new s,t.cover(e,r)),r.close()}catch{r=!0}};addEventListener(`pointermove`,({clientX:s,clientY:l})=>{if(r)return;let u=e.findLast(e=>{let{left:t,right:n,top:r,bottom:i}=e.getBoundingClientRect();return s>=t&&s<=n&&l>=r&&l<=i&&e.naturalWidth>0&&!e.closest(`[data-layer]:not(.current)`)});if(u!==n&&(i=!1),!u){n=void 0;return}if(u!==t?.photo){u!==n&&c(u);return}if(n=u,i&&Math.hypot(s-a,l-o)<22)return;let d=u.getBoundingClientRect();t.drop((s-d.left)/d.width,(l-d.top)/d.height,.075,i?.09:.18),i=!0,a=s,o=l},{passive:!0})}