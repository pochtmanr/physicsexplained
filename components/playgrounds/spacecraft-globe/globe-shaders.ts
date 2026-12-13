// Adapted from the "Particle Globe" component built in Forge (forge.ui8.ai),
// project "Dotted Globe". The city layer and flight arcs of the original are
// not used here. Coastlines: Natural Earth 110m land polygons (public domain).
export const surfaceVertex = /* glsl */ `
  attribute vec3 aData;
  uniform float uTime, uReveal, uSize, uResolution, uTwinkle, uOcean;
  uniform float uElevation, uDispersion, uBurst, uScan, uScanSpeed, uPulse;
  uniform float uXray, uLightAngle, uLightStrength, uDetail;
  varying float vAlpha, vEdge, vGlint, vScan;
  void main() {
    float seed = aData.x, ground = aData.y;
    vec3 n0 = normalize(position);
    float terrain = sin(position.x * 31.0) * sin(position.y * 23.0) * cos(position.z * 27.0);
    float elevation = uElevation * .009 * (terrain + 1.0) * ground * (1.0-uDetail*.9);
    float expansion = (uDispersion * (.02 + seed * .19) + uBurst * (.03 + seed * .17)) * (1.0-uDetail);
    vec3 p = n0 * (1.002 + elevation + expansion);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vec3 normal = normalize(normalMatrix * n0);
    float facing = dot(normal, normalize(-mv.xyz));
    float visible = mix(uXray*(1.0-uDetail), 1.0, smoothstep(-.05, .12, facing));
    vec3 lightDirection = normalize(vec3(sin(uLightAngle) * .8, .9, cos(uLightAngle)));
    float light = mix(1.0, .34 + .66 * max(0.0, dot(normal, lightDirection)), uLightStrength);
    float shimmer = 1.0 - uTwinkle * (.18 + .18 * sin(uTime * 1.6 + seed * 79.0));
    float reveal = smoothstep(0.0, .22, uReveal * 1.3 - seed * .35 - (p.y + 1.0) * .32);
    float sweep = exp(-pow((n0.y - sin(uTime * uScanSpeed) * 1.1) * 26.0, 2.0)) * uScan;
    float pulseDistance = acos(clamp(dot(n0, normalize(vec3(.2,.5,1.))), -1.0, 1.0));
    float pulse = exp(-pow((pulseDistance - uPulse * 1.4) * 22.0, 2.0)) * step(0.0,uPulse) * (1.0 - smoothstep(1.5,2.4,uPulse));
    vAlpha = visible * light * (.62 + seed * .38) * shimmer * reveal * mix(uOcean, 1.0, ground) * (1.0-uDetail*.35);
    vEdge = aData.z;
    vScan = sweep + pulse * 1.6;
    vGlint = pow(max(0.0, sin(uTime * .45 + seed * 317.0)), 48.0) * uTwinkle;
    gl_PointSize = clamp(uResolution * uSize * (.75 + seed * .4 + aData.z * .12 + vGlint * .4) / max(.01,-mv.z), 1.0, mix(20.0,5.0,uDetail));
    gl_Position = projectionMatrix * mv;
  }
`
export const surfaceFragment = /* glsl */ `
  uniform vec3 uColor, uAccent;
  uniform float uGlow, uCoast, uLight;
  varying float vAlpha, vEdge, vGlint, vScan;
  void main() {
    float d = length(gl_PointCoord - .5) * 2.0;
    float core = 1.0 - smoothstep(.15,.48,d);
    float bloom = exp(-d*d*4.8) * uGlow * .28 * mix(1.0, .35, uLight);
    vec3 c = mix(uColor, vec3(1.0), clamp(vEdge*uCoast*.45 + vGlint*.3,0.0,1.0));
    c += uAccent * vScan * .7;
    c *= 1.25 + vGlint*.5;
    // On the light theme dots are ink: they take the accent instead of brightening.
    c = mix(c, mix(uColor, uAccent, clamp(vScan*.7,0.0,1.0)), uLight);
    gl_FragColor = vec4(c, (core+bloom) * vAlpha * (1.0 + vEdge*uCoast*.5 + vScan));
  }
`

export const lineVertex = /* glsl */ `
  uniform float uXray, uDetail;
  varying float vFacing;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position,1.0);
    float f = dot(normalize(normalMatrix * normalize(position)), normalize(-mv.xyz));
    vFacing = mix(uXray*(1.0-uDetail), .38 + .62*max(0.0,f), smoothstep(-.02,.06,f));
    gl_Position = projectionMatrix * mv;
  }
`
export const lineFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity, uReveal;
  varying float vFacing;
  void main(){gl_FragColor=vec4(uColor,uOpacity*vFacing*uReveal);}
`

export const dustVertex = /* glsl */ `
  attribute vec3 aData;
  uniform float uTime,uThickness,uTurbulence,uResolution,uDispersion,uBurst,uReveal,uDetail;
  varying float vAlpha;
  void main() {
    vec3 n = normalize(position);
    float wave = sin(n.y*22.0 + uTime*.42 + aData.y*4.0) * cos(n.x*18.0-uTime*.28);
    float height = uThickness * (.25 + aData.x*.75 + wave*uTurbulence*.25);
    vec3 p=n*(1.012+height+uDispersion*aData.y*.22+uBurst*aData.z*.25);
    p.x += sin(uTime*.15+aData.x*50.)*.003*uTurbulence;
    vec4 mv=modelViewMatrix*vec4(p,1.0);
    vec3 normal=normalize(normalMatrix*n);
    float facing=dot(normal,normalize(-mv.xyz));
    float limb=pow(1.-abs(facing),2.2);
    vAlpha=(.05+limb*.65)*(.4+.6*aData.z)*(.75+.25*sin(uTime*.8+aData.y*51.))*uReveal*(1.0-uDetail*.9);
    gl_PointSize=clamp(uResolution*(.004+aData.z*.005)/-mv.z,1.,6.);
    gl_Position=projectionMatrix*mv;
  }
`
export const dustFragment = /* glsl */ `
  uniform vec3 uAccent;
  uniform float uOpacity;
  varying float vAlpha;
  void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*4.);gl_FragColor=vec4(uAccent,a*vAlpha*uOpacity);}
`

export const atmosphereVertex = /* glsl */ `
  varying vec3 vNormal, vView;
  void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vNormal=normalize(normalMatrix*normal);vView=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}
`
export const atmosphereFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity,uPower,uLightAngle;
  varying vec3 vNormal,vView;
  void main(){vec3 n=normalize(vNormal);float rim=pow(1.-abs(dot(n,normalize(vView))),uPower);float lit=.15+.85*pow(max(0.,dot(n,normalize(vec3(sin(uLightAngle)*.5,.85,cos(uLightAngle)*.3)))),1.5);gl_FragColor=vec4(uColor,rim*lit*uIntensity);}
`

export const arcVertex = /* glsl */ `
  attribute float aProgress;
  varying float vProgress,vFacing;
  void main(){vProgress=aProgress;vec4 mv=modelViewMatrix*vec4(position,1.);vFacing=smoothstep(-.1,.12,dot(normalize(normalMatrix*normalize(position)),normalize(-mv.xyz)));gl_Position=projectionMatrix*mv;}
`
export const arcFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime,uOffset,uSpeed,uReveal;
  varying float vProgress,vFacing;
  void main(){float head=fract(uTime*uSpeed+uOffset);float behind=mod(head-vProgress+1.,1.);float trail=(1.-smoothstep(0.,.24,behind))*.7;float tip=exp(-pow(behind*120.,2.));gl_FragColor=vec4(uColor,(.035+trail+tip)*vFacing*uReveal);}
`
