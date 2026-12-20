export type Lab = {
  id: string, group: string, title: string, image: string, purpose: string, test: string[],
  observe: string, links: [string, string][]
}

export const labs: Lab[] = [
  {
    id: 'planetary', group: 'Worlds', title: 'Planetary Studio', image: 'nerea',
    purpose: 'Edit a world profile and compare how it looks from orbit, on approach and at ground level.',
    test: ['Select a rocky destination in Helion and inspect its default profile.', 'Change one relief or weather control. Switch from Orbit to Approach, then Ground when available.', 'Revert the edit and compare the same ridge. Save a profile only if you want to keep it in this browser.'],
    observe: 'The large landforms should agree across views. Nerea retains its detailed native terrain. Gas giants have no ground mode.',
    links: [['Planetary Studio', '#planet-studio'], ['System view', '']],
  },
  {
    id: 'terrain', group: 'Worlds', title: 'Terrain Studio', image: 'track',
    purpose: 'Compare the planet renderer with a candidate landscape on a matched 1.41 km route.',
    test: ['Open the valley roadside and choose a fixed render width and sun angle.', 'Change one effect in view B, such as grass density, contact shadows or road wear.', 'Run the matched A/B test. Export the measurements, reverse the order where possible and repeat after warm-up.'],
    observe: 'Inspect the edge of the road, crown transitions and distant peaks. Compare p95 frame time and GPU time alongside the image.',
    links: [['Valley roadside', 'terrain-studio.html#detail'], ['Summits', 'terrain-studio.html#summits'], ['Meadow', 'terrain-studio.html#meadow']],
  },
  {
    id: 'wildlife', group: 'Worlds', title: 'Wildlife Studio', image: 'veyrak',
    purpose: 'Inspect skinning, joint weights, locomotion and detail levels across ten species profiles.',
    test: ['Choose a species, slow playback and switch from Skin to Skeleton.', 'Check the weights near a bending joint. Compare the three detail levels in motion.', 'Visit its habitat to check ground contact, spacing and scale. Reset local adjustments after the comparison.'],
    observe: 'A moving limb should carry its skin through the entire cycle. Watch for detached joints, sliding feet and sudden changes of silhouette.',
    links: [['Wildlife Studio', 'wildlife.html'], ['Deer meadow', '#deer-meadow']],
  },
  {
    id: 'characters', group: 'Characters', title: 'Character Studio', image: 'mira',
    purpose: 'Inspect Rowan and Mira from the skeleton out to expression controls, terrain contact and camera framing.',
    test: ['Select Mira and inspect the face, hands and full rig. Compare the same movement with Rowan.', 'Open the ridge and hold W without sprinting. Follow the boots and wrists through the steep section.', 'Use V to change views. Turn beside a tree after the crest and watch the camera independently of the gait.'],
    observe: 'Hand support should fade as the slope clears. Walking pace should return gradually. A camera inside its framing limits can still be occluded by a branch.',
    links: [['Character Studio', 'characters.html'], ['Ridge climb', '#mira-climb'], ['Follow view', '#mira'], ['Front view', '#mira-front']],
  },
  {
    id: 'traversal', group: 'Characters', title: 'Traversal playground', image: 'playground',
    purpose: 'Replay a vault, mantle, ladder or bar transfer with controlled geometry and a known gravity setting.',
    test: ['On the standard lane, pause at Grab and scrub forward through Pull-up.', 'Select the adaptive ledge, set Earth gravity and try 2.04 m with both rigs. Compare again at 2.60 m.', 'Switch to arched bars and inspect one wrist at a time. Trigger a fall during a transfer.'],
    observe: 'Reach should depend on the rig and approach. At 2.04 m the guide records Mira outside reach and Rowan gripping. Check the release and landing separately.',
    links: [['Standard lane', 'characters.html#playground'], ['Adaptive ledge', 'characters.html?layout=ledge#playground'], ['Arched bars', 'characters.html?layout=barsArc#playground']],
  },
  {
    id: 'dialogue', group: 'Characters', title: 'Dialogue & voice', image: 'valley',
    purpose: 'Direct a conversation between the two crew members and place it on the terrace at Meridian.',
    test: ['In Character Studio, open Dialogue and write a short exchange. Choose a speaker and an expression for each line.', 'Use a sample first. Optional Qwen direction requires WebGPU. Local Chatterbox generation can download about 1 GB of voice data plus any separate language model.', 'Play the exchange, then apply it to Meridian and visit the terrace.'],
    observe: 'Compare turn timing, mouth motion and emotion against the audio. Check the frame time while generation is running on the same device.',
    links: [['Character Studio', 'characters.html'], ['Meridian terrace', '#hq-terrace']],
  },
  {
    id: 'buildings', group: 'Structures', title: 'Building Studio', image: 'canopy',
    purpose: 'Test a parametric tower at flight distance and close enough to inspect its structure.',
    test: ['Choose a style. Adjust height and diameter, then compare the structure at Near, Medium and Far.', 'Move the sun across the facade and switch to night lighting. Check glass, floor edges and support thickness.', 'Export the design as JSON. Open the corresponding level to inspect a walkable interior.'],
    observe: 'Compare silhouette, seams and light leakage at each distance. Local building edits leave the deployed planet unchanged. The image shows a Hydroponics interior.',
    links: [['Building Studio', 'studio.html'], ['Crescent Tower', 'level.html?level=crescent'], ['Kestrel', 'level.html?level=cargo']],
  },
  {
    id: 'levels', group: 'Structures', title: 'Level Studio', image: 'farm',
    purpose: 'Walk through modular levels, inspect door and floor collision, and operate interactive systems.',
    test: ['At Meridian Headquarters change a room module, its adjoining doorway and the canal width.', 'Walk from the quay to the skybridge, then out to the terrace. Repeat with night lighting.', 'Load Hydroponics 03. Test a lift stop and inspect a crop after harvest. In UI Terminal 01, check how the panel acquires and releases input.'],
    observe: 'A traversable doorway should match its collision opening. A rider should remain supported on the lift, and harvested plants should follow the growth state.',
    links: [['Meridian HQ', 'level.html'], ['Hydroponics 03', 'level.html?level=hydroponics'], ['UI Terminal 01', 'level.html?level=terminal']],
  },
  {
    id: 'hangar', group: 'Structures', title: 'Hangar 06', image: 'course',
    purpose: 'Run a repeatable traversal sequence with material, lighting and gravity controls.',
    test: ['Start Test run and record a pass. Repeat using free play with WASD, Shift and Space, or use a gamepad.', 'Press M to compare UV-mapped PBR and procedural materials from the same view. Vary grime and scratches.', 'Repeat under Earth, Nerea and Selene gravity. Check the approach, grip and landing at each setting.'],
    observe: 'The flight time changes with gravity. Compare support at take-off and landing independently of the material treatment. The illustration shows the related traversal course.',
    links: [['Hangar 06', 'hangar.html'], ['Traversal playground', 'characters.html#playground']],
  },
  {
    id: 'flight', group: 'Performance', title: 'Flight & headset tests', image: 'valley-air',
    purpose: 'Profile an approach, capture the same camera path and test stereo presentation separately.',
    test: ['Open flight tools with F8. Record a route and repeat it after warm-up with the same resolution and graphics preset.', 'Inspect slow frames alongside worker activity, terrain waits, CPU and GPU samples. Change one setting and repeat.', 'Open VR settings and check stereo preview first. On compatible hardware test tracking, recentering, frame pacing and session exit.'],
    observe: 'Track p95 and p99 alongside the average. Desktop stereo validates a presentation path. Headset motion, comfort and sustained timing require a device run.',
    links: [['Engine preview', ''], ['VR settings', '#vr-settings'], ['Ride the road', '#cycle']],
  },
]
