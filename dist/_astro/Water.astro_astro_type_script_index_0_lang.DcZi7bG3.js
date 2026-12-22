var e=document.querySelector(`[data-water-on]`)&&matchMedia(`(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`).matches,t=300,n=5e3,r=`#version 300 es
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
      state.g = (state.g + (around - state.r) * 1.6) * 0.982;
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
    in vec2 at;
    out vec4 color;
    void main() {
      vec2 slope = vec2(
        texture(water, at + vec2(cell.x, 0.0)).r -
          texture(water, at - vec2(cell.x, 0.0)).r,
        texture(water, at + vec2(0.0, cell.y)).r -
          texture(water, at - vec2(0.0, cell.y)).r
      );
      vec2 seen = (at - 0.5) * crop + 0.5 - slope * 0.9;
      vec3 light = texture(picture, vec2(seen.x, 1.0 - seen.y)).rgb;
      float shine = clamp(dot(slope, vec2(-0.7, 0.7)) * 7.0, -0.14, 0.26);
      color = vec4(light + shine, 1.0);
    }`,o=class{photo;canvas=document.createElement(`canvas`);gl;step;draw;pools=[];wide=t;tall=t;drops=[];touched=0;frame=0;before=0;owed=0;constructor(e,t){this.photo=e;let n=this.canvas.getContext(`webgl2`,{alpha:!1});if(!n||!n.getExtension(`EXT_color_buffer_float`))throw Error(`No water here`);this.gl=n,this.canvas.className=`video water_canvas`,this.canvas.setAttribute(`aria-hidden`,`true`),this.step=this.program(i),this.draw=this.program(a),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.activeTexture(n.TEXTURE1),this.texture(),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),n.activeTexture(n.TEXTURE0),this.fit(),e.after(this.canvas),new ResizeObserver(()=>this.fit()).observe(e)}program(e){let{gl:t}=this,n=t.createProgram();for(let[i,a]of[[t.VERTEX_SHADER,r],[t.FRAGMENT_SHADER,e]]){let e=t.createShader(i);t.shaderSource(e,a),t.compileShader(e),t.attachShader(n,e)}if(t.bindAttribLocation(n,0,`corner`),t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))throw Error(`The water could not be drawn`);return n}texture(){let{gl:e}=this,t=e.createTexture();return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t}fit(){let{gl:e,canvas:n,photo:r}=this,i=r.offsetWidth,a=r.offsetHeight;if(!i||!a)return;let o=Math.min(devicePixelRatio,1.5);n.width=Math.round(i*o),n.height=Math.round(a*o),Object.assign(n.style,{left:`${r.offsetLeft}px`,top:`${r.offsetTop}px`,width:`${i}px`,height:`${a}px`});let s=i/a;this.wide=Math.round(s>1?t:t*s),this.tall=Math.round(s>1?t/s:t);for(let{texture:t,target:n}of this.pools)e.deleteTexture(t),e.deleteFramebuffer(n);this.pools=[0,1].map(()=>{let t=this.texture();e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,this.wide,this.tall,0,e.RGBA,e.HALF_FLOAT,null);let n=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),{texture:t,target:n}})}drop(e,t,n,r){this.drops.push([e,1-t,n,r]),this.touched=performance.now(),this.canvas.classList.add(`moving`),this.frame||=(this.before=this.touched,requestAnimationFrame(this.run))}flow(){let{gl:e,step:t}=this,[n,r]=this.pools;if(!n||!r)return;let i=n=>e.getUniformLocation(t,n),[a,o,s,c]=this.drops.shift()??[0,0,1,0];e.useProgram(t),e.viewport(0,0,this.wide,this.tall),e.bindFramebuffer(e.FRAMEBUFFER,r.target),e.bindTexture(e.TEXTURE_2D,n.texture),e.uniform2f(i(`cell`),1/this.wide,1/this.tall),e.uniform2f(i(`drop`),a,o),e.uniform1f(i(`radius`),s),e.uniform1f(i(`force`),c),e.uniform1f(i(`aspect`),this.wide/this.tall),e.drawArrays(e.TRIANGLES,0,3),this.pools=[r,n]}run=e=>{let{gl:t,draw:r,canvas:i,photo:a}=this;for(this.owed=Math.min(3,this.owed+(e-this.before)/16.7),this.before=e;this.owed>=1;)this.flow(),--this.owed;let[o]=this.pools;if(o){let e=i.width/i.height,n=a.naturalWidth/a.naturalHeight,s=e=>t.getUniformLocation(r,e);t.useProgram(r),t.viewport(0,0,i.width,i.height),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,o.texture),t.uniform1i(s(`picture`),1),t.uniform2f(s(`cell`),1/this.wide,1/this.tall),t.uniform2f(s(`crop`),Math.min(1,e/n),Math.min(1,n/e)),t.drawArrays(t.TRIANGLES,0,3)}e-this.touched>n?(this.frame=0,i.classList.remove(`moving`)):this.frame=requestAnimationFrame(this.run)}};if(e){let e=[...document.querySelectorAll(`img[data-water]`)].map(e=>({photo:e,water:void 0,asked:!1,inside:!1,x:0,y:0}));addEventListener(`pointermove`,t=>{for(let n of e){let{photo:e}=n,r=e.getBoundingClientRect(),i=(t.clientX-r.left)/r.width,a=(t.clientY-r.top)/r.height;if(!(i>=0&&i<=1&&a>=0&&a<=1)||!e.naturalWidth){n.inside=!1;continue}n.asked||(n.asked=!0,createImageBitmap(e).then(t=>{n.water=new o(e,t)}).catch(()=>{}));let s=Math.hypot((i-n.x)*r.width,(a-n.y)*r.height);n.inside&&s<14||(n.water&&(n.inside?n.water.drop(i,a,.045,.09):n.water.drop(i,a,.06,.3),n.inside=!0),n.x=i,n.y=a)}},{passive:!0})}