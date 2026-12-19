import { LatheGeometry, Vector2 } from 'three';

// A lathed rectangular band with a rolled lip on both edges.
export function makeBand(radius, width) {
  const profile = [];
  const bevel = 0.021;
  const halfHeight = width / 2 - bevel;
  const halfDepth = 0.063 - bevel;
  const corners = [
    [1, 1],
    [-1, 1],
    [-1, -1],
    [1, -1],
  ];
  corners.forEach(([sx, sy], i) => {
    for (let step = 0; step <= 5; step++) {
      const angle = ((i + step / 5) * Math.PI) / 2;
      profile.push(
        new Vector2(
          radius + sx * halfDepth + bevel * Math.cos(angle),
          sy * halfHeight + bevel * Math.sin(angle),
        ),
      );
    }
  });
  profile.push(profile[0].clone());
  return new LatheGeometry(profile, 160);
}

export const vertex = `
varying vec3 surface;
varying vec3 eye;
varying vec2 coord;
void main() {
  coord = uv;
  vec4 view = modelViewMatrix * vec4(position, 1.);
  eye = -view.xyz;
  surface = normalMatrix * normal;
  gl_Position = projectionMatrix * view;
}`;

export const fragment = `
varying vec3 surface;
varying vec3 eye;
varying vec2 coord;
uniform vec3 metal;
float softbox(float x, float center, float width) {
  float d = (x-center)/width;
  return exp(-d*d);
}
void main() {
  vec3 N=normalize(surface);
  vec3 V=normalize(eye);
  vec3 R=reflect(-V,N);
  float x=dot(R,normalize(vec3(.85,.32,.21)));
  float y=dot(R,normalize(vec3(-.22,.92,.4)));
  float rim=pow(1.-max(dot(N,V),0.),3.);
  float polish=softbox(x,.46,.12)+softbox(x,-.86,.17)+softbox(y,.78,.09);
  float spec=softbox(x,.37,.026)+softbox(y,-.52,.038)+softbox(x,-.67,.05);
  float brush=fract(sin(dot(floor(coord*vec2(1200.,2048.)),vec2(12.91,78.233)))*43758.54);
  vec3 color = metal * (.13+.25*(R.y+1.)+.28*R.x*R.x+polish*1.1);
  color += vec3(.87,.94,1.)*(.48*spec+.32*rim+.04*brush);
  color *= .97 - .58*smoothstep(7.,10.,eye.z);
  // Roll off the bright softbox reflections without clipping to solid white.
  color = min(color, .68) + .32*(1.-exp(-max(color-.68, 0.)/.32));
  gl_FragColor = vec4(color,1.);
}`;
