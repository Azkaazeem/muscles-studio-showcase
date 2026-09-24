# Premium Motion and Male-Only Visuals

## What will change
- Replace every female photo reference with existing or newly generated male gym imagery, including About, Blog, Trainers, and homepage visuals.
- Add a reusable GSAP motion system for page entrances, scroll reveals, image movement, counters, cards, headings, and calls to action.
- Upgrade the homepage with a more cinematic opening sequence, layered image motion, section transitions, and subtle interactive depth while keeping the layout clean.
- Extend the same premium motion language across Courses, Trainers, Blog, About, and Contact.
- Respect reduced-motion preferences so the site remains comfortable and accessible.

## Visual direction
- Keep the established black, yellow, and white industrial gym identity.
- Use strong, deliberate movement rather than decorative effects: staggered type, image reveals, controlled parallax, and subtle card lift.
- Keep all demo people male until the gym provides its own photography.

## Technical details
- Continue with the installed GSAP and ScrollTrigger packages; Three.js will not be added because this design does not need a 3D scene to achieve the requested premium result.
- Centralize animation setup in reusable hooks/helpers to avoid repeated page code and ensure cleanup on navigation.
- Validate desktop and mobile layouts, theme switching, page navigation, and browser console after implementation.
