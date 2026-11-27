GORU - Recovery build (non-graphic tag mode)

VR:
1. Extract the entire ZIP. Keep index.html and assets/ together.
2. Publish the extracted files as a static HTTPS website, e.g. via GitHub Pages.
3. Open that website directly in the headset browser, not inside a chat preview.
4. Wait for asset status, then select Enter VR. If it fails, copy the displayed error.

Desktop testing:
On a computer with Python 3, open a terminal in this folder and run:
  python -m http.server 8000
Then visit http://localhost:8000 in a desktop browser and select Play.
Opening index.html as a local file is not supported because the browser may block asset fetches.
The game currently loads Three.js r128 from cdnjs; internet access is required for that dependency.

Changes: removed nested preview wrapper, revised arm skinning, wrist alignment and material handling; collision-aware round spawns; asset load status; corrected VR launch errors. This build uses non-graphic tag gameplay rather than limb removal.
Validation: JavaScript syntax checked and original character/map GLB files verified unchanged. Browser rendering and physical headset controls were not verified.
