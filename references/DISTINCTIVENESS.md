# Distinctiveness checklist

Required before delivery. All seven items are critical. Record one row per item with a status (CHECKED_MANUALLY, NOT_RUN, FAILED), evidence (page quote or screenshot filename, and relevant source/section rationale) and explanation. No yes/no answers; if evidence is unavailable, record NOT_RUN and why. A failed or unrun critical item prevents ready status.

| Review item | Evidence required |
|---|---|
| Cover the logo: could this page belong to any competitor? | Screenshot filename with logo covered and explanation of remaining business-specific signals. |
| Swap in another brand name: does the page still read correctly? | Quote before and after substitution; explain which real detail breaks or fails to break the substitution. |
| Is every headline specific to this business? | Quote each headline and identify its concrete subject or necessary functional role. |
| Does each layout change have a content reason? | Cite the screenshot/section and its written content-to-layout reason. |
| Is typography justified by the subject? | Cite screenshot and the recorded audience/subject rationale for heading/body pairing. |
| Would the page work without its decorative layer? | Cite screenshot with decoration disabled and explain remaining hierarchy, content and actions. |
| List every place where placeholder or generic copy remains. | Quote each location; if none, list the reviewed sections and representative quotes. |

Run `node wdi.mjs distinct page.html` for mechanical signals only. A flag is a review prompt; a clean scan is not a visual or taste judgment, quality proof or authorship detector. It cannot see computed CSS, actual visual hierarchy, runtime DOM, imagery, factual provenance, habitual three-part rhetoric or whether a pattern genuinely serves the content. Record reasons for legitimate repetition instead of changing layout just to evade flags.

The CLI returns exit 0 for a completed advisory scan (including findings); malformed input or unreadable files exit nonzero. It flags two or more adjacent label/heading pairs and three or more identical section element trees; these are review thresholds, not prohibitions on useful repetition. It does not parse a browser DOM or computed styles. Use the checklist to resolve the remaining questions.
