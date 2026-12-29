/* Four-Stroke Internal Combustion Engine Cycle — Listening Part 2 (from the channel's videos). Format: listening-src/part/index.js */
module.exports = {
  key: "video-four-stroke-engine",
  title: "Four-Stroke Internal Combustion Engine Cycle",
  section: 2,
  plan: 'max',
  cardTypes: ["Diagram Labelling"],
  images: [],
  cover: "/assets/img/listening-part/four-stroke-engine-diagram.svg",
  groups: [
    { type: "diagram", title: "Four-Stroke Internal Combustion Engine Cycle",
      diagram: { img: "/assets/img/listening-part/four-stroke-engine-diagram.svg", alt: "Drawing of the four strokes of an engine", iw: 1110, ih: 340, pad: [42,2,34,13], labels: [
        {"x":1.1,"y":5,"w":18,"t":"____","line":[8.6,12,16.3,29.7]},
        {"x":48.9,"y":42.6,"w":15,"t":"____","line":[48.7,45.8,45.7,45.8]},
        {"x":48.9,"y":52.5,"w":15,"t":"____","line":[48.7,55.6,43.3,55.6]},
        {"x":65,"y":4,"w":15,"t":"____","line":[71.6,11,71.6,26.7]},
        {"x":35.4,"y":82.6,"w":15,"t":"____","line":[41.8,82.2,41.8,72.9]},
        {"x":84.9,"y":4,"w":14,"t":"____","line":[92.8,11,93.2,29.4]},
        {"x":11.8,"y":92.4,"w":17,"t":"**A: Intake Stroke**","line":null},
        {"x":32.5,"y":92.4,"w":21,"t":"**B: Compression Stroke**","line":null},
        {"x":64.4,"y":92.4,"w":17,"t":"**C: Power Stroke**","line":null},
        {"x":81.5,"y":92.4,"w":18,"t":"**D: Exhaust Stroke**","line":null},
        {"x":0.8,"y":39.4,"w":12,"t":"air/fuel\nmixture","line":[8.5,41.8,13.6,35.8]},
        {"x":26,"y":9.4,"w":11,"t":"cylinder\nhead","line":[27.4,19.4,25.2,32.8]},
        {"x":26.8,"y":40.1,"w":11,"t":"combustion\nchamber","line":[26.6,43.1,21.6,42.4]},
        {"x":0.8,"y":53.1,"w":12,"t":"cylinder\nblock","line":[7.5,57.2,15,55.1]},
        {"x":28.4,"y":55.5,"w":8,"t":"flywheel","line":[30.7,60.5,27.6,68.5]}
      ] },
      group: "Label the diagram below. Write **NO MORE THAN TWO WORDS** for each answer.",
      items: [
        { q: "A: Intake Stroke – ____", a: "intake valve", ev: "this intake valve opens downward to allow the fuel and air to flood into the combustion chamber" },
        { q: "B: Compression Stroke – ____", a: "piston", ev: "the correct terminology you need to use in the workshop is the piston" },
        { q: "B: Compression Stroke – ____", a: "connecting rod", ev: "this specific vertical linkage is known as the connecting rod" },
        { q: "C: Power Stroke – ____", a: "spark plug", ev: "it’s important to identify the spark plug" },
        { q: "B: Compression Stroke – ____", a: "crankshaft", ev: "The main component itself is the crankshaft" },
        { q: "D: Exhaust Stroke – ____", a: "exhaust valve", ev: "Make sure you can identify this exhaust valve" }
      ] }
  ],
  transcript: [
    "Speaker: Welcome, everyone, to your first practical session in the automotive mechanics module.",
    "Speaker: Before we head into the workshop to start dismantling real engines, it is crucial that you fully understand the theoretical cycle of a standard internal combustion engine.",
    "Speaker: Please look at the diagram provided in your handouts. This illustrates the four-stroke cycle, which is the sequence of events that generates power in most modern vehicles. We’ll follow the process from left to right.",
    "Speaker: Starting with the first image on the far left, we have the intake stroke. For the engine to run, it needs a mixture of air and fuel. You might assume this enters through the top centre of the cylinder head, but that area is reserved for ignition. Instead, the mixture is drawn in through a passageway on the left side.",
    "Speaker: The entry of this mixture is controlled by a mechanical door. As the cycle begins, this intake valve opens downward to allow the fuel and air to flood into the combustion chamber.",
    "Speaker: Moving to the second image, we enter the compression stroke. Notice that both valves at the top are now tightly closed to seal the chamber.",
    "Speaker: Inside the cylinder block, you can see the main cylindrical component pushing upwards. While some older manuals refer to this as the plunger, the correct terminology you need to use in the workshop is the piston. It compresses the trapped air and fuel mixture into a very small, highly pressurized space.",
    "Speaker: This upward movement doesn’t happen on its own. Look just below the piston: you’ll see a straight metal arm pushing it up. It’s easy to confuse this with the main rotating shaft at the very bottom, but this specific vertical linkage is known as the connecting rod. It acts as the vital bridge between the bottom of the engine and the moving parts above.",
    "Speaker: Right at the peak of this compression phase, we need a way to ignite the pressurized gas. Look closely at the top of the cylinder head again. Situated perfectly in the centre, precisely between the two valves, is a part that provides a high-voltage electrical discharge to ignite the fuel. You will be replacing these regularly, so it’s important to identify the spark plug.",
    "Speaker: This controlled explosion creates the power stroke, forcing the piston violently back down. This immense downward force has to be converted into rotational energy to eventually turn the car’s wheels.",
    "Speaker: If you look at the bottom of the engine block, you’ll see a heavy, counterweighted rotating shaft. While the flywheel is attached to the very end of this assembly, the main component itself is the crankshaft. This translates the up-and-down motion into a circular motion.",
    "Speaker: Finally, we arrive at the image on the far right, the exhaust stroke. After the explosion, the cylinder is full of useless burned gases that need to be cleared out. The piston moves up one last time to push these gases out of the chamber.",
    "Speaker: Notice that the valve on the left remains shut. However, the one on the right opens fully to act as an exit route. Make sure you can identify this exhaust valve, as carbon build-up here is a frequent cause of engine failure.",
    "Speaker: All right, now that we have the terminology down, let’s head over to the …"
  ].join('\n')
};
