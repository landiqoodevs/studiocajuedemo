# 3D models (optional)
Each bag can have ONE optional `.glb`. No models exist yet, so no "View in 3D" button is shown anywhere.

## Adding a model
1. Put the file here, e.g. `assets/3d/cherry-kiss.glb` (must be made from the real bag: photogrammetry/scan or a 3D artist working from the client's photos and reference. Do not use stock or generic bags).
2. In `js/products.js` set that product's `model3D: "assets/3d/cherry-kiss.glb"`.
That's it. The button appears automatically on that product's page only if the file exists and the browser supports WebGL. Products with `model3D: null` are unchanged.

## Recommended model spec (keeps phones fast)
GLB, under ~5 MB, under ~100k triangles, textures 1024-2048 px (WebP/KTX2), bag centred at origin, upright, real-world scale, gold hardware as metal material.

## Testing
Serve over HTTP (`python3 -m http.server`); the existence check does not work from `file://`.
The viewer library (`@google/model-viewer@3.5.0`) loads from jsDelivr only when the button is clicked; to self-host, save it to `assets/vendor/` and change `MV_URL` in `js/product-3d.js`.
