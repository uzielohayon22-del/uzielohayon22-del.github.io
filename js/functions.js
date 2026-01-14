







const infoheaders = {
    1: "Recycle Bin (Solid State)",
    2 : "Advertise Here",
    3 : "6pm on a Saturday Night",
    4 : "Ethernet Cable Fence",
    5 : "Bryce 3D Weave",
    6 : "My Personal Graveyard",
    7 : "sudo kill",
    8: "Activity Monitor"
}
const information = {
    1: "This concrete sculpture renders a relic of the desktop era the Recycle Bin, a once-familiar icon of deletion and discard into a permanent form. Cast, the ephemeral is made enduring. A user interface element designed to be invisible and temporary becomes physical, weighty, permanent. Recycle Bin (Solid State) is an artefact of layered obsolescence: a fossil from the early digital age, a ghost of vanished interfaces, and a monument to systems no longer in use. Its construction in concrete, a material of brutal permanence, transforms a symbol of disposability into a sculptural paradox. What was once easily emptied, now cannot be moved.",
    2 : "Advertise Here is an installation composed of a rolling LED sign and display hardware. The LED loops outdated messages such as “internet café open 24/7”, echoing the visual language of early 2000’s digital signage. These texts once marked access to public connectivity, cheap services, and 24-hour availability are now largely displaced by smartphones, cloud platforms, and always-on networks. The installation doesn’t parody or remix these messages — it preserves them. In doing so, it highlights the afterlife of commercial infrastructure: systems still technically functional, but culturally and economically redundant. The screens still glow, but the services they once advertised no longer hold relevance.",
    3 : "A series of three paintings—an open field from Windows XP, a frozen loading bar, and a blue screen of error capture a quiet, transitional era in digital culture. They are soft windows into a time when technology moved slower, when waiting was part of the experience, and when even stillness had depth. Before constant connectivity, computers held a kind of suspense where time stretched, stalled, or simply disappeared. Today, our interactions with technology are faster, louder, and more demanding, defined by endless scrolls and instant feedback. These paintings look back at a moment before that acceleration, when slowness wasn’t yet a flaw, and attention wasn’t yet fragmented across tabs, feeds, and notifications. They invite us to reconsider the value of pause in a world where digital time rarely stands still.",
    4 : "Ethernet Cable Fence reimagines the architecture of connectivity as a boundary. Tactile, tangled, and unravelling. Formed from decommissioned Ethernet cables, the familiar grid of a chain link fence emerges: not a passage, but a partition. This fence is a relic of a networked era. Repurposed infrastructure stretched into a symbol of containment. The pattern begins as clean logic: an engineered lattice mirroring the clarity and promise of digital connection. But as the cables descend, the system fails. Order buckles into a mass of knotted wire, as if the network has collapsed under its own entropy.",
    5 : "Bryce 3D Weave interlaces two distinct forms of obsolescence: the programmed labour of industrial textile production and the decay of digital tools. At first glance, the work appears as a mechanical weave, repetitive, architectural, produced by automated processes. But embedded in its pattern is a 3D landscape, synthetic terrain rendered using Bryce 3D. a once-revolutionary software now all but unusable on modern machines. The image itself is the result of digital excavation. To create it, we reconstructed a full late-90’s computing environment by sourcing discontinued hardware, legacy operating systems, and long-abandoned software stacks. The rendering process was fragile, glitch-ridden, and methodical mirroring the logic of the industrial loom, which operates with precision yet depends on strict, outdated instructions.",
    6 : "My Personal Graveyard is a sculptural installation composed of dissected computer hardware encased between two slabs of clear Perspex, forming a tombstone-like structure. Resting on a bed of soil, the piece draws a direct line between technological obsolescence and human mortality, a shared endpoint shaped by systems of decay. An old PC display embedded within the structure is activated by a face-tracking camera. When a viewer approaches, their face appears faintly within the screen, overlaid atop the internal remains of the machine. The interaction is minimal but intimate, the living body temporarily reflected within a dead system.",
    7 : "sudo kill reflects the constant push-pull of living inside digital systems that promise ease but deliver overwhelm. A series of oriented LCD monitors and computer towers display reactive visuals, glitches, loops, dead ends, and half-loaded interfaces generated live using embedded computing. The aesthetic is familiar but unstable: pop-up logic without context, UI fragments without function, infinite scrolls that go nowhere. The moment just before a system is forcefully shut down and a visual equivalent of typing sudo kill into the terminal. Visitors trigger and alter these visuals simply by moving through the space. But control is partial, gestures are misread, feedback is delayed, the system acts on its own terms. This is not interaction as agency: it’s interaction as instability.",
    8: "Activity Monitor stages a ritual of care for an aging machine, transforming a refurbished CRT computer into a frail patient. Its weathered casing is pried open , while an adjacent IV stand delivers a steady crimson drip into its circuitry as an an eerie simulacrum of lifeblood that underscores the  animism we project onto our devices. ELIZA’s soft, pre-programmed replies address the computer’s faltering “memories” and laboured responses, each stutter and ellipsis exposing the hollowness of algorithmic empathy. The computer has its own opinion albeit it being outdated."
}



function showInformation(event) {
    console.log("I should be working" + event.id);
    let Id = event.id;
    const body = document.getElementById("body");
    let infoBox = document.createElement("div");
    infoBox.id = "info-box";
    infoBox.className = "info-box";
    let windowTab = document.createElement("div");
    windowTab.className = "window-tab";
    let title = document.createElement('p')
    title.className = "info-title";
    title.innerText = infoheaders[Id];
    let closeButton = document.createElement("button");
    closeButton.className = "close-button";
    let infoParagraph = document.createElement("p");
    let infoDivBox = document.createElement("div");
    infoDivBox.className = "info-div-box";
    infoParagraph.className = "info-paragraph";
    infoParagraph.innerText = information[Id];
    windowTab.appendChild(title);
    windowTab.appendChild(closeButton);

    infoBox.appendChild(windowTab);
    infoDivBox.appendChild(infoParagraph);
    infoBox.appendChild(infoDivBox);

    closeButton.onclick = function() {
        body.removeChild(infoBox);
    }
    body.appendChild(infoBox);

}

function objectOnClick(event){ 


    tempDiv = document.getElementById(event.id);
    let detailParagraphs = tempDiv.childNodes[3].className;
    if (detailParagraphs === "object-detail-paragraph active"){
        tempDiv.childNodes[3].className = "object-detail-paragraph";
    } else {
        tempDiv.childNodes[3].className = "object-detail-paragraph active";
    }

}