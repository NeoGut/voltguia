import type { DiyGuide, GlossaryEntry, LocalizedText } from '../types';

export const DIY_GUIDES: DiyGuide[] = [
  {
    id: 'duplex_receptacle',
    title: {
      es: 'Receptáculo estándar dúplex (15A y 20A)',
      en: 'Standard Duplex Receptacle (15A & 20A)',
    },
    subtitle: {
      es: 'Ranura corta vs. larga, gancho en "J" horario y tornillos laterales.',
      en: 'Short vs. long slots, clockwise J-hook, and side screw terminals.',
    },
    difficulty: 'easy',
    minutes: 20,
    diagramType: 'duplex',
    tools: [
      { es: 'Destornillador aislado (plano y Phillips)', en: 'Insulated screwdrivers (flat & Phillips)' },
      { es: 'Pinzas pelacables / cortacables', en: 'Wire strippers / cutters' },
      { es: 'Detector de voltaje sin contacto (NCVT)', en: 'Non-contact voltage tester (NCVT)' },
      { es: 'Multímetro digital', en: 'Digital multimeter' },
    ],
    materials: [
      { es: 'Receptáculo dúplex 15A (14 AWG) o 20A (12 AWG) Tamper-Resistant', en: '15A or 20A Tamper-Resistant duplex receptacle' },
      { es: 'Placa frontal (cover plate)', en: 'Faceplate' },
    ],
    safetyChecks: [
      { es: 'Apagué el breaker correspondiente en el panel eléctrico.', en: 'Turned off the matching breaker in the electrical panel.' },
      { es: 'Confirmé con detector sin contacto Y multímetro que hay 0V.', en: 'Confirmed 0V with both non-contact tester AND multimeter.' },
      { es: 'Tomé una foto clara del cableado original antes de soltar nada.', en: 'Took a clear photo of original wiring before disconnecting.' },
    ],
    hotspots: [
      {
        id: 'brass_screw',
        x: 222,
        y: 96,
        r: 14,
        color: '#f59e0b',
        label: { es: 'Tornillo Dorado (Latón)', en: 'Brass (Gold) Screw' },
        role: { es: 'FASE / HOT (Vivo)', en: 'HOT / LIVE Conductor' },
        detail: {
          es: 'Recibe el cable negro (o rojo). Conecta con la ranura CORTA frontal. Siempre debe estar a la derecha viendo el enchufe de frente.',
          en: 'Connects to the black (or red) wire. Feeds the SHORT front slot. Always on the right when looking at the outlet face.',
        },
      },
      {
        id: 'silver_screw',
        x: 98,
        y: 96,
        r: 14,
        color: '#cbd5e1',
        label: { es: 'Tornillo Plateado', en: 'Silver Screw' },
        role: { es: 'NEUTRO (Neutral)', en: 'NEUTRAL Conductor' },
        detail: {
          es: 'Recibe el cable blanco. Conecta con la ranura LARGA frontal. Completa el circuito de regreso hacia el panel.',
          en: 'Connects to the white wire. Feeds the LONG front slot. Carries return current safely back to the panel.',
        },
      },
      {
        id: 'green_screw',
        x: 98,
        y: 162,
        r: 14,
        color: '#22c55e',
        label: { es: 'Tornillo Verde', en: 'Green Ground Screw' },
        role: { es: 'TIERRA (Ground)', en: 'GROUND Conductor' },
        detail: {
          es: 'Recibe el cable de cobre desnudo o verde. Protege contra descargas en caso de falla eléctrica. Conecta al orificio redondo.',
          en: 'Connects to bare copper or green wire. Safety path for fault current to trip the breaker. Links to the round hole.',
        },
      },
      {
        id: 'short_slot',
        x: 174,
        y: 78,
        r: 11,
        color: '#ef4444',
        label: { es: 'Ranura Corta (Fase)', en: 'Short Slot (Hot)' },
        role: { es: 'Entrada con energía (120V)', en: 'Energized slot (120V)' },
        detail: {
          es: 'Más corta para impedir conectar enchufes polarizados al revés. En modelos 20A tiene forma de "T" la ranura larga (neutro).',
          en: 'Shorter slot enforces polarization. On 20A receptacles, the neutral (long) slot has a horizontal T-notch.',
        },
      },
      {
        id: 'long_slot',
        x: 146,
        y: 78,
        r: 11,
        color: '#38bdf8',
        label: { es: 'Ranura Larga (Neutro)', en: 'Long Slot (Neutral)' },
        role: { es: 'Regreso seguro', en: 'Return path' },
        detail: {
          es: 'Siempre más alta/larga que la ranura de fase. Corresponde al cable blanco conectado al tornillo plateado.',
          en: 'Always taller/longer than the hot slot. Matches the white wire attached to the silver screw.',
        },
      },
    ],
    steps: [
      {
        title: { es: 'Pela los cables a la medida correcta', en: 'Strip wires to exact length' },
        body: {
          es: 'Usa la guía trasera del receptáculo (strip gauge, usualmente 3/4" / 19 mm para bucle en tornillo lateral). No dejes cobre excesivo fuera del tornillo.',
          en: 'Use the strip gauge on the back (typically 3/4" for side-screw hooks). Never leave excessive bare copper exposed.',
        },
      },
      {
        title: { es: 'Haz un bucle en "J" en sentido horario', en: 'Form a clockwise J-loop' },
        body: {
          es: 'Coloca el bucle en "J" alrededor del tornillo en la dirección de las agujas del reloj (↻). Así, al apretar, el tornillo jala el cable hacia adentro en vez de expulsarlo.',
          en: 'Hook the wire clockwise (↻) under the screw head so tightening pulls the wire tightly inward instead of pushing it out.',
        },
      },
      {
        title: { es: 'Evita los agujeros traseros (backstabs)', en: 'Avoid backstab push-in holes' },
        body: {
          es: 'Los agujeros traseros a presión se aflojan con los años por ciclos térmicos y causan arcos eléctricos. Usa SIEMPRE los tornillos laterales o bornes de presión con placa (side-wire clamp).',
          en: 'Spring backstabs loosen over time and cause arcing/overheating. Always use side screws or back-wire screw clamps.',
        },
      },
      {
        title: { es: 'Conecta tierra → neutro → fase', en: 'Connect ground → neutral → hot' },
        body: {
          es: 'Verde/desnudo al tornillo verde, blanco al plateado, negro al dorado. Dobla suavemente en acordeón dentro de la caja, enciende el breaker y verifica con tester de 3 luces.',
          en: 'Green/bare to green screw, white to silver, black to brass. Accordion-fold wires gently inside the box, restore breaker power, and verify with a 3-light tester.',
        },
      },
    ],
    stopWarning: {
      es: 'Si encuentras más de 2 cables negros sin identificar o cables de aluminio antiguos (plateados y rígidos), detente y consulta a un electricista con licencia.',
      en: 'If you find extra unidentified hot wires or old solid aluminum branch wiring, stop and hire a licensed electrician.',
    },
  },
  {
    id: 'gfci_receptacle',
    title: {
      es: 'Receptáculo GFCI (LINE vs. LOAD)',
      en: 'GFCI Receptacle (LINE vs. LOAD)',
    },
    subtitle: {
      es: 'Protección contra electrocución en baños, cocinas, exteriores y garajes.',
      en: 'Shock protection required in bathrooms, kitchens, outdoors & garages.',
    },
    difficulty: 'moderate',
    minutes: 30,
    diagramType: 'gfci',
    tools: [
      { es: 'Destornillador aislado', en: 'Insulated screwdriver' },
      { es: 'Multímetro (obligatorio para hallar LINE)', en: 'Multimeter (required to identify LINE)' },
      { es: 'Etiquetas "GFCI Protected"', en: '"GFCI Protected" labels' },
    ],
    materials: [
      { es: 'Receptáculo GFCI 15A o 20A WR (exteriores si aplica)', en: '15A or 20A GFCI receptacle (WR rated outdoors)' },
    ],
    safetyChecks: [
      { es: 'Identifiqué con multímetro cuál cable trae la corriente desde el panel (LINE).', en: 'Identified which cable carries power from the panel (LINE) using a meter.' },
      { es: 'Apagué el breaker antes de conectar cualquier terminal.', en: 'Turned off the breaker before wiring any terminal.' },
      { es: 'Quité la cinta amarilla de LOAD solo si voy a proteger otros enchufes aguas abajo.', en: 'Removed the yellow LOAD tape only if protecting downstream outlets.' },
    ],
    hotspots: [
      {
        id: 'line_hot',
        x: 222,
        y: 78,
        r: 14,
        color: '#f59e0b',
        label: { es: 'LINE — Dorado (Entrada)', en: 'LINE — Brass (Input)' },
        role: { es: 'Alimentación desde el PANEL', en: 'Incoming power FROM panel' },
        detail: {
          es: 'El cable vivo (negro) que trae 120V directamente del breaker va AQUÍ. Si solo tienes un cable en la caja, siempre va en LINE.',
          en: 'The incoming hot wire directly from the breaker connects here. If the box only has one cable, it always connects to LINE.',
        },
      },
      {
        id: 'line_neu',
        x: 98,
        y: 78,
        r: 14,
        color: '#cbd5e1',
        label: { es: 'LINE — Plateado (Neutro entrada)', en: 'LINE — Silver (Input Neutral)' },
        role: { es: 'Neutro del PANEL', en: 'Neutral FROM panel' },
        detail: {
          es: 'Debe ser el cable blanco que pertenece al MISMO romex/cable que la fase LINE. ¡No mezclar con el neutro de LOAD!',
          en: 'Must be the white wire from the SAME cable sheath as the LINE hot wire. Never swap neutrals with LOAD!',
        },
      },
      {
        id: 'load_zone',
        x: 160,
        y: 142,
        r: 18,
        color: '#eab308',
        label: { es: 'Terminales LOAD (Cinta amarilla)', en: 'LOAD Terminals (Yellow Tape)' },
        role: { es: 'Salida PROTEGIDA hacia otros enchufes', en: 'PROTECTED feed to downstream outlets' },
        detail: {
          es: 'Solo se usa para extender protección GFCI a otros receptáculos comunes conectados después de este. Si los inviertes con LINE, el GFCI no reseteará.',
          en: 'Used only to pass GFCI protection to standard outlets downstream. Swapping LINE and LOAD prevents the GFCI from resetting.',
        },
      },
    ],
    steps: [
      {
        title: { es: 'Identifica qué zonas lo exigen', en: 'Verify required GFCI locations' },
        body: {
          es: 'Obligatorio por NEC en baños, mostradores de cocina, a menos de 6 pies de un lavabo, exteriores, garajes, sótanos y lavanderías.',
          en: 'NEC requires GFCIs in bathrooms, kitchen counters, within 6 ft of sinks, outdoors, garages, basements, and laundry areas.',
        },
      },
      {
        title: { es: 'Conecta el par LINE primero', en: 'Connect the LINE pair first' },
        body: {
          es: 'El cable negro+blanco que viene del breaker va a LINE (negro→dorado, blanco→plateado). Deja los cables en paralelo rectos en los clamps traseros.',
          en: 'Wire the panel feed black/white pair to LINE (black→brass, white→silver). Insert wires straight under the clamp plates.',
        },
      },
      {
        title: { es: 'Conecta LOAD solo si protege otros tomas', en: 'Use LOAD only for downstream protection' },
        body: {
          es: 'Si solo proteges este enchufe, deja la cinta amarilla puesta y usa pigtails en LINE. Si proteges tomas aguas abajo, coloca su etiqueta "GFCI Protected".',
          en: 'If protecting downstream outlets, wire them to LOAD and stick "GFCI Protected" labels on those outlets.',
        },
      },
      {
        title: { es: 'Prueba TEST y RESET', en: 'Test with TEST and RESET' },
        body: {
          es: 'Al encender el breaker presiona RESET (clic firme). Con una lámpara conectada, presiona TEST: debe cortarse la luz. Vuelve a presionar RESET.',
          en: 'Restore power and press RESET. Plug in a lamp and press TEST—it must turn off immediately. Press RESET to restore.',
        },
      },
    ],
    stopWarning: {
      es: 'Si no logra resetear o hay dos neutros compartidos (MWBC) en una misma caja, detente y llama a un electricista.',
      en: 'If the GFCI refuses to reset or shares a neutral (MWBC), stop and contact a licensed electrician.',
    },
  },
  {
    id: 'gfci_vs_afci',
    title: {
      es: 'GFCI vs. AFCI, USB e Inteligentes',
      en: 'GFCI vs. AFCI, USB & Smart Outlets',
    },
    subtitle: {
      es: 'Cuándo usar cada protección y precauciones por tamaño de caja.',
      en: 'When to install each protection type and box-depth cautions.',
    },
    difficulty: 'easy',
    minutes: 10,
    diagramType: 'gfci_afci',
    tools: [
      { es: 'Cinta métrica (para medir profundidad de caja)', en: 'Tape measure (check box depth)' },
    ],
    materials: [
      { es: 'Receptáculo USB/Smart o Dual-Function AFCI/GFCI según NEC', en: 'USB/Smart outlet or Dual-Function AFCI/GFCI' },
    ],
    safetyChecks: [
      { es: 'Verifiqué la profundidad de la caja (mín. ~2.5" a 3" recomendada para USB/Smart).', en: 'Verified box depth (2.5"+ deep box recommended for USB/Smart).' },
      { es: 'Confirmé si el circuito ya está protegido por breaker AFCI/GFCI en el panel.', en: 'Checked if circuit already has AFCI/GFCI protection at the breaker.' },
    ],
    hotspots: [
      {
        id: 'gfci_side',
        x: 92,
        y: 96,
        r: 22,
        color: '#38bdf8',
        label: { es: 'GFCI (Falla a Tierra)', en: 'GFCI (Ground Fault)' },
        role: { es: 'Salva VIDAS (electrocución)', en: 'Protects PEOPLE from shock' },
        detail: {
          es: 'Detecta fugas diminutas (4–6 mA) cuando la corriente toma otro camino (ej. agua o cuerpo humano). Corta en ~0.025 segundos.',
          en: 'Detects tiny 4–6 mA leaks to ground (e.g., water or human contact) and trips in ~25 milliseconds.',
        },
      },
      {
        id: 'afci_side',
        x: 228,
        y: 96,
        r: 22,
        color: '#f59e0b',
        label: { es: 'AFCI (Falla de Arco)', en: 'AFCI (Arc Fault)' },
        role: { es: 'Evita INCENDIOS', en: 'Prevents FIRES' },
        detail: {
          es: 'Detecta chispas peligrosas por cables mordidos, flojos o dañados dentro de paredes (típico en dormitorios y salas).',
          en: 'Detects dangerous sparking from damaged cords or loose connections inside walls (bedrooms, living areas).',
        },
      },
    ],
    steps: [
      {
        title: { es: 'Recuerda la regla rápida', en: 'Simple rule to remember' },
        body: {
          es: 'GFCI = Agua / Personas (electrocución). AFCI = Cables / Fuego (chispas). Existen breakers y receptáculos Dual-Function (AFCI + GFCI) para máxima protección.',
          en: 'GFCI = Water / People (shock). AFCI = Wires / Fire (arcing). Dual-function devices combine both.',
        },
      },
      {
        title: { es: 'Instalando receptáculos USB o Inteligentes', en: 'Installing USB or Smart outlets' },
        body: {
          es: 'Son más voluminosos que un enchufe común. Usa la calculadora Box Fill de VoltGuia para asegurarte de no aplastar cables ni sobrecalentar la caja.',
          en: 'They are bulkier than standard outlets. Check VoltGuia’s Box Fill calculator so you don’t cram wires.',
        },
      },
    ],
    stopWarning: {
      es: 'Muchos apagadores inteligentes requieren cable NEUTRO blanco real en la caja; nunca uses la tierra como neutro.',
      en: 'Many smart switches require a true white neutral wire—never use ground as a substitute for neutral.',
    },
  },
  {
    id: 'switches_single_3way',
    title: {
      es: 'Apagador sencillo y de 3 vías (3-Way)',
      en: 'Single-Pole & 3-Way Switches',
    },
    subtitle: {
      es: 'Identifica el tornillo común (oscuro) y los viajeros (travelers).',
      en: 'Spot the dark common screw and the brass traveler terminals.',
    },
    difficulty: 'moderate',
    minutes: 35,
    diagramType: 'switch_3way',
    tools: [
      { es: 'Destornilladores aislados', en: 'Insulated screwdrivers' },
      { es: 'Cinta marcadora / etiqueta para cables', en: 'Wire labels or colored tape' },
    ],
    materials: [
      { es: 'Apagador sencillo (2 tornillos + tierra) o 3-Way (3 tornillos + tierra)', en: 'Single-pole or 3-Way switch' },
    ],
    safetyChecks: [
      { es: 'Breaker apagado y voltaje cero verificado.', en: 'Breaker off and zero voltage confirmed.' },
      { es: 'Marqué con cinta el cable que estaba conectado al tornillo NEGRO/OSCURO (Common) antes de soltar.', en: 'Tagged the wire on the DARK/BLACK (Common) screw before removing.' },
    ],
    hotspots: [
      {
        id: 'common_screw',
        x: 222,
        y: 138,
        r: 15,
        color: '#94a3b8',
        label: { es: 'Tornillo Oscuro / Negro (COMMON)', en: 'Dark / Black Screw (COMMON)' },
        role: { es: 'Punto principal (Fase o Lámpara)', en: 'Main feed (Hot or Light load)' },
        detail: {
          es: 'En un 3-Way, es el ÚNICO tornillo de color oscuro. En un extremo recibe la alimentación (hot) y en el otro extremo lleva la energía hacia la luz.',
          en: 'On a 3-way switch, this is the single dark-colored screw. One switch gets incoming hot; the other feeds the light fixture.',
        },
      },
      {
        id: 'traveler_1',
        x: 98,
        y: 78,
        r: 14,
        color: '#f59e0b',
        label: { es: 'Viajero 1 (Dorado / Latón)', en: 'Traveler 1 (Brass)' },
        role: { es: 'Interconexión entre apagadores', en: 'Switch-to-switch runner' },
        detail: {
          es: 'Normalmente cable negro o rojo del cable /3 que viaja hacia el otro apagador 3-Way.',
          en: 'Usually black or red conductor in the /3 cable running to the partner 3-way switch.',
        },
      },
      {
        id: 'traveler_2',
        x: 222,
        y: 78,
        r: 14,
        color: '#f59e0b',
        label: { es: 'Viajero 2 (Dorado / Latón)', en: 'Traveler 2 (Brass)' },
        role: { es: 'Interconexión entre apagadores', en: 'Switch-to-switch runner' },
        detail: {
          es: 'Los dos viajeros pueden intercambiarse entre sí en los tornillos dorados sin problema; lo que NO puede fallar es el tornillo COMÚN.',
          en: 'The two travelers are interchangeable on the brass screws. Only the COMMON screw position is critical.',
        },
      },
    ],
    steps: [
      {
        title: { es: 'Apagador sencillo (Single-Pole)', en: 'Single-Pole switch' },
        body: {
          es: 'Tiene 2 tornillos dorados iguales y NO tiene marcas ON/OFF al revés (instálalo con ON arriba). Solo interrumpe la fase (hot). Nunca conectes el neutro al apagador sencillo.',
          en: 'Has 2 brass screws (install so ON is up). It interrupts only the hot wire—never switch the neutral.',
        },
      },
      {
        title: { es: 'Apagador 3-Way: ubica el COMMON', en: '3-Way switch: locate COMMON' },
        body: {
          es: 'Olvida la posición física de los tornillos entre marcas distintas: guía SIEMPRE por el color del tornillo (negro/oscuro = COMMON; dos dorados = TRAVELERS).',
          en: 'Ignore physical screw corner differences between brands: always trust screw color (dark = COMMON; brass pair = TRAVELERS).',
        },
      },
      {
        title: { es: 'Prueba en ambas posiciones', en: 'Test all toggle combos' },
        body: {
          es: 'Enciende el breaker y comprueba que cualquiera de los dos apagadores encienda y apague la luz independientemente de la posición del otro.',
          en: 'Restore power and confirm either switch toggles the light regardless of the other switch position.',
        },
      },
    ],
    stopWarning: {
      es: 'Si encuentras un cable blanco conectado a un tornillo de apagador (switch loop antiguo) o una caja con múltiples circuitos, llama a un profesional.',
      en: 'If a white wire lands on a switch screw (older switch loop) or multiple circuits share the box, call a licensed pro.',
    },
  },
  {
    id: 'pigtailing',
    title: {
      es: 'Técnica de Pigtailing (Cola de cerdo)',
      en: 'Pigtailing Wire Splice Technique',
    },
    subtitle: {
      es: 'Uniones seguras con wire nuts o conectores Wago y prueba de tirón.',
      en: 'Secure splices with wire nuts or Wago levers plus the tug test.',
    },
    difficulty: 'easy',
    minutes: 15,
    diagramType: 'pigtail',
    tools: [
      { es: 'Pelacables', en: 'Wire strippers' },
      { es: 'Pinzas de liniero (Lineman pliers)', en: 'Lineman pliers' },
    ],
    materials: [
      { es: 'Conectores de rosca (wire nuts) o Wago 221 certificados UL', en: 'UL-listed wire nuts or Wago 221 lever connectors' },
      { es: 'Trozos de cable de 6" del mismo calibre y color', en: '6" wire pigtails matching circuit gauge & color' },
    ],
    safetyChecks: [
      { es: 'Breaker apagado y voltaje cero verificado.', en: 'Breaker off and zero voltage confirmed.' },
      { es: 'Confirmé que todos los cables unidos son del mismo amperaje/circuito y que el conector soporta esa cantidad y calibre.', en: 'Confirmed connector rating covers wire count and AWG size.' },
    ],
    hotspots: [
      {
        id: 'connector_tip',
        x: 160,
        y: 66,
        r: 20,
        color: '#f59e0b',
        label: { es: 'Conector UL (Wire Nut / Wago)', en: 'UL-Listed Connector' },
        role: { es: 'Aislamiento y presión mecánica', en: 'Insulation & mechanical grip' },
        detail: {
          es: 'No debe quedar cobre desnudo asomándose por debajo del faldón del conector. Wago 221 es ideal para principiantes por su palanca visible.',
          en: 'No bare copper may stick out below the skirt. Wago 221 lever nuts are beginner-friendly with visual inspection windows.',
        },
      },
      {
        id: 'pigtail_lead',
        x: 160,
        y: 148,
        r: 16,
        color: '#ef4444',
        label: { es: 'Cola (Pigtail) de 6 pulgadas', en: '6-inch Pigtail Lead' },
        role: { es: 'Un solo cable hacia el dispositivo', en: 'Single clean lead to device' },
        detail: {
          es: 'Evita usar el receptáculo como puente de paso. Si falla el enchufe, el resto del circuito sigue seguro y continuo.',
          en: 'Prevents chaining load current through the receptacle body. Leaves one neat wire per terminal screw.',
        },
      },
    ],
    steps: [
      {
        title: { es: 'Longitud exacta de pelado', en: 'Exact strip length' },
        body: {
          es: 'Para Wago 221: 11 mm (7/16"). Para wire nuts típicos (#14/#12): 1/2" a 5/8" (13–16 mm). Nunca peles de más.',
          en: 'For Wago 221: 11 mm (7/16"). For standard wire nuts (#14/#12): 1/2" to 5/8" (13–16 mm). Never over-strip.',
        },
      },
      {
        title: { es: 'Pre-tuerce o alinea firmemente', en: 'Pre-twist or seat fully' },
        body: {
          es: 'Con wire nuts, alinea las puntas y enrosca en sentido horario hasta que los propios cables aislados empiecen a entrelazarse ligeramente. En Wago, empuja hasta el tope y baja la palanca.',
          en: 'For wire nuts, twist clockwise until insulation starts twisting smoothly. For Wagos, push straight to the stop and close the lever.',
        },
      },
      {
        title: { es: 'Prueba obligatoria de tirón (Tug Test)', en: 'Mandatory Tug Test' },
        body: {
          es: 'Sujeta el conector y jala con firmeza cada cable UNO POR UNO. Si alguno se mueve o sale, corta, pela limpio y vuelve a hacer la unión.',
          en: 'Hold the connector and firmly pull EACH conductor individually. If any slips, re-strip and redo the splice.',
        },
      },
    ],
    stopWarning: {
      es: 'Nunca mezcles cobre y aluminio en un wire nut estándar. Se requiere conector especial alumiconn y compuesto antioxidante.',
      en: 'Never join copper and aluminum inside a standard wire nut—special rated connectors (e.g. AlumiConn) are mandatory.',
    },
  },
  {
    id: 'breakaway_tab',
    title: {
      es: 'Pestaña rompible (Breakaway Tab)',
      en: 'Breakaway Tab (Split / Switched Outlet)',
    },
    subtitle: {
      es: 'Para enchufes de media corriente controlada por apagador o dos circuitos.',
      en: 'Used for half-hot switched outlets or two dedicated feeds.',
    },
    difficulty: 'moderate',
    minutes: 25,
    diagramType: 'breakaway_tab',
    tools: [
      { es: 'Pinzas de punta fina', en: 'Needle-nose pliers' },
      { es: 'Destornillador aislado', en: 'Insulated screwdriver' },
    ],
    materials: [
      { es: 'Receptáculo dúplex nuevo', en: 'New duplex receptacle' },
    ],
    safetyChecks: [
      { es: 'Revisé la foto del enchufe viejo para saber si la pestaña del lado DORADO (o ambas) venía rota.', en: 'Checked photo of the old outlet to confirm whether the brass (or both) tabs were broken.' },
      { es: 'Si alimenta dos circuitos distintos (MWBC), confirmé breaker multipolar con puente (handle tie).', en: 'If fed by two circuits (MWBC), confirmed tied breakers (handle tie).' },
    ],
    hotspots: [
      {
        id: 'hot_tab',
        x: 222,
        y: 120,
        r: 16,
        color: '#ef4444',
        label: { es: 'Pestaña lado DORADO (Hot Tab)', en: 'Brass-Side Breakaway Tab' },
        role: { es: 'Se rompe para separar arriba / abajo', en: 'Break to separate top & bottom hot' },
        detail: {
          es: 'Al doblarla con pinzas hasta quebrarse, el enchufe superior puede quedar siempre vivo y el inferior controlado por un apagador de pared.',
          en: 'Snap it cleanly with pliers so the top outlet can stay always hot while the bottom is controlled by a wall switch.',
        },
      },
      {
        id: 'neu_tab',
        x: 98,
        y: 120,
        r: 16,
        color: '#38bdf8',
        label: { es: 'Pestaña lado PLATEADO (Neutral Tab)', en: 'Silver-Side Tab' },
        role: { es: 'Usualmente SE DEJA INTACTA', en: 'Usually LEFT INTACT' },
        detail: {
          es: 'Si es media corriente con un solo circuito (un mismo breaker), NO rompas la pestaña plateada. Solo se rompe si ambos tomas vienen de neutros separados.',
          en: 'For a single-circuit half-hot outlet, leave the silver tab INTACT. Only break it when using two separate neutral paths.',
        },
      },
    ],
    steps: [
      {
        title: { es: 'Revisa SIEMPRE tu enchufe viejo antes de tirar', en: 'Always inspect the old outlet first' },
        body: {
          es: 'Es el error #1 al reemplazar enchufes de lámpara: olvidar romper la pestaña en el nuevo. El síntoma es que el apagador ya no controla nada.',
          en: 'The #1 replacement mistake is forgetting to snap the tab on the new outlet—making the switched outlet stay on permanently.',
        },
      },
      {
        title: { es: 'Cómo romperla limpio', en: 'Break it cleanly' },
        body: {
          es: 'Sujeta la pequeña lámina metálica entre los dos tornillos con pinzas de punta y flexiona suavemente adelante y atrás hasta que se quiebre en la base.',
          en: 'Grip the small metal bridge between the two screws with needle-nose pliers and wiggle back and forth until it snaps clean.',
        },
      },
    ],
    stopWarning: {
      es: 'Si hay dos fases diferentes (240V entre los dos cables calientes), detente y verifica con un electricista que tengan breaker doble (handle tie) según NEC 210.4.',
      en: 'If the two hot wires come from opposite phases (MWBC), ensure a common-trip/tied double-pole breaker per NEC 210.4.',
    },
  },
];

export interface CommonErrorItem {
  id: string;
  title: LocalizedText;
  whatHappens: LocalizedText;
  severity: 'high' | 'critical';
}

export const COMMON_ERRORS: CommonErrorItem[] = [
  {
    id: 'rev_polarity',
    title: { es: 'Polaridad invertida (Fase y Neutro al revés)', en: 'Reversed Polarity (Hot & Neutral swapped)' },
    whatHappens: {
      es: 'El aparato puede encender, pero la carcasa roscada de lámparas o partes internas quedan energizadas incluso con el interruptor apagado. Riesgo grave de electrocución.',
      en: 'Devices may still power on, but lamp screw shells and internal controls stay energized even when turned off—serious shock hazard.',
    },
    severity: 'critical',
  },
  {
    id: 'open_bootleg_gnd',
    title: { es: 'Tierra desconectada o falsa tierra (Bootleg Ground)', en: 'Open Ground or Bootleg Ground' },
    whatHappens: {
      es: 'Un puente entre neutro y tierra engaña al tester básico de 3 luces haciendo creer que es seguro, pero energiza el chasis metálico de los electrodomésticos si el neutro falla.',
      en: 'Jumping neutral to ground fools basic 3-light testers into reading "Correct" while energizing appliance frames if the neutral ever breaks.',
    },
    severity: 'critical',
  },
  {
    id: 'gfci_swapped',
    title: { es: 'Conectar LINE y LOAD al revés en un GFCI', en: 'GFCI LINE & LOAD Reversed' },
    whatHappens: {
      es: 'El GFCI NO deja presionar RESET o se dispara al instante; algunos modelos muestran luz roja parpadeante y dejan sin corriente el enchufe.',
      en: 'The GFCI refuses to reset (or trips instantly), leaving the outlet dead and flashing a fault indicator LED.',
    },
    severity: 'high',
  },
  {
    id: 'loose_copper',
    title: { es: 'Cable flojo o exceso de cobre expuesto', en: 'Loose Terminal or Excess Exposed Copper' },
    whatHappens: {
      es: 'Genera resistencia alta, calor extremo, arcos eléctricos y riesgo real de incendio dentro de la pared.',
      en: 'Causes high resistance, severe overheating, electrical arcing, and real fire risk inside the wall box.',
    },
    severity: 'critical',
  },
  {
    id: 'awg14_on_20a',
    title: { es: 'Mezclar cable 14 AWG en un breaker de 20A', en: 'Mixing 14 AWG Wire on a 20A Breaker' },
    whatHappens: {
      es: 'Viola NEC 240.4(D). El cable 14 AWG solo soporta 15A; ante una sobrecarga de 18–20A el cable se calienta y derrite su aislante SIN que dispare el breaker.',
      en: 'Violates NEC 240.4(D). 14 AWG is rated for 15A max—at 18–20A it overheats and melts insulation without tripping the breaker.',
    },
    severity: 'critical',
  },
];

export const RED_FLAGS: LocalizedText[] = [
  { es: 'Cables de aluminio antiguo (color plateado brillante en ramales de los años 60–70).', en: 'Older solid aluminum branch wiring (common in 1960s–70s homes).' },
  { es: 'Olor a quemado, plástico derretido o marcas negras/hollín dentro de la caja.', en: 'Burning smell, melted plastic, or soot/charring inside the box.' },
  { es: 'Aislamiento de tela antigua, quebradizo o que se desmorona al tocarlo.', en: 'Brittle old cloth insulation flaking off when touched.' },
  { es: 'Ausencia total de cable de tierra en cajas metálicas antiguas.', en: 'Missing ground conductor in older ungrounded boxes.' },
  { es: 'Circuitos compartidos (MWBC — cable negro+rojo compartiendo un solo neutro).', en: 'Multi-wire branch circuits (MWBC — red/black sharing one neutral).' },
  { es: 'Cualquier trabajo dentro del panel principal abierto o acometida.', en: 'Any work inside an open main service panel or service conductors.' },
];

export interface TesterPattern {
  id: string;
  lights: [boolean, boolean, boolean]; // [amber1 (left), amber2 (center), red (right)]
  status: 'ok' | 'warn' | 'danger';
  name: LocalizedText;
  cause: LocalizedText;
  checkFirst: LocalizedText;
}

export const TESTER_PATTERNS: TesterPattern[] = [
  {
    id: 'correct',
    lights: [true, true, false],
    status: 'ok',
    name: { es: 'Cableado Correcto', en: 'Correct Wiring' },
    cause: {
      es: 'Fase, neutro y tierra en sus posiciones correctas (Nota: no detecta falsa tierra/bootleg ground).',
      en: 'Hot, neutral, and ground properly connected (Note: cannot detect bootleg ground).',
    },
    checkFirst: { es: 'Listo para usar. Si es zona húmeda, verifica protección GFCI.', en: 'Ready for use. Verify GFCI protection in wet areas.' },
  },
  {
    id: 'open_ground',
    lights: [false, true, false],
    status: 'warn',
    name: { es: 'Tierra Abierta (Open Ground)', en: 'Open Ground' },
    cause: {
      es: 'El cable de cobre desnudo o verde está suelto o ausente.',
      en: 'Bare copper or green ground wire is disconnected or absent.',
    },
    checkFirst: { es: 'Revisa el tornillo verde del enchufe y empalmes de tierra en la caja. Si no existe tierra, un GFCI etiquetado "No Equipment Ground" es solución NEC permitida.', en: 'Check green screw and ground splice. If no ground exists, NEC permits a GFCI marked "No Equipment Ground".' },
  },
  {
    id: 'open_neutral',
    lights: [true, false, false],
    status: 'danger',
    name: { es: 'Neutro Abierto (Open Neutral)', en: 'Open Neutral' },
    cause: {
      es: 'Cable blanco desconectado en este enchufe o en uno aguas arriba.',
      en: 'White neutral wire loose or broken here or at an upstream outlet.',
    },
    checkFirst: { es: 'Revisa los tornillos plateados y conectores de cables blancos. ¡Peligro: puede haber 120V esperando en el cable vivo!', en: 'Inspect silver screws and white wire splices upstream. Caution: hot wire may still be energized!' },
  },
  {
    id: 'open_hot',
    lights: [false, false, false],
    status: 'danger',
    name: { es: 'Sin Corriente / Fase Abierta (Open Hot)', en: 'Open Hot (No Power)' },
    cause: {
      es: 'Breaker disparado, GFCI disparado aguas arriba o cable negro suelto.',
      en: 'Tripped breaker, tripped upstream GFCI, or loose black hot conductor.',
    },
    checkFirst: { es: 'Revisa el panel eléctrico y presiona RESET en todos los GFCIs cercanos antes de abrir nada.', en: 'Check breakers and reset any nearby GFCIs before opening the outlet box.' },
  },
  {
    id: 'hot_gnd_rev',
    lights: [true, false, true],
    status: 'danger',
    name: { es: 'Fase y Tierra Invertidas', en: 'Hot / Ground Reversed' },
    cause: {
      es: 'Error crítico: la fase está conectada al orificio/tornillo de tierra.',
      en: 'Critical fault: hot wire energized the ground terminal or vice versa.',
    },
    checkFirst: { es: '¡APAGA EL BREAKER DE INMEDIATO! No uses ningún aparato en ese circuito hasta corregirlo.', en: 'TURN OFF BREAKER IMMEDIATELY! Do not plug anything in until corrected.' },
  },
  {
    id: 'hot_neu_rev',
    lights: [false, true, true],
    status: 'danger',
    name: { es: 'Fase y Neutro Invertidos', en: 'Hot / Neutral Reversed' },
    cause: {
      es: 'Cable negro conectado al tornillo plateado y blanco al dorado (polaridad invertida).',
      en: 'Black wire landed on silver screw and white on brass screw (reversed polarity).',
    },
    checkFirst: { es: 'Apaga el breaker, intercambia los cables negro→dorado y blanco→plateado, y repite la prueba.', en: 'Shut off breaker, swap black→brass and white→silver, and retest.' },
  },
];

export interface NmbSpec {
  awg: string;
  amps: number;
  jacketColor: 'white' | 'yellow' | 'orange' | 'black';
  label: LocalizedText;
  typicalUse: LocalizedText;
}

export const NMB_COLORS: NmbSpec[] = [
  {
    awg: '14 AWG',
    amps: 15,
    jacketColor: 'white',
    label: { es: 'Blanco (White)', en: 'White' },
    typicalUse: { es: 'Iluminación y receptáculos generales de 15A.', en: '15A lighting and general-purpose branch circuits.' },
  },
  {
    awg: '12 AWG',
    amps: 20,
    jacketColor: 'yellow',
    label: { es: 'Amarillo (Yellow)', en: 'Yellow' },
    typicalUse: { es: 'Cocina, baños, lavandería, garaje y tomas de 20A.', en: '20A kitchen, bath, laundry, garage, and appliance circuits.' },
  },
  {
    awg: '10 AWG',
    amps: 30,
    jacketColor: 'orange',
    label: { es: 'Naranja (Orange)', en: 'Orange' },
    typicalUse: { es: 'Secadoras, calentadores de agua y A/C 30A.', en: '30A dryers, water heaters, and small A/C condensers.' },
  },
  {
    awg: '8 o 6 AWG',
    amps: 40,
    jacketColor: 'black',
    label: { es: 'Negro (Black)', en: 'Black' },
    typicalUse: { es: 'Estufas/hornos (40–50A), cargadores EV y subpaneles (55A máx. en #6 NM-B).', en: '40–55A ranges, EV chargers, and small sub-panels (check rating).' },
  },
];

export const QUICK_GLOSSARY: GlossaryEntry[] = [
  {
    id: 'hot',
    termEs: 'Fase / Vivo (Hot)',
    termEn: 'Hot / Line',
    shortDef: {
      es: 'Conductor con voltaje que lleva la energía desde el panel hacia la carga. Suele ser negro, rojo, azul, marrón, naranja o amarillo.',
      en: 'Energized conductor delivering power from the panel to the load.',
    },
    category: 'basics',
  },
  {
    id: 'neutral',
    termEs: 'Neutro (Neutral)',
    termEn: 'Neutral',
    shortDef: {
      es: 'Conductor de retorno (blanco o gris en NEC; azul en IEC) que cierra el circuito hacia el panel.',
      en: 'Grounded return conductor (white/gray in NEC; blue in IEC) completing the circuit.',
    },
    category: 'basics',
  },
  {
    id: 'ground',
    termEs: 'Tierra (Ground / PE)',
    termEn: 'Equipment Ground (EGC)',
    shortDef: {
      es: 'Camino de seguridad (verde, desnudo o verde/amarillo) que desvía fallas para disparar el breaker.',
      en: 'Safety path (green, bare, or green/yellow) that clears ground faults.',
    },
    category: 'safety',
  },
  {
    id: 'gfci',
    termEs: 'GFCI (ID / RCD)',
    termEn: 'GFCI',
    shortDef: {
      es: 'Interruptor de falla a tierra: protege contra descargas eléctricas cortando en ~25 ms ante fugas de 4–6 mA.',
      en: 'Ground-Fault Circuit Interrupter: trips at 4–6 mA leakage to prevent electrocution.',
    },
    category: 'safety',
  },
  {
    id: 'afci',
    termEs: 'AFCI',
    termEn: 'AFCI',
    shortDef: {
      es: 'Interruptor de falla de arco: detecta chispas peligrosas en cables dañados para prevenir incendios.',
      en: 'Arc-Fault Circuit Interrupter: detects dangerous sparking to help prevent fires.',
    },
    category: 'safety',
  },
  {
    id: 'mwbc',
    termEs: 'MWBC (Circuito compartido)',
    termEn: 'MWBC (Multi-Wire Branch Circuit)',
    shortDef: {
      es: 'Dos fases distintas compartiendo un mismo neutro. Exige breakers unidos (handle tie) según NEC 210.4.',
      en: 'Two hot legs sharing one neutral. Requires handle-tied breakers per NEC 210.4.',
    },
    category: 'nec',
  },
  {
    id: 'awg',
    termEs: 'Calibre AWG',
    termEn: 'AWG (American Wire Gauge)',
    shortDef: {
      es: 'Medida del grosor del cable: entre MÁS PEQUEÑO el número, MÁS GRUESO el cobre (12 AWG > 14 AWG).',
      en: 'Wire size scale: smaller number means thicker copper (12 AWG is thicker than 14 AWG).',
    },
    category: 'wiring',
  },
  {
    id: 'backstab',
    termEs: 'Backstab (Agujero trasero)',
    termEn: 'Backstab',
    shortDef: {
      es: 'Ranura de presión trasera en enchufes baratos. Se afloja con el tiempo; prefiere siempre tornillos laterales.',
      en: 'Push-in spring hole on back of outlets. Prone to loosening; use side screws instead.',
    },
    category: 'wiring',
  },
];
