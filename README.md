# pelican-bike

![AI Model](https://img.shields.io/badge/ChatGPT-6.2_Extra_High-000000?style=flat-square&logo=openai&logoColor=white)
![Platform](https://img.shields.io/badge/Platform-ChatGPT_Web-412991?style=flat-square)
![Three.js](https://img.shields.io/badge/Three.js-r160-000000?style=flat-square&logo=threedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white)
![Tokens](https://img.shields.io/badge/3D_Tokens-12%2C288-555555?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

**A pelican riding a bicycle. Or perhaps the other way around.**

An interactive Three.js animation inspired by the pelican bicycle benchmark for evaluating the visual programming and spatial reasoning capabilities of AI models.

At first glance, this project appears to be a conventional implementation of a pelican riding a bicycle. However, with a single click, the entire composition disassembles into thousands of geometric tokens and reconstructs itself into its counterpart: a bicycle riding a pelican.

## AI Model & Prompts

| Category | Details |
|---|---|
| AI Model | ChatGPT 6.2 |
| Reasoning Effort | Extra High |
| Platform | ChatGPT Web |
| Generation Method | Natural Language Prompting |
| Rendering Engine | Three.js |
| Application Type | Static Web Application |
| License | MIT |

### Original Prompt

> Using Three.js, create an interactive 3D animation of a bike riding on a pelican.

### Additional Prompt

> It allows you to switch between “The Pelican Riding a Bicycle” and its counterpart, “The Bicycle Riding a Pelican,” with the click of a button.

The implementation was subsequently refined through follow-up instructions covering geometric tokenization, animation transitions, interface behavior, and source code organization.

## Features

- Fully procedural 3D pelican and bicycle models.
- Articulated wings, feathers, wheels, spokes, crankshaft, and pedals.
- Two interchangeable animation modes.
- Geometric token-based disassembly and reconstruction.
- Deterministic token generation and persistent token identities.
- Real-time animation and flight telemetry.
- Interactive camera and movement controls.
- Procedurally generated coastal environment.
- Responsive user interface.
- No external 3D model files or textures.
- No backend, package installation, or build process required.

## Animation Modes

### Mode 01 — The Pelican Riding a Bicycle

The default animation presents a pelican riding a bicycle along a coastal road, complete with animated wheels, pedaling motion, and directional controls.

This mode is intentionally presented as a conventional pelican bicycle benchmark.

### Mode 02 — The Bicycle Riding a Pelican

Activating the Swap button reverses the relationship between the two objects.

The pelican becomes an airborne vehicle carrying the bicycle on its back, featuring articulated wing movement, banking, altitude control, and flight animation.

Both modes can be switched repeatedly without reloading the application.

## Token Swap Engine

Rather than simply replacing one scene with another, pelican-bike implements a geometric transformation system that decomposes and reconstructs both subjects using thousands of independently positioned tokens.

| Parameter | Specification |
|---|---:|
| Total geometric tokens | 12,288 |
| Pelican tokens | 8,192 |
| Bicycle tokens | 4,096 |
| Transition duration | 5.2 seconds |
| Transition stages | 5 |
| Rendering method | Three.js InstancedMesh |

The transformation consists of five sequential stages:

1. **Tokenize** — Convert the subject meshes into geometric tokens.
2. **Disperse** — Distribute the tokens throughout three-dimensional space.
3. **Role Swap** — Exchange the spatial relationships and poses of both subjects.
4. **Reassemble** — Move each token toward its corresponding target position.
5. **Decode** — Restore the complete meshes and resume the corresponding animation.

Each token maintains a persistent identity throughout the transformation.

The term *token* refers to a geometric representation of sampled mesh surfaces, rather than linguistic tokens used by large language models.

## Controls

| Input | Action |
|---|---|
| Swap / T | Switch animation modes |
| W / Up Arrow | Forward or climb, depending on mode |
| S / Down Arrow | Slow down or descend, depending on mode |
| A / Left Arrow | Turn left |
| D / Right Arrow | Turn right |
| Mouse Drag | Orbit camera |
| Mouse Wheel | Zoom |
| Space | Pause / Resume |
| Reset | Restore the initial cycling mode |

## Benchmark Interface

The application exposes a JavaScript interface for inspecting runtime states and programmatically triggering mode transitions.

```javascript
pelicanBenchmark.getState();
pelicanBenchmark.swap();
```

The benchmark demonstrates several aspects of AI-generated visual programming:

- Procedural 3D modeling.
- Spatial reasoning and object relationships.
- Hierarchical object articulation.
- Continuous animation and state management.
- Geometric transformation and token mapping.
- GPU-instanced rendering.
- Interactive interface design.
- Modular source code architecture.

This project is a qualitative demonstration of AI-generated visual programming, rather than a standardized quantitative benchmark.

## Project Structure

```text
pelican-bike/
├── index.html
├── css/
│   ├── core/
│   │   └── base.css
│   ├── scene/
│   │   └── viewport.css
│   ├── components/
│   │   ├── header.css
│   │   ├── controls.css
│   │   ├── loading.css
│   │   └── swap.css
│   └── layout/
│       └── responsive.css
└── js/
    ├── main.js
    ├── core/
    │   ├── namespace.js
    │   ├── bootstrap.js
    │   ├── scene.js
    │   ├── geometry.js
    │   └── state.js
    ├── models/
    │   ├── pelican.js
    │   ├── bicycle.js
    │   └── materials.js
    ├── environment/
    │   ├── ocean.js
    │   ├── landscape.js
    │   └── causeway.js
    ├── animation/
    │   ├── camera.js
    │   ├── motion.js
    │   ├── rig.js
    │   └── token-swap.js
    └── ui/
        ├── input.js
        └── interface.js
```

## Getting Started

Download or clone the repository and open `index.html` in a modern web browser.

No additional installation, compilation, or local server is required.

### Requirements

- A modern WebGL-compatible browser.
- Hardware acceleration enabled.
- An internet connection to load Three.js from a CDN.

The application can also be deployed directly to GitHub Pages, Cloudflare Pages, or other static web hosting services.

## AI Disclosure

This project was generated and iteratively refined using ChatGPT 6.2 with the Extra High reasoning setting through the ChatGPT Web interface.

Its purpose is to explore the capabilities of AI-assisted visual programming beyond the conventional pelican bicycle benchmark, particularly in geometric reconstruction, animation continuity, and reversible object relationships.

## License

This project is licensed under the MIT License.

See the [LICENSE](LICENSE) file for details.

---

**One pelican. One bicycle. 12,288 tokens. Two ways to ride.**  
