# Omni4D-Evolve · EAGER4D

**From Glimpses to Worlds: Online Evolving Agentic 4D Visual Intelligence for Complex Object Interaction**

This repository releases only the Project Page. It presents the method, reconstruction examples and aggregate benchmark results. The interactive walkthrough uses teaching pseudocode, not excerpts from the research implementation. The benchmark videos, training pipeline and model weights are not included.

## Preview

Open `index.html` directly in Chrome for an offline preview. For local HTTP preview with Ruby and WEBrick installed, run `ruby -run -e httpd . -p 8000 -b 127.0.0.1` in this folder and open `http://127.0.0.1:8000/`.

## Deployment

The site runs directly from `index.html` with relative asset paths. No build command, package installation, or API credentials are required.

- **GitHub Pages:** When ready to publish, go to **Settings → Pages → Deploy from a branch** and select `main` and `/(root)`. Keep `.nojekyll` in the root. Check the site visibility before enabling Pages: a private repository does not necessarily mean a private website.
- **Other static hosts:** Use the repository root as the publish directory. Exclude `.git/` and local files if uploading manually. Serve MP4 files with HTTP byte-range support (`206 Partial Content`) so the player can seek to key moments.

After deployment, check the two hero videos, seek to a key moment in the gallery, and test the external links while signed out. The [dataset](https://huggingface.co/datasets/AlysonIrene/Omni4D-Evolve) requires authorized access while private. The arXiv button remains disabled until publication.

## Reading the results

The gallery presents 16 reconstructions of 15 object scenes. The two splash checkpoints use the same source scene. Use the divider to switch between reconstructed appearance and camera-space surface normals. Some static background geometry is omitted in the normal pass. Focus regions are visual aids, not evaluation labels.

Training examples, benchmark test scenes and additional qualitative examples are labeled separately. The experiment tables report aggregate results over 40 test scenes; the gallery is not the evaluation set. FVD is reported as a change in bounded utility, not a raw per-video score.

## Citation and reuse

Use the Citation section of the page for the manuscript reference. The [MIT License](LICENSE) covers only the original front-end code. Research content, teaching pseudocode, data, results, media and branding are excluded, including content embedded in scripts. See [NOTICE.md](NOTICE.md) for the file-level scope.
