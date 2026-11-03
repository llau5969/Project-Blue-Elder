---
name: Browser video compatibility
description: Preview browser codec support can differ from native devices
---
A valid MP4 response does not guarantee playback in the preview browser. Some preview Chromium builds lack H.264 decoding even when native phones support the same file.

**Why:** A valid, small H.264 MP4 fetched with HTTP 200 still produced media error 4; the browser reported H.264 unsupported and VP9 WebM supported.

**How to apply:** Check the video element's current source, fetch status, and `canPlayType` before changing asset routing. Provide a supported web codec while retaining native-compatible media.
