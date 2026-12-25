// The phone, built in code: rounded body, glass, a screen that can slide to the next one, flame on the back.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { flameGeometry, mat, mesh, roundedRect } from "./props.js";

const H = 4.4, W = 2.09, D = 0.2, R = 0.33, BEVEL = 0.045;

export function buildPhone(metal = new THREE.MeshStandardMaterial({ color: "#26231f", metalness: 0.85, roughness: 0.32 })) {
  const phone = new THREE.Group();
  const body = new THREE.ExtrudeGeometry(roundedRect(W - BEVEL * 2, H - BEVEL * 2, R), { depth: D - BEVEL * 2, bevelSize: BEVEL, bevelThickness: BEVEL, bevelSegments: 5, curveSegments: 20 });
  body.translate(0, 0, -(D - BEVEL * 2) / 2);
  phone.add(mesh(body, metal));
  const glass = new THREE.Mesh(new THREE.ShapeGeometry(roundedRect(W - 0.05, H - 0.05, R), 20), new THREE.MeshStandardMaterial({ color: "#050505", roughness: 0.25 }));
  glass.position.z = D / 2 + 0.002;
  phone.add(glass);

  const sw = W - 0.15, sh = sw * (2622 / 1206);
  const sg = new THREE.ShapeGeometry(roundedRect(sw, sh, 0.27), 20), pos = sg.attributes.position, uv = sg.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / sw + 0.5, pos.getY(i) / sh + 0.5);
  const uniforms = { a: { value: null }, b: { value: null }, t: { value: 0 }, av: { value: 0 }, bv: { value: 0 } };
  const screen = new THREE.Mesh(sg, new THREE.ShaderMaterial({
    uniforms, toneMapped: false,
    vertexShader: "varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    // the next screen slides up over the current one, like a sheet in the app
    fragmentShader: `uniform sampler2D a, b; uniform float t, av, bv; varying vec2 v;
      // video frames arrive as raw sRGB; image textures are already linear
      vec3 lin(vec3 c){ return mix(pow(c * .9478672986 + .0521327014, vec3(2.4)), c * .0773993808, vec3(lessThanEqual(c, vec3(.04045)))); }
      void main(){
        float edge = t * 1.001;
        vec3 ca = texture2D(a, v).rgb; if (av > .5) ca = lin(ca); ca *= 1. - .35 * t;
        vec3 cb = texture2D(b, vec2(v.x, v.y + 1. - edge)).rgb; if (bv > .5) cb = lin(cb);
        gl_FragColor = vec4(v.y < edge ? cb : ca, 1.);
        #include <colorspace_fragment>
      }`,
  }));
  screen.position.z = D / 2 + 0.006;
  phone.add(screen);
  const island = new THREE.Mesh(new THREE.ShapeGeometry(roundedRect(0.6, 0.175, 0.087), 12), new THREE.MeshBasicMaterial({ color: "#000" }));
  island.position.set(0, sh / 2 - 0.2, D / 2 + 0.01);
  phone.add(island);
  for (const [x, y, h] of [[-1, 0.95, 0.42], [-1, 0.42, 0.42], [-1, 1.45, 0.2], [1, 0.75, 0.66]])
    phone.add(mesh(new RoundedBoxGeometry(0.05, h, 0.09, 3, 0.02), metal, (x * W) / 2, y, 0));

  // back: the flame and a camera block
  const flame = new THREE.Mesh(flameGeometry(1.3, 0.03), mat("#E88E24"));
  flame.position.set(0, -0.35, -D / 2 - 0.02);
  flame.rotation.y = Math.PI; // reads the right way round from behind
  const back = new THREE.Mesh(new THREE.ShapeGeometry(roundedRect(W - 0.06, H - 0.06, R), 20), mat("#2D2D8C", { roughness: 0.5 }));
  back.position.z = -D / 2 - 0.003;
  back.rotation.y = Math.PI;
  const block = mesh(new RoundedBoxGeometry(0.95, 0.95, 0.1, 4, 0.05), metal, 0.42, 1.55, -D / 2 - 0.02);
  phone.add(back, flame, block);
  for (const [x, y] of [[0.63, 1.77], [0.63, 1.33], [0.2, 1.55]]) {
    const lens = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.08, 28), mat("#0c0c0d", { roughness: 0.15 }), x, y, -D / 2 - 0.08);
    lens.rotation.x = Math.PI / 2;
    phone.add(lens);
  }
  phone.position.y = H / 2;
  const stand = new THREE.Group();
  stand.add(phone);
  return { stand, uniforms, metal };
}
