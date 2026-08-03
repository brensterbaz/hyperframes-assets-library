---
title: Remotion Component Atlas
type: asset-catalog
framework: remotion
generated: 2026-08-02
official_commit: 1201aa5524b30a42d82aebcbf92a682b0522144a
remotion_version: 4.0.504
tags:
  - remotion
  - video-components
  - motion-design
  - mission-control
ingestion_status: ready
---

# Remotion Component Atlas

Visual and machine-readable catalog of official Remotion renderable components, effects, transitions, shapes, templates, sound constants, and curated community libraries.

## Entry points

- Interactive catalog: [open Remotion tab](/remotion)
- Structured data: [remotion-catalog.json](/remotion-catalog.json)
- Health: [remotion-health.json](/remotion-health.json)
- Framework router: [llms.txt](/llms.txt)

> Remotion uses a custom license and some community repositories have no detected license. Recheck the linked source before production reuse.

## Core renderables

15 records

### <AbsoluteFill>

A full-canvas absolute layer for stacking backgrounds, media and overlays.

- ID: `remotion:core:absolute-fill`
- Kind: `component`
- Package: `remotion`
- Import: `import {AbsoluteFill} from "remotion";`
- Install: `npm install remotion`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/absolute-fill)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/core)

### <Composition>

Registers a renderable video with dimensions, frame rate, duration and default props.

- ID: `remotion:core:composition`
- Kind: `component`
- Package: `remotion`
- Import: `import {Composition} from "remotion";`
- Install: `npm install remotion`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/composition)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/core)

### <Folder>

Groups compositions in the Remotion Studio sidebar.

- ID: `remotion:core:folder`
- Kind: `component`
- Package: `remotion`
- Import: `import {Folder} from "remotion";`
- Install: `npm install remotion`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/folder)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/core)

### <Freeze>

Holds child content on one selected frame while the parent timeline continues.

- ID: `remotion:core:freeze`
- Kind: `component`
- Package: `remotion`
- Import: `import {Freeze} from "remotion";`
- Install: `npm install remotion`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/freeze)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/core)

### <HtmlInCanvas>

Draws DOM content into a canvas so shader and canvas effects can be applied.

- ID: `remotion:core:html-in-canvas`
- Kind: `component`
- Package: `remotion`
- Import: `import {HtmlInCanvas} from "remotion";`
- Install: `npm install remotion`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/html-in-canvas)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/core)

### <IFrame>

Renders an iframe while integrating its load lifecycle with deterministic rendering.

- ID: `remotion:core:iframe`
- Kind: `component`
- Package: `remotion`
- Import: `import {IFrame} from "remotion";`
- Install: `npm install remotion`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/iframe)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/core)

### <Img>

Render-aware image component that waits for the source before capturing a frame.

- ID: `remotion:core:img`
- Kind: `component`
- Package: `remotion`
- Import: `import {Img} from "remotion";`
- Install: `npm install remotion`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/img)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/core)

### <CanvasImage>

Renders an image into a canvas and accepts the official canvas effect pipeline.

- ID: `remotion:core:canvas-image`
- Kind: `component`
- Package: `remotion`
- Import: `import {CanvasImage} from "remotion";`
- Install: `npm install remotion`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/canvasimage)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/core)

### <Loop>

Repeats child content for a fixed duration or across the remaining composition.

- ID: `remotion:core:loop`
- Kind: `component`
- Package: `remotion`
- Import: `import {Loop} from "remotion";`
- Install: `npm install remotion`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/loop)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/core)

### <OffthreadVideo>

Decodes video outside the browser tab for frame-accurate rendering.

- ID: `remotion:core:offthread-video`
- Kind: `component`
- Package: `remotion`
- Import: `import {OffthreadVideo} from "remotion";`
- Install: `npm install remotion`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/offthreadvideo)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/core)

### <AnimatedImage>

Displays animated GIF, AVIF or WebP media synchronized to the composition timeline.

- ID: `remotion:core:animated-image`
- Kind: `component`
- Package: `remotion`
- Import: `import {AnimatedImage} from "remotion";`
- Install: `npm install remotion`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/animatedimage)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/core)

### <Sequence>

Offsets and limits child content on the parent timeline.

- ID: `remotion:core:sequence`
- Kind: `component`
- Package: `remotion`
- Import: `import {Sequence} from "remotion";`
- Install: `npm install remotion`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sequence)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/core)

### <Series>

Places multiple scenes one after another with optional overlaps.

- ID: `remotion:core:series`
- Kind: `component`
- Package: `remotion`
- Import: `import {Series} from "remotion";`
- Install: `npm install remotion`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/series)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/core)

### <Still>

Registers a renderable single-frame image composition.

- ID: `remotion:core:still`
- Kind: `component`
- Package: `remotion`
- Import: `import {Still} from "remotion";`
- Install: `npm install remotion`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/still)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/core)

### Interactive.*

Adds timeline-aware DOM primitives with Studio-editable timing and schemas.

- ID: `remotion:core:interactive`
- Kind: `component`
- Package: `remotion`
- Import: `import {Interactive} from "remotion";`
- Install: `npm install remotion`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/interactive)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/core)

## Media components

2 records

### <Video>

WebCodecs-based video playback with trimming, timing, playback-rate and volume controls.

- ID: `remotion:media:video`
- Kind: `component`
- Package: `@remotion/media`
- Import: `import {Video} from "@remotion/media";`
- Install: `npm install @remotion/media`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/media/video)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/media)

### <Audio>

WebCodecs-based audio playback synchronized to frames with trim and volume controls.

- ID: `remotion:media:audio`
- Kind: `component`
- Package: `@remotion/media`
- Import: `import {Audio} from "@remotion/media";`
- Install: `npm install @remotion/media`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/media/audio)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/media)

## Visual integrations

9 records

### <AnimatedEmoji>

Renders Google Fonts animated emoji as frame-synchronized Remotion content.

- ID: `remotion:integrations:animated-emoji`
- Kind: `integration-component`
- Package: `@remotion/animated-emoji`
- Import: `import {AnimatedEmoji} from "@remotion/animated-emoji";`
- Install: `npm install @remotion/animated-emoji`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/animated-emoji)
- Source: [GitHub](https://github.com/remotion-dev/remotion)

### <Gif>

Decodes GIF animations in sync with the video timeline.

- ID: `remotion:integrations:gif`
- Kind: `integration-component`
- Package: `@remotion/gif`
- Import: `import {Gif} from "@remotion/gif";`
- Install: `npm install @remotion/gif`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/gif)
- Source: [GitHub](https://github.com/remotion-dev/remotion)

### <Lottie>

Embeds Lottie JSON animations and maps them to Remotion frames.

- ID: `remotion:integrations:lottie`
- Kind: `integration-component`
- Package: `@remotion/lottie`
- Import: `import {Lottie} from "@remotion/lottie";`
- Install: `npm install @remotion/lottie`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/lottie)
- Source: [GitHub](https://github.com/remotion-dev/remotion)

### <RemotionRiveCanvas>

Renders Rive state-machine animation synchronized with the current frame.

- ID: `remotion:integrations:rive-canvas`
- Kind: `integration-component`
- Package: `@remotion/rive`
- Import: `import {RemotionRiveCanvas} from "@remotion/rive";`
- Install: `npm install @remotion/rive`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/rive)
- Source: [GitHub](https://github.com/remotion-dev/remotion)

### <ThreeCanvas>

Hosts React Three Fiber scenes using Remotion dimensions, timing and rendering.

- ID: `remotion:integrations:three-canvas`
- Kind: `integration-component`
- Package: `@remotion/three`
- Import: `import {ThreeCanvas} from "@remotion/three";`
- Install: `npm install @remotion/three`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/three-canvas)
- Source: [GitHub](https://github.com/remotion-dev/remotion)

### <CameraMotionBlur>

Samples adjacent frames to simulate camera motion blur.

- ID: `remotion:integrations:camera-motion-blur`
- Kind: `integration-component`
- Package: `@remotion/motion-blur`
- Import: `import {CameraMotionBlur} from "@remotion/motion-blur";`
- Install: `npm install @remotion/motion-blur`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/motion-blur/camera-motion-blur)
- Source: [GitHub](https://github.com/remotion-dev/remotion)

### <Trail>

Creates repeated temporal copies behind animated content.

- ID: `remotion:integrations:trail`
- Kind: `integration-component`
- Package: `@remotion/motion-blur`
- Import: `import {Trail} from "@remotion/motion-blur";`
- Install: `npm install @remotion/motion-blur`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/motion-blur/trail)
- Source: [GitHub](https://github.com/remotion-dev/remotion)

### <LightLeak>

Adds a photographic light-leak overlay; the package is deprecated in favor of the effects API.

- ID: `remotion:integrations:light-leak`
- Kind: `integration-component`
- Package: `@remotion/light-leaks`
- Import: `import {LightLeak} from "@remotion/light-leaks";`
- Install: `npm install @remotion/light-leaks`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/light-leaks/light-leak)
- Source: [GitHub](https://github.com/remotion-dev/remotion)

### createRoundedTextBox()

Computes a smoothly rounded multi-line box path behind text.

- ID: `remotion:integrations:rounded-text-box`
- Kind: `integration-component`
- Package: `@remotion/rounded-text-box`
- Import: `import {createRoundedTextBox} from "@remotion/rounded-text-box";`
- Install: `npm install @remotion/rounded-text-box`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/rounded-text-box)
- Source: [GitHub](https://github.com/remotion-dev/remotion)

## Canvas effects

63 records

### Barrel Distortion

Barrel Distortion canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:barrel-distortion`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {barrelDistortion} from "@remotion/effects/barrel-distortion";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/barrel-distortion.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/barrel-distortion.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/barrel-distortion)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Blur

Blur canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:blur`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {blur} from "@remotion/effects/blur";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/blur.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/blur.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/blur)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Burlap

Burlap canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:burlap`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {burlap} from "@remotion/effects/burlap";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/burlap.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/burlap.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/burlap)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Flannel

Flannel canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:flannel`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {flannel} from "@remotion/effects/flannel";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/flannel.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/flannel.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/flannel)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Checkerboard

Checkerboard canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:checkerboard`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {checkerboard} from "@remotion/effects/checkerboard";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/checkerboard.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/checkerboard.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/checkerboard)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Chromatic Aberration

Chromatic Aberration canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:chromatic-aberration`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {chromaticAberration} from "@remotion/effects/chromatic-aberration";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/chromatic-aberration.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/chromatic-aberration.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/chromatic-aberration)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Color Key

Color Key canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:color-key`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {colorKey} from "@remotion/effects/color-key";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/color-key.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/color-key.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/color-key)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Brightness

Brightness canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:brightness`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {brightness} from "@remotion/effects/brightness";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/brightness.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/brightness.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/brightness)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Contrast

Contrast canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:contrast`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {contrast} from "@remotion/effects/contrast";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/contrast.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/contrast.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/contrast)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Contour Lines

Contour Lines canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:contour-lines`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {contourLines} from "@remotion/effects/contour-lines";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/contour-lines.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/contour-lines.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/contour-lines)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Drop Shadow

Drop Shadow canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:drop-shadow`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {dropShadow} from "@remotion/effects/drop-shadow";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/drop-shadow.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/drop-shadow.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/drop-shadow)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Duotone

Duotone canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:duotone`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {duotone} from "@remotion/effects/duotone";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/duotone.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/duotone.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/duotone)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Emboss

Emboss canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:emboss`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {emboss} from "@remotion/effects/emboss";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/emboss.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/emboss.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/emboss)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Evolve

Evolve canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:evolve`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {evolve} from "@remotion/effects/evolve";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/evolve.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/evolve.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/evolve)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Fisheye

Fisheye canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:fisheye`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {fisheye} from "@remotion/effects/fisheye";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/fisheye.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/fisheye.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/fisheye)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Corner Pin

Corner Pin canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:corner-pin`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {cornerPin} from "@remotion/effects/corner-pin";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/corner-pin.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/corner-pin.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/corner-pin)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Glow

Glow canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:glow`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {glow} from "@remotion/effects/glow";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/glow.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/glow.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/glow)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Gridlines

Gridlines canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:gridlines`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {gridlines} from "@remotion/effects/gridlines";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/gridlines.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/gridlines.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/gridlines)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Halftone

Halftone canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:halftone`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {halftone} from "@remotion/effects/halftone";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/halftone.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/halftone.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/halftone)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Halftone Linear Gradient

Halftone Linear Gradient canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:halftone-linear-gradient`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {halftoneLinearGradient} from "@remotion/effects/halftone-linear-gradient";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/halftone-linear-gradient.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/halftone-linear-gradient.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/halftone-linear-gradient)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Pixel Dissolve

Pixel Dissolve canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:pixel-dissolve`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {pixelDissolve} from "@remotion/effects/pixel-dissolve";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/pixel-dissolve.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/pixel-dissolve.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/pixel-dissolve)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Pixelate

Pixelate canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:pixelate`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {pixelate} from "@remotion/effects/pixelate";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/pixelate.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/pixelate.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/pixelate)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Grayscale

Grayscale canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:grayscale`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {grayscale} from "@remotion/effects/grayscale";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/grayscale.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/grayscale.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/grayscale)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Hue

Hue canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:hue`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {hue} from "@remotion/effects/hue";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/hue.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/hue.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/hue)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Invert

Invert canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:invert`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {invert} from "@remotion/effects/invert";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/invert.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/invert.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/invert)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Lines

Lines canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:lines`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {lines} from "@remotion/effects/lines";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/lines.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/lines.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/lines)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Linear Gradient

Linear Gradient canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:linear-gradient`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {linearGradient} from "@remotion/effects/linear-gradient";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/linear-gradient.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/linear-gradient.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/linear-gradient)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Linear Gradient Tint

Linear Gradient Tint canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:linear-gradient-tint`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {linearGradientTint} from "@remotion/effects/linear-gradient-tint";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/linear-gradient-tint.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/linear-gradient-tint.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/linear-gradient-tint)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Liquid Contours

Liquid Contours canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:liquid-contours`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {liquidContours} from "@remotion/effects/liquid-contours";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/liquid-contours.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/liquid-contours.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/liquid-contours)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Linear Progressive Blur

Linear Progressive Blur canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:linear-progressive-blur`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {linearProgressiveBlur} from "@remotion/effects/linear-progressive-blur";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/linear-progressive-blur.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/linear-progressive-blur.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/linear-progressive-blur)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Linear Progressive Pixelate

Linear Progressive Pixelate canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:linear-progressive-pixelate`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {linearProgressivePixelate} from "@remotion/effects/linear-progressive-pixelate";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/linear-progressive-pixelate.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/linear-progressive-pixelate.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/linear-progressive-pixelate)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Light Leak

Light Leak canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:light-leak`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {lightLeak} from "@remotion/effects/light-leak";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/light-leak.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/light-leak.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/light-leak)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Light Trail

Light Trail canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:light-trail`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {lightTrail} from "@remotion/effects/light-trail";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/light-trail.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/light-trail.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/light-trail)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Dot Grid

Dot Grid canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:dot-grid`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {dotGrid} from "@remotion/effects/dot-grid";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/dot-grid.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/dot-grid.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/dot-grid)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Mirror

Mirror canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:mirror`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {mirror} from "@remotion/effects/mirror";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/mirror.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/mirror.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/mirror)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Noise

Noise canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:noise`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {noise} from "@remotion/effects/noise";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/noise.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/noise.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/noise)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Noise Displacement

Noise Displacement canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:noise-displacement`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {noiseDisplacement} from "@remotion/effects/noise-displacement";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/noise-displacement.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/noise-displacement.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/noise-displacement)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Paper

Paper canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:paper`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {paper} from "@remotion/effects/paper";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/paper.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/paper.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/paper)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Roughen Edges

Roughen Edges canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:roughen-edges`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {roughenEdges} from "@remotion/effects/roughen-edges";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/roughen-edges.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/roughen-edges.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/roughen-edges)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Pattern

Pattern canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:pattern`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {pattern} from "@remotion/effects/pattern";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/pattern.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/pattern.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/pattern)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Radial Progressive Blur

Radial Progressive Blur canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:radial-progressive-blur`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {radialProgressiveBlur} from "@remotion/effects/radial-progressive-blur";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/radial-progressive-blur.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/radial-progressive-blur.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/radial-progressive-blur)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Radial Progressive Pixelate

Radial Progressive Pixelate canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:radial-progressive-pixelate`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {radialProgressivePixelate} from "@remotion/effects/radial-progressive-pixelate";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/radial-progressive-pixelate.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/radial-progressive-pixelate.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/radial-progressive-pixelate)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Rings

Rings canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:rings`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {rings} from "@remotion/effects/rings";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/rings.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/rings.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/rings)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Saturation

Saturation canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:saturation`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {saturation} from "@remotion/effects/saturation";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/saturation.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/saturation.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/saturation)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Scanlines

Scanlines canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:scanlines`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {scanlines} from "@remotion/effects/scanlines";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/scanlines.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/scanlines.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/scanlines)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Scale

Scale canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:scale`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {scale} from "@remotion/effects/scale";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/scale.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/scale.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/scale)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Shine

Shine canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:shine`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {shine} from "@remotion/effects/shine";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/shine.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/shine.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/shine)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Shrinkwrap

Shrinkwrap canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:shrinkwrap`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {shrinkwrap} from "@remotion/effects/shrinkwrap";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/shrinkwrap.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/shrinkwrap.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/shrinkwrap)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Skew

Skew canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:skew`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {skew} from "@remotion/effects/skew";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/skew.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/skew.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/skew)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Speckle

Speckle canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:speckle`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {speckle} from "@remotion/effects/speckle";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/speckle.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/speckle.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/speckle)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Starburst

Starburst canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:starburst`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {starburst} from "@remotion/effects/starburst";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/starburst.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/starburst.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/starburst)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Thermal Vision

Thermal Vision canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:thermal-vision`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {thermalVision} from "@remotion/effects/thermal-vision";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/thermal-vision.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/thermal-vision.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/thermal-vision)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Tint

Tint canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:tint`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {tint} from "@remotion/effects/tint";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/tint.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/tint.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/tint)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### UV Translate

UV Translate canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:uv-translate`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {uvTranslate} from "@remotion/effects/translate";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/uv-translate.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/uv-translate.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/uv-translate)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### XY Translate

XY Translate canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:xy-translate`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {xyTranslate} from "@remotion/effects/translate";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/xy-translate.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/xy-translate.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/xy-translate)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### TV Signal Off

TV Signal Off canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:tv-signal-off`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {tvSignalOff} from "@remotion/effects/tv-signal-off";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/tv-signal-off.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/tv-signal-off.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/tv-signal-off)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Venetian Blinds

Venetian Blinds canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:venetian-blinds`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {venetianBlinds} from "@remotion/effects/venetian-blinds";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/venetian-blinds.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/venetian-blinds.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/venetian-blinds)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Vignette

Vignette canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:vignette`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {vignette} from "@remotion/effects/vignette";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/vignette.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/vignette.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/vignette)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Wave

Wave canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:wave`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {wave} from "@remotion/effects/wave";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/wave.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/wave.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/wave)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Waves

Waves canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:waves`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {waves} from "@remotion/effects/waves";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/waves.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/waves.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/waves)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### White Noise

White Noise canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:white-noise`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {whiteNoise} from "@remotion/effects/white-noise";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/white-noise.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/white-noise.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/white-noise)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Zoom Blur

Zoom Blur canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:zoom-blur`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {zoomBlur} from "@remotion/effects/zoom-blur";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/zoom-blur.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/zoom-blur.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/zoom-blur)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

### Zigzag

Zigzag canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.

- ID: `remotion:effects:zigzag`
- Kind: `canvas-effect`
- Package: `@remotion/effects`
- Import: `import {zigzag} from "@remotion/effects/zigzag";`
- Install: `npm install @remotion/effects`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Preview: [open still](/assets/remotion/effects/zigzag.jpg)
- Motion: [play clip](/assets/remotion/effects-motion/zigzag.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/effects/zigzag)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/effects)

## Transition presentations

19 records

### Fade

Fade presentation for TransitionSeries, paired with springTiming() or linearTiming().

- ID: `remotion:transitions:fade`
- Kind: `transition-presentation`
- Package: `@remotion/transitions`
- Import: `import {fade} from "@remotion/transitions/fade";`
- Install: `npm install @remotion/transitions`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/transitions/presentations/fade)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/transitions)

### Slide

Slide presentation for TransitionSeries, paired with springTiming() or linearTiming().

- ID: `remotion:transitions:slide`
- Kind: `transition-presentation`
- Package: `@remotion/transitions`
- Import: `import {slide} from "@remotion/transitions/slide";`
- Install: `npm install @remotion/transitions`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/transitions/presentations/slide)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/transitions)

### Wipe

Wipe presentation for TransitionSeries, paired with springTiming() or linearTiming().

- ID: `remotion:transitions:wipe`
- Kind: `transition-presentation`
- Package: `@remotion/transitions`
- Import: `import {wipe} from "@remotion/transitions/wipe";`
- Install: `npm install @remotion/transitions`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/transitions/presentations/wipe)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/transitions)

### Flip

Flip presentation for TransitionSeries, paired with springTiming() or linearTiming().

- ID: `remotion:transitions:flip`
- Kind: `transition-presentation`
- Package: `@remotion/transitions`
- Import: `import {flip} from "@remotion/transitions/flip";`
- Install: `npm install @remotion/transitions`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/transitions/presentations/flip)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/transitions)

### Clock Wipe

Clock Wipe presentation for TransitionSeries, paired with springTiming() or linearTiming().

- ID: `remotion:transitions:clock-wipe`
- Kind: `transition-presentation`
- Package: `@remotion/transitions`
- Import: `import {clockWipe} from "@remotion/transitions/clock-wipe";`
- Install: `npm install @remotion/transitions`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/transitions/presentations/clock-wipe)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/transitions)

### Book Flip

Book Flip presentation for TransitionSeries, paired with springTiming() or linearTiming().

- ID: `remotion:transitions:book-flip`
- Kind: `transition-presentation`
- Package: `@remotion/transitions`
- Import: `import {bookFlip} from "@remotion/transitions/book-flip";`
- Install: `npm install @remotion/transitions`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Motion: [play clip](/assets/remotion/transitions/book-flip.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/transitions/presentations/book-flip)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/transitions)

### Zoom Blur

Zoom Blur presentation for TransitionSeries, paired with springTiming() or linearTiming().

- ID: `remotion:transitions:zoom-blur`
- Kind: `transition-presentation`
- Package: `@remotion/transitions`
- Import: `import {zoomBlur} from "@remotion/transitions/zoom-blur";`
- Install: `npm install @remotion/transitions`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Motion: [play clip](/assets/remotion/transitions/zoom-blur.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/transitions/presentations/zoom-blur)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/transitions)

### Dreamy Zoom

Dreamy Zoom presentation for TransitionSeries, paired with springTiming() or linearTiming().

- ID: `remotion:transitions:dreamy-zoom`
- Kind: `transition-presentation`
- Package: `@remotion/transitions`
- Import: `import {dreamyZoom} from "@remotion/transitions/dreamy-zoom";`
- Install: `npm install @remotion/transitions`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Motion: [play clip](/assets/remotion/transitions/dreamy-zoom.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/transitions/presentations/dreamy-zoom)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/transitions)

### Film Burn

Film Burn presentation for TransitionSeries, paired with springTiming() or linearTiming().

- ID: `remotion:transitions:film-burn`
- Kind: `transition-presentation`
- Package: `@remotion/transitions`
- Import: `import {filmBurn} from "@remotion/transitions/film-burn";`
- Install: `npm install @remotion/transitions`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Motion: [play clip](/assets/remotion/transitions/film-burn.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/transitions/presentations/film-burn)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/transitions)

### Linear Blur

Linear Blur presentation for TransitionSeries, paired with springTiming() or linearTiming().

- ID: `remotion:transitions:linear-blur`
- Kind: `transition-presentation`
- Package: `@remotion/transitions`
- Import: `import {linearBlur} from "@remotion/transitions/linear-blur";`
- Install: `npm install @remotion/transitions`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Motion: [play clip](/assets/remotion/transitions/linear-blur.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/transitions/presentations/linear-blur)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/transitions)

### Zoom In Out

Zoom In Out presentation for TransitionSeries, paired with springTiming() or linearTiming().

- ID: `remotion:transitions:zoom-in-out`
- Kind: `transition-presentation`
- Package: `@remotion/transitions`
- Import: `import {zoomInOut} from "@remotion/transitions/zoom-in-out";`
- Install: `npm install @remotion/transitions`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Motion: [play clip](/assets/remotion/transitions/zoom-in-out.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/transitions/presentations/zoom-in-out)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/transitions)

### None

None presentation for TransitionSeries, paired with springTiming() or linearTiming().

- ID: `remotion:transitions:none`
- Kind: `transition-presentation`
- Package: `@remotion/transitions`
- Import: `import {none} from "@remotion/transitions/none";`
- Install: `npm install @remotion/transitions`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/transitions/presentations/none)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/transitions)

### Iris

Iris presentation for TransitionSeries, paired with springTiming() or linearTiming().

- ID: `remotion:transitions:iris`
- Kind: `transition-presentation`
- Package: `@remotion/transitions`
- Import: `import {iris} from "@remotion/transitions/iris";`
- Install: `npm install @remotion/transitions`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/transitions/presentations/iris)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/transitions)

### Dissolve

Dissolve presentation for TransitionSeries, paired with springTiming() or linearTiming().

- ID: `remotion:transitions:dissolve`
- Kind: `transition-presentation`
- Package: `@remotion/transitions`
- Import: `import {dissolve} from "@remotion/transitions/dissolve";`
- Install: `npm install @remotion/transitions`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Motion: [play clip](/assets/remotion/transitions/dissolve.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/transitions/presentations/dissolve)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/transitions)

### Ripple

Ripple presentation for TransitionSeries, paired with springTiming() or linearTiming().

- ID: `remotion:transitions:ripple`
- Kind: `transition-presentation`
- Package: `@remotion/transitions`
- Import: `import {ripple} from "@remotion/transitions/ripple";`
- Install: `npm install @remotion/transitions`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Motion: [play clip](/assets/remotion/transitions/ripple.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/transitions/presentations/ripple)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/transitions)

### Crosswarp

Crosswarp presentation for TransitionSeries, paired with springTiming() or linearTiming().

- ID: `remotion:transitions:crosswarp`
- Kind: `transition-presentation`
- Package: `@remotion/transitions`
- Import: `import {crosswarp} from "@remotion/transitions/crosswarp";`
- Install: `npm install @remotion/transitions`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Motion: [play clip](/assets/remotion/transitions/crosswarp.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/transitions/presentations/crosswarp)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/transitions)

### Cross Zoom

Cross Zoom presentation for TransitionSeries, paired with springTiming() or linearTiming().

- ID: `remotion:transitions:cross-zoom`
- Kind: `transition-presentation`
- Package: `@remotion/transitions`
- Import: `import {crossZoom} from "@remotion/transitions/cross-zoom";`
- Install: `npm install @remotion/transitions`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Motion: [play clip](/assets/remotion/transitions/cross-zoom.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/transitions/presentations/cross-zoom)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/transitions)

### Swap

Swap presentation for TransitionSeries, paired with springTiming() or linearTiming().

- ID: `remotion:transitions:swap`
- Kind: `transition-presentation`
- Package: `@remotion/transitions`
- Import: `import {swap} from "@remotion/transitions/swap";`
- Install: `npm install @remotion/transitions`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Motion: [play clip](/assets/remotion/transitions/swap.mp4)
- Documentation: [official docs](https://www.remotion.dev/docs/transitions/presentations/swap)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/transitions)

### Push Cut

Push Cut presentation for TransitionSeries, paired with springTiming() or linearTiming().

- ID: `remotion:transitions:push-cut`
- Kind: `transition-presentation`
- Package: `@remotion/transitions`
- Import: `import {pushCut} from "@remotion/transitions/push-cut";`
- Install: `npm install @remotion/transitions`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/transitions/presentations/push-cut)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/transitions)

## SVG shapes

11 records

### Arrow

Arrow SVG component with animatable geometry, fill, stroke and path controls.

- ID: `remotion:shapes:arrow`
- Kind: `shape-component`
- Package: `@remotion/shapes`
- Import: `import {Arrow} from "@remotion/shapes";`
- Install: `npm install @remotion/shapes`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/shapes/arrow)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/shapes)

### Callout

Callout SVG component with animatable geometry, fill, stroke and path controls.

- ID: `remotion:shapes:callout`
- Kind: `shape-component`
- Package: `@remotion/shapes`
- Import: `import {Callout} from "@remotion/shapes";`
- Install: `npm install @remotion/shapes`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/shapes/callout)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/shapes)

### Circle

Circle SVG component with animatable geometry, fill, stroke and path controls.

- ID: `remotion:shapes:circle`
- Kind: `shape-component`
- Package: `@remotion/shapes`
- Import: `import {Circle} from "@remotion/shapes";`
- Install: `npm install @remotion/shapes`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/shapes/circle)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/shapes)

### Ellipse

Ellipse SVG component with animatable geometry, fill, stroke and path controls.

- ID: `remotion:shapes:ellipse`
- Kind: `shape-component`
- Package: `@remotion/shapes`
- Import: `import {Ellipse} from "@remotion/shapes";`
- Install: `npm install @remotion/shapes`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/shapes/ellipse)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/shapes)

### Heart

Heart SVG component with animatable geometry, fill, stroke and path controls.

- ID: `remotion:shapes:heart`
- Kind: `shape-component`
- Package: `@remotion/shapes`
- Import: `import {Heart} from "@remotion/shapes";`
- Install: `npm install @remotion/shapes`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/shapes/heart)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/shapes)

### Pie

Pie SVG component with animatable geometry, fill, stroke and path controls.

- ID: `remotion:shapes:pie`
- Kind: `shape-component`
- Package: `@remotion/shapes`
- Import: `import {Pie} from "@remotion/shapes";`
- Install: `npm install @remotion/shapes`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/shapes/pie)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/shapes)

### Polygon

Polygon SVG component with animatable geometry, fill, stroke and path controls.

- ID: `remotion:shapes:polygon`
- Kind: `shape-component`
- Package: `@remotion/shapes`
- Import: `import {Polygon} from "@remotion/shapes";`
- Install: `npm install @remotion/shapes`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/shapes/polygon)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/shapes)

### Rect

Rect SVG component with animatable geometry, fill, stroke and path controls.

- ID: `remotion:shapes:rect`
- Kind: `shape-component`
- Package: `@remotion/shapes`
- Import: `import {Rect} from "@remotion/shapes";`
- Install: `npm install @remotion/shapes`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/shapes/rect)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/shapes)

### Spark

Spark SVG component with animatable geometry, fill, stroke and path controls.

- ID: `remotion:shapes:spark`
- Kind: `shape-component`
- Package: `@remotion/shapes`
- Import: `import {Spark} from "@remotion/shapes";`
- Install: `npm install @remotion/shapes`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/shapes/spark)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/shapes)

### Star

Star SVG component with animatable geometry, fill, stroke and path controls.

- ID: `remotion:shapes:star`
- Kind: `shape-component`
- Package: `@remotion/shapes`
- Import: `import {Star} from "@remotion/shapes";`
- Install: `npm install @remotion/shapes`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/shapes/star)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/shapes)

### Triangle

Triangle SVG component with animatable geometry, fill, stroke and path controls.

- ID: `remotion:shapes:triangle`
- Kind: `shape-component`
- Package: `@remotion/shapes`
- Import: `import {Triangle} from "@remotion/shapes";`
- Install: `npm install @remotion/shapes`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/shapes/triangle)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/shapes)

## Rough annotations

7 records

### Box

Hand-drawn box annotation synchronized with Remotion frames.

- ID: `remotion:annotations:box`
- Kind: `annotation-component`
- Package: `@remotion/rough-notation`
- Import: `import {Box} from "@remotion/rough-notation";`
- Install: `npm install @remotion/rough-notation`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/rough-notation/box)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/rough-notation)

### Bracket

Hand-drawn bracket annotation synchronized with Remotion frames.

- ID: `remotion:annotations:bracket`
- Kind: `annotation-component`
- Package: `@remotion/rough-notation`
- Import: `import {Bracket} from "@remotion/rough-notation";`
- Install: `npm install @remotion/rough-notation`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/rough-notation/bracket)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/rough-notation)

### Circle

Hand-drawn circle annotation synchronized with Remotion frames.

- ID: `remotion:annotations:circle`
- Kind: `annotation-component`
- Package: `@remotion/rough-notation`
- Import: `import {Circle} from "@remotion/rough-notation";`
- Install: `npm install @remotion/rough-notation`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/rough-notation/circle)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/rough-notation)

### Crossed Off

Hand-drawn crossed off annotation synchronized with Remotion frames.

- ID: `remotion:annotations:crossed-off`
- Kind: `annotation-component`
- Package: `@remotion/rough-notation`
- Import: `import {CrossedOff} from "@remotion/rough-notation";`
- Install: `npm install @remotion/rough-notation`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/rough-notation/crossed-off)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/rough-notation)

### Highlight

Hand-drawn highlight annotation synchronized with Remotion frames.

- ID: `remotion:annotations:highlight`
- Kind: `annotation-component`
- Package: `@remotion/rough-notation`
- Import: `import {Highlight} from "@remotion/rough-notation";`
- Install: `npm install @remotion/rough-notation`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/rough-notation/highlight)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/rough-notation)

### Strike Through

Hand-drawn strike through annotation synchronized with Remotion frames.

- ID: `remotion:annotations:strike-through`
- Kind: `annotation-component`
- Package: `@remotion/rough-notation`
- Import: `import {StrikeThrough} from "@remotion/rough-notation";`
- Install: `npm install @remotion/rough-notation`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/rough-notation/strike-through)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/rough-notation)

### Underline

Hand-drawn underline annotation synchronized with Remotion frames.

- ID: `remotion:annotations:underline`
- Kind: `annotation-component`
- Package: `@remotion/rough-notation`
- Import: `import {Underline} from "@remotion/rough-notation";`
- Install: `npm install @remotion/rough-notation`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/rough-notation/underline)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/rough-notation)

## Official sound constants

32 records

### Whip

Official Whip sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:whip`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {whip} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/whip)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Whoosh

Official Whoosh sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:whoosh`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {whoosh} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/whoosh)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Page Turn

Official Page Turn sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:page-turn`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {pageTurn} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/page-turn)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### UI Switch

Official UI Switch sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:ui-switch`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {uiSwitch} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/ui-switch)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Mouse Click

Official Mouse Click sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:mouse-click`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {mouseClick} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/mouse-click)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Shutter Modern

Official Shutter Modern sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:shutter-modern`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {shutterModern} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/shutter-modern)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Shutter Old

Official Shutter Old sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:shutter-old`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {shutterOld} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/shutter-old)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Ding

Official Ding sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:ding`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {ding} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/ding)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Bruh

Official Bruh sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:bruh`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {bruh} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/bruh)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Vine Boom

Official Vine Boom sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:vine-boom`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {vineBoom} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/vine-boom)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Windows XP Error

Official Windows XP Error sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:windows-xp-error`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {windowsXpError} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/windows-xp-error)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Fah

Official Fah sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:fah`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {fah} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/fah)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Spongebob Fail

Official Spongebob Fail sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:spongebob-fail`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {spongebobFail} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/spongebob-fail)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### OMG Hell Nah

Official OMG Hell Nah sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:omg-hell-nah`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {omgHellNah} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/omg-hell-nah)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Price Is Right Fail

Official Price Is Right Fail sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:price-is-right-fail`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {priceIsRightFail} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/price-is-right-fail)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Romance Meme

Official Romance Meme sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:romance-meme`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {romanceMeme} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/romance-meme)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Bone Crack

Official Bone Crack sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:bone-crack`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {boneCrack} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/bone-crack)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Anime Wow

Official Anime Wow sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:anime-wow`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {animeWow} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/anime-wow)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Yippee

Official Yippee sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:yippee`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {yippee} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/yippee)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Loading Lag

Official Loading Lag sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:loading-lag`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {loadingLag} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/loading-lag)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Wilhelm Scream

Official Wilhelm Scream sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:wilhelm-scream`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {wilhelmScream} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/wilhelm-scream)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Mac Quack

Official Mac Quack sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:mac-quack`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {macQuack} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/mac-quack)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Skedaddle

Official Skedaddle sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:skedaddle`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {skedaddle} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/skedaddle)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Snapchat Notification

Official Snapchat Notification sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:snapchat-notification`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {snapchatNotification} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/snapchat-notification)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Nelly Ahh

Official Nelly Ahh sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:nelly-ahh`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {nellyAhh} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/nelly-ahh)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Sanctuary Guardian What

Official Sanctuary Guardian What sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:sanctuary-guardian-what`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {sanctuaryGuardianWhat} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/sanctuary-guardian-what)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Minecraft Hurt

Official Minecraft Hurt sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:minecraft-hurt`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {minecraftHurt} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/minecraft-hurt)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Oh My God Vine

Official Oh My God Vine sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:oh-my-god-vine`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {ohMyGodVine} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/oh-my-god-vine)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Illuminati Confirmed

Official Illuminati Confirmed sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:illuminati-confirmed`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {illuminatiConfirmed} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/illuminati-confirmed)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Dramatic Boomer

Official Dramatic Boomer sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:dramatic-boomer`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {dramaticBoomer} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/dramatic-boomer)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Triggered

Official Triggered sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:triggered`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {triggered} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/triggered)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

### Record Scratch

Official Record Scratch sound constant hosted on remotion.media for use with <Audio>.

- ID: `remotion:sound-effects:record-scratch`
- Kind: `sound-effect`
- Package: `@remotion/sfx`
- Import: `import {recordScratch} from "@remotion/sfx";`
- Install: `npm install @remotion/sfx`
- License signal: Remotion License — free and company-license conditions vary; check current terms
- Documentation: [official docs](https://www.remotion.dev/docs/sfx/record-scratch)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/1201aa5524b30a42d82aebcbf92a682b0522144a/packages/sfx)

## Official starter templates

22 records

### Blank

Nothing except an empty canvas.

- ID: `remotion:template:blank`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template blank`
- License signal: No license detected in standalone repository; verify before reuse
- Preview: [open still](/assets/remotion/templates/blank.png)
- Documentation: [official docs](https://www.remotion.dev/templates/blank)
- Source: [GitHub](https://github.com/remotion-dev/template-empty)
- Reuse prompt: Start a Remotion project from the “Blank” template for [SUBJECT]. Nothing except an empty canvas. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### Hello World

A beginner playground with a simple animation.

- ID: `remotion:template:hello-world`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template hello-world`
- License signal: No license detected in standalone repository; verify before reuse
- Preview: [open still](/assets/remotion/templates/hello-world.png)
- Documentation: [official docs](https://www.remotion.dev/templates/hello-world)
- Source: [GitHub](https://github.com/remotion-dev/template-helloworld)
- Reuse prompt: Start a Remotion project from the “Hello World” template for [SUBJECT]. A beginner playground with a simple animation. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### Next.js SaaS

A Next.js application for programmatic video generation.

- ID: `remotion:template:next`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template next`
- License signal: No license detected in standalone repository; verify before reuse
- Preview: [open still](/assets/remotion/templates/next.png)
- Documentation: [official docs](https://www.remotion.dev/templates/next)
- Source: [GitHub](https://github.com/remotion-dev/template-next-app-dir-tailwind)
- Reuse prompt: Start a Remotion project from the “Next.js SaaS” template for [SUBJECT]. A Next.js application for programmatic video generation. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### Next.js · Vercel Sandbox

Render videos on demand through Vercel Sandbox.

- ID: `remotion:template:vercel`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template vercel`
- License signal: No license detected in standalone repository; verify before reuse
- Preview: [open still](/assets/remotion/templates/vercel.png)
- Documentation: [official docs](https://www.remotion.dev/templates/vercel)
- Source: [GitHub](https://github.com/remotion-dev/template-vercel)
- Reuse prompt: Start a Remotion project from the “Next.js · Vercel Sandbox” template for [SUBJECT]. Render videos on demand through Vercel Sandbox. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### Next.js · No Tailwind

Next.js App Router video SaaS without Tailwind CSS.

- ID: `remotion:template:next-no-tailwind`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template next-no-tailwind`
- License signal: No license detected in standalone repository; verify before reuse
- Preview: [open still](/assets/remotion/templates/next-no-tailwind.png)
- Documentation: [official docs](https://www.remotion.dev/templates/next-no-tailwind)
- Source: [GitHub](https://github.com/remotion-dev/template-next-app-dir)
- Reuse prompt: Start a Remotion project from the “Next.js · No Tailwind” template for [SUBJECT]. Next.js App Router video SaaS without Tailwind CSS. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### Next.js · Pages Router

Programmatic video app using the legacy Pages Router.

- ID: `remotion:template:next-pages-dir`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template next-pages-dir`
- License signal: No license detected in standalone repository; verify before reuse
- Preview: [open still](/assets/remotion/templates/next-pages-dir.png)
- Documentation: [official docs](https://www.remotion.dev/templates/next-pages-dir)
- Source: [GitHub](https://github.com/remotion-dev/template-next-pages-dir)
- Reuse prompt: Start a Remotion project from the “Next.js · Pages Router” template for [SUBJECT]. Programmatic video app using the legacy Pages Router. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### Recorder

A browser-based video production and screen recording tool.

- ID: `remotion:template:recorder`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template recorder`
- License signal: No license detected in standalone repository; verify before reuse
- Preview: [open still](/assets/remotion/templates/recorder.png)
- Documentation: [official docs](https://www.remotion.dev/templates/recorder)
- Source: [GitHub](https://github.com/remotion-dev/recorder)
- Reuse prompt: Start a Remotion project from the “Recorder” template for [SUBJECT]. A browser-based video production and screen recording tool. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### Prompt to Motion Graphics

SaaS starter for AI-generated motion graphics.

- ID: `remotion:template:prompt-to-motion-graphics`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template prompt-to-motion-graphics`
- License signal: No license detected in standalone repository; verify before reuse
- Preview: [open still](/assets/remotion/templates/prompt-to-motion-graphics.png)
- Documentation: [official docs](https://www.remotion.dev/templates/prompt-to-motion-graphics)
- Source: [GitHub](https://github.com/remotion-dev/template-prompt-to-motion-graphics-saas)
- Reuse prompt: Start a Remotion project from the “Prompt to Motion Graphics” template for [SUBJECT]. SaaS starter for AI-generated motion graphics. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### JavaScript

The default starter animation written in plain JavaScript.

- ID: `remotion:template:javascript`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template javascript`
- License signal: No license detected in standalone repository; verify before reuse
- Preview: [open still](/assets/remotion/templates/javascript.png)
- Documentation: [official docs](https://www.remotion.dev/templates/javascript)
- Source: [GitHub](https://github.com/remotion-dev/template-helloworld-javascript)
- Reuse prompt: Start a Remotion project from the “JavaScript” template for [SUBJECT]. The default starter animation written in plain JavaScript. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### Render Server

Express.js server for rendering Remotion media.

- ID: `remotion:template:render-server`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template render-server`
- License signal: No license detected in standalone repository; verify before reuse
- Preview: [open still](/assets/remotion/templates/render-server.png)
- Documentation: [official docs](https://www.remotion.dev/templates/render-server)
- Source: [GitHub](https://github.com/remotion-dev/template-render-server)
- Reuse prompt: Start a Remotion project from the “Render Server” template for [SUBJECT]. Express.js server for rendering Remotion media. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### Electron

Desktop app for locally rendering Remotion videos.

- ID: `remotion:template:electron`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template electron`
- License signal: No license detected in standalone repository; verify before reuse
- Preview: [open still](/assets/remotion/templates/electron.png)
- Documentation: [official docs](https://www.remotion.dev/templates/electron)
- Source: [GitHub](https://github.com/remotion-dev/template-electron)
- Reuse prompt: Start a Remotion project from the “Electron” template for [SUBJECT]. Desktop app for locally rendering Remotion videos. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### React Router 7

Video SaaS template with React Router and Lambda.

- ID: `remotion:template:react-router`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template react-router`
- License signal: No license detected in standalone repository; verify before reuse
- Preview: [open still](/assets/remotion/templates/react-router.png)
- Documentation: [official docs](https://www.remotion.dev/templates/react-router)
- Source: [GitHub](https://github.com/remotion-dev/template-react-router)
- Reuse prompt: Start a Remotion project from the “React Router 7” template for [SUBJECT]. Video SaaS template with React Router and Lambda. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### 3D

React Three Fiber starter for Remotion 3D scenes.

- ID: `remotion:template:three`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template three`
- License signal: MIT
- Preview: [open still](/assets/remotion/templates/three.png)
- Documentation: [official docs](https://www.remotion.dev/templates/three)
- Source: [GitHub](https://github.com/remotion-dev/template-three)
- Reuse prompt: Start a Remotion project from the “3D” template for [SUBJECT]. React Three Fiber starter for Remotion 3D scenes. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### Stills

Dynamic PNG and JPEG generation with a built-in server.

- ID: `remotion:template:still`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template still`
- License signal: No license detected in standalone repository; verify before reuse
- Preview: [open still](/assets/remotion/templates/still.png)
- Documentation: [official docs](https://www.remotion.dev/templates/still)
- Source: [GitHub](https://github.com/remotion-dev/template-still)
- Reuse prompt: Start a Remotion project from the “Stills” template for [SUBJECT]. Dynamic PNG and JPEG generation with a built-in server. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### Audiogram

Podcast captions and waveform visualization.

- ID: `remotion:template:audiogram`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template audiogram`
- License signal: No license detected in standalone repository; verify before reuse
- Preview: [open still](/assets/remotion/templates/audiogram.png)
- Documentation: [official docs](https://www.remotion.dev/templates/audiogram)
- Source: [GitHub](https://github.com/remotion-dev/template-audiogram)
- Reuse prompt: Start a Remotion project from the “Audiogram” template for [SUBJECT]. Podcast captions and waveform visualization. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### Music Visualization

Text, spectrum and waveform visuals for music clips.

- ID: `remotion:template:music-visualization`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template music-visualization`
- License signal: No license detected in standalone repository; verify before reuse
- Preview: [open still](/assets/remotion/templates/music-visualization.png)
- Documentation: [official docs](https://www.remotion.dev/templates/music-visualization)
- Source: [GitHub](https://github.com/remotion-dev/template-music-visualization)
- Reuse prompt: Start a Remotion project from the “Music Visualization” template for [SUBJECT]. Text, spectrum and waveform visuals for music clips. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### Prompt to Video

Generate a narrated image story from a prompt.

- ID: `remotion:template:prompt-to-video`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template prompt-to-video`
- License signal: No license detected in standalone repository; verify before reuse
- Preview: [open still](/assets/remotion/templates/prompt-to-video.png)
- Documentation: [official docs](https://www.remotion.dev/templates/prompt-to-video)
- Source: [GitHub](https://github.com/remotion-dev/template-prompt-to-video)
- Reuse prompt: Start a Remotion project from the “Prompt to Video” template for [SUBJECT]. Generate a narrated image story from a prompt. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### Skia

React Native Skia starter for advanced graphics.

- ID: `remotion:template:skia`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template skia`
- License signal: No license detected in standalone repository; verify before reuse
- Preview: [open still](/assets/remotion/templates/skia.png)
- Documentation: [official docs](https://www.remotion.dev/templates/skia)
- Source: [GitHub](https://github.com/remotion-dev/template-skia)
- Reuse prompt: Start a Remotion project from the “Skia” template for [SUBJECT]. React Native Skia starter for advanced graphics. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### Overlay

Transparent overlays for editing software.

- ID: `remotion:template:overlay`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template overlay`
- License signal: No license detected in standalone repository; verify before reuse
- Preview: [open still](/assets/remotion/templates/overlay.png)
- Documentation: [official docs](https://www.remotion.dev/templates/overlay)
- Source: [GitHub](https://github.com/remotion-dev/template-overlay)
- Reuse prompt: Start a Remotion project from the “Overlay” template for [SUBJECT]. Transparent overlays for editing software. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### Code Hike

Beautiful syntax-aware code snippet animations.

- ID: `remotion:template:code-hike`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template code-hike`
- License signal: No license detected in standalone repository; verify before reuse
- Preview: [open still](/assets/remotion/templates/code-hike.png)
- Documentation: [official docs](https://www.remotion.dev/templates/code-hike)
- Source: [GitHub](https://github.com/remotion-dev/template-code-hike)
- Reuse prompt: Start a Remotion project from the “Code Hike” template for [SUBJECT]. Beautiful syntax-aware code snippet animations. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### Stargazer

Celebrate repository stars with an animated video.

- ID: `remotion:template:stargazer`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template stargazer`
- License signal: Remotion License — check current terms
- Preview: [open still](/assets/remotion/templates/stargazer.png)
- Documentation: [official docs](https://www.remotion.dev/templates/stargazer)
- Source: [GitHub](https://github.com/remotion-dev/remotion/tree/main/packages/template-stargazer)
- Reuse prompt: Start a Remotion project from the “Stargazer” template for [SUBJECT]. Celebrate repository stars with an animated video. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

### TikTok Captions

Generate word-by-word captions using Whisper.cpp.

- ID: `remotion:template:tiktok`
- Kind: `starter-template`
- Package: `create-video`
- Install: `npx create-video@latest --template tiktok`
- License signal: No license detected in standalone repository; verify before reuse
- Preview: [open still](/assets/remotion/templates/tiktok.png)
- Documentation: [official docs](https://www.remotion.dev/templates/tiktok)
- Source: [GitHub](https://github.com/remotion-dev/template-tiktok)
- Reuse prompt: Start a Remotion project from the “TikTok Captions” template for [SUBJECT]. Generate word-by-word captions using Whisper.cpp. Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.

## Community libraries

21 records

### Remocn

Copy-paste Remotion registry covering typography, shaders, transitions, UI blocks, charts and social cards.

- ID: `remotion:community:remocn:remocn`
- Kind: `community-library`
- Install: `git clone https://github.com/Remocn/remocn.git`
- License signal: MIT
- Preview: [open still](/assets/remotion/community/remocn.png)
- Source: [GitHub](https://github.com/Remocn/remocn)
- Reuse prompt: Use Remocn to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (Soft Blur In, Shader Mesh Gradient, Swirl Dissolve), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.

### RVE Remotion Templates

Nine-category collection of data, text, backgrounds, transitions, branding, intros and media layouts.

- ID: `remotion:community:reactvideoeditor:remotion-templates`
- Kind: `community-library`
- Install: `git clone https://github.com/reactvideoeditor/remotion-templates.git`
- License signal: MIT stated in README; no detected license file
- Source: [GitHub](https://github.com/reactvideoeditor/remotion-templates)
- Reuse prompt: Use RVE Remotion Templates to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (Bar Chart, Glitch Text, Matrix Rain), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.

### Remotion Bits

Package, CLI, jsrepo and MCP-discoverable components for text, counters, particles, gradients and 3D scenes.

- ID: `remotion:community:av:remotion-bits`
- Kind: `community-library`
- Install: `git clone https://github.com/av/remotion-bits.git`
- License signal: MIT stated in README; no detected license file
- Preview: [open still](/assets/remotion/community/remotion-bits.png)
- Source: [GitHub](https://github.com/av/remotion-bits)
- Reuse prompt: Use Remotion Bits to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (Animated Text, Particle System, Scene 3D), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.

### Remotion Animated

An Animated wrapper plus Fade, Move, Rotate, Scale and Size animation primitives.

- ID: `remotion:community:stefanwittwer:remotion-animated`
- Kind: `community-library`
- Install: `git clone https://github.com/stefanwittwer/remotion-animated.git`
- License signal: MIT
- Source: [GitHub](https://github.com/stefanwittwer/remotion-animated)
- Reuse prompt: Use Remotion Animated to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (Animated, Fade, Move), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.

### Video Shotcraft

Agent-oriented cinematic shot system with 161 motion previews and a production-ready Remotion template.

- ID: `remotion:community:vincentwei1021:video-shotcraft`
- Kind: `community-library`
- Install: `git clone https://github.com/Vincentwei1021/video-shotcraft.git`
- License signal: Apache-2.0; bundled media has separate attribution terms
- Source: [GitHub](https://github.com/Vincentwei1021/video-shotcraft)
- Reuse prompt: Use Video Shotcraft to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (Deck Deal Fly-in, Row Embed, Spotlight Hero Card), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.

### Remotion Templates Collection

A research index spanning captions, audio visualizers, effects, 3D, deployment and social video sources.

- ID: `remotion:community:ali-abassi:remotion-templates`
- Kind: `community-library`
- Install: `git clone https://github.com/ali-abassi/remotion-templates.git`
- License signal: No license detected; linked projects vary
- Source: [GitHub](https://github.com/ali-abassi/remotion-templates)
- Reuse prompt: Use Remotion Templates Collection to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (Remotion Subtitles, Audio Visualizers, GLTF Example), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.

### Remotion UI

Registry-first primitives, scenes and compositions with a CLI and machine-readable agent indexes.

- ID: `remotion:community:riaz37:remotion-ui`
- Kind: `community-library`
- Install: `npx remotion-ui@latest init my-video`
- License signal: MIT
- Source: [GitHub](https://github.com/riaz37/remotion-ui)
- Reuse prompt: Use Remotion UI to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (Social Clip, Captions, Charts), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.

### Remotion Scenes

Large scene library covering text, shapes, transitions, effects, UI, themes, particles and cinematic motion.

- ID: `remotion:community:lifeprompt-team:remotion-scenes`
- Kind: `community-library`
- Install: `npx degit lifeprompt-team/remotion-scenes my-video`
- License signal: MIT
- Source: [GitHub](https://github.com/lifeprompt-team/remotion-scenes)
- Reuse prompt: Use Remotion Scenes to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (Text Kinetic, Liquid Morph, VHS Effect), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.

### Clippkit

Reusable intros, text effects, transitions and complete video scenes with documentation previews.

- ID: `remotion:community:reactvideoeditor:clippkit`
- Kind: `community-library`
- Install: `git clone https://github.com/reactvideoeditor/clippkit.git`
- License signal: MIT
- Preview: [open still](/assets/remotion/community/clippkit.png)
- Source: [GitHub](https://github.com/reactvideoeditor/clippkit)
- Reuse prompt: Use Clippkit to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (Hero Intros, Split-screen Layouts, Text Effects), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.

### Curvable Motion

Deterministic, prop-driven text, background and composite launch scenes distributed as a package.

- ID: `remotion:community:curvable:motion`
- Kind: `community-library`
- Install: `npm install @curvable/motion remotion react`
- License signal: MIT
- Preview: [open still](/assets/remotion/community/curvable-motion.gif)
- Source: [GitHub](https://github.com/Curvable/motion)
- Reuse prompt: Use Curvable Motion to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (Typewriter, Cascading Text, Grainient), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.

### Editor Pro Max

Agent-driven video editor kit with 25 reusable components and 10 ready-made compositions.

- ID: `remotion:community:hainrixz:editor-pro-max`
- Kind: `community-library`
- Install: `git clone https://github.com/Hainrixz/editor-pro-max.git`
- License signal: MIT; Remotion and dependencies retain their own terms
- Preview: [open still](/assets/remotion/community/editor-pro-max.png)
- Source: [GitHub](https://github.com/Hainrixz/editor-pro-max)
- Reuse prompt: Use Editor Pro Max to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (TikTok, Presentation, Testimonial), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.

### Claude Code Video Toolkit

Highly adopted AI-native Remotion workspace with reusable components, branded themes, product-demo templates, browser capture and scene review.

- ID: `remotion:community:digitalsamba:claude-code-video-toolkit`
- Kind: `community-library`
- GitHub stars at research date: 1885
- Last push observed: 2026-07-06
- Adoption signal: 1.9K GitHub stars · active Jul 2026
- Install: `git clone https://github.com/digitalsamba/claude-code-video-toolkit.git`
- License signal: MIT; Remotion retains its own terms
- Preview: [open still](/assets/remotion/community/claude-code-video-toolkit.gif)
- Source: [GitHub](https://github.com/digitalsamba/claude-code-video-toolkit)
- Reuse prompt: Use Claude Code Video Toolkit to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (Product Demo, Sprint Review, Glitch Transition), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.

### Short Video Maker

Popular REST and MCP workflow for generating captioned TikTok, Reels and YouTube Shorts with Remotion.

- ID: `remotion:community:gyoridavid:short-video-maker`
- Kind: `community-library`
- GitHub stars at research date: 1258
- Last push observed: 2025-06-21
- Adoption signal: 1.3K GitHub stars · established short-form workflow
- Install: `git clone https://github.com/gyoridavid/short-video-maker.git`
- License signal: MIT; generated media terms vary
- Preview: [open still](/assets/remotion/community/short-video-maker.jpg)
- Source: [GitHub](https://github.com/gyoridavid/short-video-maker)
- Reuse prompt: Use Short Video Maker to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (TikTok Short, Instagram Reel, YouTube Short), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.

### Brainrot.js

Modern text-to-video generator for fast-paced character explainers, mobile layouts and meme-native educational clips.

- ID: `remotion:community:noahgsolomon:brainrot.js`
- Kind: `community-library`
- GitHub stars at research date: 956
- Last push observed: 2026-04-25
- Adoption signal: 956 GitHub stars · active Apr 2026
- Install: `git clone https://github.com/noahgsolomon/brainrot.js.git`
- License signal: MIT; source media and voices require separate review
- Source: [GitHub](https://github.com/noahgsolomon/brainrot.js)
- Reuse prompt: Use Brainrot.js to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (Character Explainer, Mobile Captions, Gameplay Background), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.

### Motion Skills

Installable motion-design knowledge covering kinetic typography, data visualization, explainers, WebGL, social video and Remotion craft.

- ID: `remotion:community:iart-ai:motion-skills`
- Kind: `community-library`
- GitHub stars at research date: 327
- Last push observed: 2026-06-30
- Adoption signal: 327 GitHub stars · active Jun 2026
- Install: `npx skills add iart-ai/motion-skills`
- License signal: MIT
- Preview: [open still](/assets/remotion/community/motion-skills.gif)
- Source: [GitHub](https://github.com/iart-ai/motion-skills)
- Reuse prompt: Use Motion Skills to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (Kinetic Type, Data Viz, Explainer), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.

### Marketing Studio

Agent-driven launch suite producing logo reveals, product demos, launch films, social clips and animated Open Graph assets.

- ID: `remotion:community:ucsandman:marketing-studio`
- Kind: `community-library`
- GitHub stars at research date: 203
- Last push observed: 2026-07-13
- Adoption signal: 203 GitHub stars · active Jul 2026
- Install: `git clone https://github.com/ucsandman/marketing-studio.git`
- License signal: MIT; Blender and Remotion dependencies retain their own terms
- Preview: [open still](/assets/remotion/community/marketing-studio.gif)
- Source: [GitHub](https://github.com/ucsandman/marketing-studio)
- Reuse prompt: Use Marketing Studio to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (Logo Reveal, Product Demo, Launch Video), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.

### Paper Collage Video

Configuration-driven layered-paper Remotion workflow with parallax, registered paper transitions, human checkpoints and technical acceptance.

- ID: `remotion:community:cyberlesterr:paper-collage-video`
- Kind: `community-library`
- GitHub stars at research date: 152
- Last push observed: 2026-07-27
- Adoption signal: 152 GitHub stars · active Jul 2026
- Install: `git clone https://github.com/cyberlesterr/paper-collage-video.git`
- License signal: MIT; provider and generated-media terms vary
- Source: [GitHub](https://github.com/cyberlesterr/paper-collage-video)
- Reuse prompt: Use Paper Collage Video to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (Paper Cutout, Layered Parallax, Editorial Title), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.

### 30x Video

Taste-led website-to-launch-video skill tested across twelve brands, with a deterministic Remotion scaffold, shaders, captions and review gates.

- ID: `remotion:community:norahe0304-art:30x-video`
- Kind: `community-library`
- GitHub stars at research date: 61
- Last push observed: 2026-07-09
- Adoption signal: 61 GitHub stars · active Jul 2026
- Install: `npx skills add norahe0304-art/30x-video`
- License signal: MIT; captured website assets retain their owners' terms
- Source: [GitHub](https://github.com/norahe0304-art/30x-video)
- Reuse prompt: Use 30x Video to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (SaaS Launch, Editorial World, Shader Scene), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.

### Locomotion

Fast-growing set of production-oriented Remotion 4 templates for SaaS, text animation, data visualization and product tours.

- ID: `remotion:community:locomotion-pro:locomotion`
- Kind: `community-library`
- GitHub stars at research date: 7
- Last push observed: 2026-04-01
- Adoption signal: 67 templates · active Apr 2026
- Install: `git clone https://github.com/locomotion-pro/locomotion.git`
- License signal: No license detected; verify every template before reuse
- Preview: [open still](/assets/remotion/community/locomotion.gif)
- Source: [GitHub](https://github.com/locomotion-pro/locomotion)
- Reuse prompt: Use Locomotion to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (SaaS Hero, Product Tour, Data Viz), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.

### JSON Render · Remotion

Widely adopted generative-UI framework with a Remotion renderer, typed timeline schema, tracks, clips, audio and a standard component catalog.

- ID: `remotion:community:vercel-labs:json-render`
- Kind: `community-library`
- GitHub stars at research date: 15809
- Last push observed: 2026-07-08
- Adoption signal: 15.8K GitHub stars · active Jul 2026
- Install: `npm install @json-render/core @json-render/remotion @remotion/player`
- License signal: Apache-2.0
- Source: [GitHub](https://github.com/vercel-labs/json-render)
- Reuse prompt: Use JSON Render · Remotion to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (Title Card, Timeline Tracks, Typed Clips), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.

### Video Podcast Maker

Current 4K narrated-video system with a manifest asset engine, word-level subtitles and Remotion composition for long-form and podcast formats.

- ID: `remotion:community:agents365-ai:video-podcast-maker`
- Kind: `community-library`
- GitHub stars at research date: 1512
- Last push observed: 2026-08-01
- Adoption signal: 1.5K GitHub stars · active Aug 2026
- Install: `git clone https://github.com/Agents365-ai/video-podcast-maker.git`
- License signal: No detected SPDX licence; verify before reuse
- Preview: [open still](/assets/remotion/community/video-podcast-maker.gif)
- Source: [GitHub](https://github.com/Agents365-ai/video-podcast-maker)
- Reuse prompt: Use Video Podcast Maker to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (Video Podcast, 4K Narration, Word Captions), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.
