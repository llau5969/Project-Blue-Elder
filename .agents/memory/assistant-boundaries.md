---
name: Assistant safety and voice boundaries
description: Consent, resource accuracy, and audio-model constraints for Blue Neighbor
---
The assistant is tap-to-speak, not an always-listening wake-word service. It may open reviewed app screens, but must not place calls, change medication or reminders, or automatically open external websites.

**Why:** Older adults must not mistake conversational navigation for emergency dispatch or completed healthcare actions. Background recording would also conflict with the privacy promise.

**How to apply:** Stop/discard recordings and cancel stale requests on exit or backgrounding. Keep phone calls manual. Send only the current question, never private reminder records or saved-item contents.

Additional resource suggestions use reviewed directory destinations and must not imply a live search, verified opening hours, confirmed eligibility, or service availability.

**Why:** Plausible but invented resource details could prevent users from getting real assistance.

**How to apply:** Extend the reviewed catalog rather than trusting model-generated URLs; require a tap for external resources.

The audio model rejects requests with both text-only input and text-only output. It accepts text input with audio output enabled and a forced function call that returns a navigation plan without generating speech.

**Why:** A real request returned a model validation error for the text-only configuration; the forced-function configuration worked for typed and recorded questions.

**How to apply:** Preserve the single audio-model approach unless deliberately changing voice providers; spoken answer playback is separately requested by the user.
