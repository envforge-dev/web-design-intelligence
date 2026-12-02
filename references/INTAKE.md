# Intake brief schema

Run `node wdi.mjs intake brief.json` before building. Exit 1 means critical declarations or local files are missing; exit 0 means declarations are complete, not that they are true or approved. Request the missing items and use the shot list if photographs are absent. Preview-only work requires explicit authorization and an incomplete label.

| Field | Requirement |
|---|---|
| siteKind | physical-product, software, service or other |
| name, offer, audience, visitorQuestion, goal | Client-confirmed text |
| logo | {src, alt, credit, approved:true}; local relative image |
| brandColours | Array of approved six-digit hex colours |
| productPhotos | Array of {src, alt, credit, approved:true}; required for physical products (existing primaryImage accepted as one photo) |
| realUsePhotos | Same asset objects; installation, completed work, venue, or actual software screenshot, required for all kinds |
| model, specifications | Physical product model and non-empty [{label,value,source,verified:true}] from actual documentation |
| specificationsNotApplicable | Non-product explanation if specifications do not apply; otherwise request them |
| clientText | Non-empty array of actual client quotes or approved existing text |
| faqs | Non-empty [{question,answer}] from actual customer questions |
| customerQuestions | Non-empty array of actual customer questions |
| contact, serviceArea, contactVerified | Actual email/phone/HTTPS contact, named coverage and true confirmation |

Keep assets under the brief directory; the CLI checks local paths only, rejects outside paths/symlinks and does not fetch remote assets. It does not inspect image bytes or prove the declarations. Keep original rights and documentation records. Explicitly review relevance, including if a service has no photographs: request actual work evidence rather than fabricate images. Existing render fields (sections, contact URL/mailto) remain unchanged; this is a separate pre-build gate, not a migration of the prototype renderer.

The shot list includes subject, angle, scale reference, lighting, background, image count and separate desktop/mobile orientation. Adapt it to the actual product or service before commissioning photography.
