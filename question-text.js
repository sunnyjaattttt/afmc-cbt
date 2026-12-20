// Scanned paper transcriptions. Keep source numbering and official answer indices.
window.SPText = (() => {
  const records = {
 "FTS-09": {
  "3": [
   "A particle moves in a straight line. Its acceleration versus velocity graph is a straight line through the origin with a positive slope. How does the slope of its velocity versus displacement graph behave?"
  ],
  "4": [
   "A 2 kg block rests on a 4 kg block on a smooth horizontal floor. A force of 2 N pulls the upper block to the right and 20 N pulls the lower block to the left. The coefficient of friction between the blocks is 0.5. Find the magnitude of the friction between them."
  ],
  "10": [
   "A steel wire hangs from a fixed support. A mass M is attached to its lower end. A brass wire hangs from M and carries a mass 2M at its free end. The steel-to-brass ratios of length, radius and Young’s modulus are a, b and c respectively. Find the ratio of the extension of the steel wire to that of the brass wire.",
   "2a²c/b",
   "2ac/b²",
   "3a/(2b²c)",
   "3c/(2ab²)"
  ],
  "61": [
   "Sodium phenoxide reacts with CH₃Cl. Its major product is nitrated with concentrated HNO₃ and H₂SO₄. Identify the major final product.",
   "o-Nitroanisole",
   "o-Nitrophenol",
   "p-Nitrophenol",
   "p-Nitroanisole"
  ],
  "62": [
   "Phenol is treated with NaOH, then CO₂ followed by H₃O⁺, and finally CH₃COCl in pyridine. Find the major product.",
   "o-Methoxyacetophenone",
   "Methyl 2-acetoxybenzoate",
   "Methyl salicylate",
   "2-Acetoxybenzoic acid"
  ],
  "63": [
   "Aniline is treated with NaNO₂ and HCl at 0–5 °C, then heated with water and finally treated with bromine water. Identify the major product.",
   "1,3,5-Tribromobenzene",
   "2,4,6-Tribromophenol",
   "3-Bromophenol",
   "2,3-Dibromophenol"
  ],
  "72": [
   "Which indicated hydrogen is the most acidic in the four hydrocarbon structures in the original scan?",
   "H on the saturated carbon opposite the double bond of cyclopentene",
   "H on the upper right ring carbon of the cyclohexene derivative",
   "H on a methyl of the exocyclic =C(CH₃)₂ group attached to cyclopentadiene",
   "H on a methyl of the exocyclic =C(CH₃)₂ group in the last structure"
  ]
 },
 "FTS-02": {
  "1": [
   "A gramophone record rotates at angular velocity ω. A coin is placed a distance r from its centre. If the coefficient of static friction is μ, the coin will revolve with the record if",
   "μ ≥ ω²r/g",
   "μ ≥ ω²r/(2g)",
   "μ > rω²g",
   "μ ≥ ω²r/(3g)"
  ],
  "2": [
   "A vertical rod on a smooth 10 kg wedge inclined at 37° is moved vertically downwards at 9 m/s². The floor is smooth. Find the force of the wedge on the rod."
  ],
  "4": [
   "A uniform disc of weight W and radius 1 m rests against a smooth vertical wall. A 2 m string joins its centre to a point on the wall above it. Find its tension.",
   "3W/4",
   "2W/√3",
   "3W/√2",
   "5W/√2"
  ],
  "12": [
   "A projectile of range R strikes a smooth vertical wall at its highest point. After collision it lands a distance R/4 from the wall. Find the coefficient of restitution.",
   "1/2",
   "1/√2",
   "1/4",
   "√2"
  ],
  "16": [
   "A force F⃗ = −4ĵ acts at the origin. Find its torque about (2, −2).",
   "8k̂",
   "−8(ĵ + k̂)",
   "8(ĵ + k̂)",
   "−8k̂"
  ],
  "18": [
   "A particle of mass 1 kg moves along y = x + 2 (metres) at 2 m/s. Find the magnitude of angular momentum about the origin.",
   "4 kg m²/s",
   "2√2 kg m²/s",
   "4√2 kg m²/s",
   "2 kg m²/s"
  ],
  "19": [
   "Masses 2m and m hang from opposite ends of an ideal string over a fixed ideal pulley. Find the magnitude of acceleration of their centre of mass.",
   "g/3",
   "g/6",
   "g/9",
   "Zero"
  ],
  "25": [
   "A horizontal force F pushes a block A of mass 3m across a smooth floor, pressing its vertical face against a smaller block B of mass m. If friction coefficient between them is μ, find the minimum F preventing B from slipping down.",
   "mg/μ",
   "4mg/μ",
   "2mg/μ",
   "mg/(2μ)"
  ],
  "29": [
   "A monkey of mass m slides down a string of breaking strength 2mg/3. Find its minimum downward acceleration.",
   "g/2",
   "2g/3",
   "g/4",
   "g/3"
  ],
  "30": [
   "A block of mass m slides down a fixed 37° incline at constant speed. Coefficient of friction is 3/4. Find the net contact force.",
   "4mg/5",
   "2mg/3",
   "mg",
   "mg/2"
  ],
  "31": [
   "Two solid spheres A and B of the same material, with radii r and 2r, touch. How far is the centre of mass from the centre of A?",
   "8r/3",
   "4r/3",
   "5r/2",
   "7r/2"
  ],
  "32": [
   "Find the radius of gyration of a disc of radius R about an axis in its plane at distance R/2 from the centre.",
   "R/2",
   "R/√2",
   "R/(2√2)",
   "R/4"
  ],
  "34": [
   "A thin ring of mass M and radius R rotates about its geometrical axis at angular velocity ω. Two objects of mass M each are gently attached at opposite ends of a diameter. Find the new kinetic energy.",
   "MR²ω²/4",
   "MR²ω²/3",
   "MR²ω²/2",
   "MR²ω²/6"
  ],
  "35": [
   "A disc of mass m and radius R can rotate about its geometrical axis. F acts radially down at the top, 3F/2 upwards at the leftmost point and 2F down and left at 30° below horizontal at the rightmost point. Find the angular acceleration magnitude.",
   "5F/(mR)",
   "3F/(mR)",
   "3F/(2mR)",
   "F/(mR)"
  ],
  "37": [
   "A uniform rod of mass m and length ℓ lies on a smooth horizontal surface. A perpendicular force F at one end for a short time t gives angular velocity ω about its centre. Find t.",
   "ωmℓ/(6F)",
   "ωmℓ/(12F)",
   "ωmℓ/(3F)",
   "ωmℓ/(4F)"
  ],
  "42": [
   "A block of mass m starts sliding down from the top of a smooth hemisphere of radius R. Find kinetic energy at loss of contact.",
   "mgR/3",
   "2mgR/3",
   "3mgR/4",
   "mgR/4"
  ],
  "45": [
   "A pendulum of length ℓ with bob mass m is released from 53° to the vertical. Find the tension at the lowest point.",
   "7mg/5",
   "9mg/5",
   "7mg/3",
   "11mg/3"
  ],
  "46": [
   "Identify an allylic chloride and a vinylic chloride respectively.",
   "Benzyl chloride and 1-chlorocyclohex-1-ene",
   "3-Chlorocyclohex-1-ene and 1-chlorocyclohex-1-ene",
   "Benzyl chloride and chlorobenzene",
   "4-Chlorocyclohex-1-ene and 3-chlorocyclohex-1-ene"
  ],
  "47": [
   "Arrange dichlorobenzene isomers in decreasing order of melting point.",
   "ortho > meta > para",
   "para > ortho > meta",
   "ortho > para > meta",
   "meta > ortho > para"
  ],
  "50": [
   "C₆H₁₁CH₂Br is treated with Mg in ether and then D₂O. Identify the product.",
   "1-Methylcyclohexan-1-OD",
   "C₆H₁₁CH₂OD",
   "C₆H₁₁CH₂D",
   "1-Deuterio-1-methylcyclohexane"
  ],
  "51": [
   "What is the major product of p-chlorotoluene with NaNH₂ in liquid NH₃?",
   "p-Toluidine",
   "m-Toluidine",
   "o-Toluidine",
   "Toluene"
  ],
  "53": [
   "What is the major product when phenol reacts with bromine water?",
   "3-Bromophenol",
   "2-Bromophenol",
   "2,4,6-Tribromophenol",
   "2,6-Dibromophenol"
  ],
  "56": [
   "Glycerol gives A on heating with excess HI and B on heating with KHSO₄. Identify A and B.",
   "CH₂=CHCH₂I and CH₂=CHCH₂OH",
   "CH₂=CHCH₂I and HOCH(CHO)₂",
   "CH₃CHICH₃ and CH₂=CHCH₂OH",
   "CH₃CHICH₃ and CH₂=CHCHO"
  ],
  "59": [
   "Cyclohexanone is treated successively with NaBH₄, hot concentrated H₂SO₄ and hot KMnO₄/H₂SO₄. Find the final major product.",
   "HOOC(CH₂)₄COOH",
   "Cyclohexane-1,2-dione",
   "2-Hydroxycyclohexanone",
   "Cyclohexane-1,2-diol"
  ],
  "60": [
   "Find the major product of acid-catalysed hydrolysis of 2,2-dimethyloxirane.",
   "CH₃CH₂CHO",
   "HOCH₂CH₂OH",
   "(CH₃)₂C(OH)C₂H₅",
   "HOCH₂C(OH)(CH₃)₂"
  ],
  "65": [
   "Cumene reacts with O₂ to give X. Acidic hydrolysis of X gives phenol and acetone. Identify X.",
   "C₆H₅OCH(CH₃)₂",
   "C₆H₅C(CH₃)₂OOH",
   "C₆H₅OCH₃",
   "C₆H₅CH(CH₃)OOCH₃"
  ],
  "67": [
   "Phenylacetic acid is treated with NH₃, heated and then heated with P₂O₅. Identify the major product.",
   "C₆H₅CH₂CONH₂",
   "C₆H₅CONH₂",
   "C₆H₅CH₂NH₂",
   "C₆H₅CH₂CN"
  ],
  "69": [
   "Which is least reactive towards nucleophilic substitution?",
   "(CH₃CO)₂O",
   "CH₃COCl",
   "CH₃CONH₂",
   "CH₃COOCH₃"
  ],
  "75": [
   "Which substituted biphenyl is optically active?",
   "2,2′-Dibromobiphenyl",
   "2,6-Dimethylbiphenyl",
   "2,6-Dimethyl-2′,6′-dibromobiphenyl",
   "2,2′-Dimethyl-6,6′-diiodobiphenyl"
  ],
  "76": [
   "Which compound gives an alcohol and an acid salt with 50% aqueous NaOH?",
   "C₆H₅CHO",
   "C₆H₅CH₂CHO",
   "CH₃CHO",
   "CH₃COCH₃"
  ],
  "77": [
   "Which compound undergoes SN2 fastest?",
   "Benzyl bromide",
   "Bromobenzene",
   "Bromocyclohexane",
   "Cyclohexylmethyl bromide"
  ],
  "79": [
   "Benzyl chloride reacts with KCN, followed by acidic hydrolysis with heat, then Br₂ and red phosphorus followed by H₂O. Find the major product.",
   "C₆H₅CH₂COBr",
   "C₆H₅CHBrCOOH",
   "C₆H₅CHBrCHO",
   "C₆H₅CH₂Br"
  ],
  "80": [
   "Which para-substituted chlorobenzene undergoes nucleophilic substitution most readily?",
   "p-Nitrochlorobenzene",
   "p-Chloroanisole",
   "p-Ethylchlorobenzene",
   "p-Chloroaniline"
  ],
  "83": [
   "Phenetole with HI gives",
   "C₆H₅I + CH₃OH",
   "C₆H₅OH + CH₃I",
   "C₆H₅OH + C₂H₅I",
   "C₆H₅I + C₂H₅OH"
  ],
  "84": [
   "Phenylacetic acid reacts with SOCl₂, followed by H₂ over Pd–BaSO₄. Identify the major product.",
   "C₆H₅CH₂CHO",
   "C₆H₅CH₂COCl",
   "C₆H₅CH₂CH₂OH",
   "C₆H₅CHO"
  ],
  "85": [
   "Anisole reacts with acetyl chloride and anhydrous AlCl₃ on heating. Major product?",
   "o-Methoxyacetophenone",
   "Acetophenone",
   "p-Methoxyacetophenone",
   "m-Methoxyacetophenone"
  ],
  "131": [
   "Trichoderma species is used",
   "For production of cyclosporin A",
   "As a nitrogen fixer in leguminous plants",
   "As a blood-clot buster",
   "For making rancid butter"
  ],
  "138": [
   "A tissue has a hard non-pliable ground substance rich in collagen and calcium salts. Identify its microscopic appearance.",
   "Groups of rounded cells in lacunae",
   "Concentric rings around a central canal",
   "Parallel wavy bundles with elongated nuclei",
   "A loose network of randomly arranged fibres"
  ],
  "145": [
   "How is rate represented if P denotes product and t time?",
   "δP/δt",
   "δP × δt",
   "δt/δP",
   "δP + δt"
  ]
 },
 "FTS-05": {
  "2": [
   "A charge q is placed at the centre of a cube of side ℓ. Find the electric flux through one face.",
   "q/ε₀",
   "q/(4πε₀ℓ²)",
   "q/(ε₀ℓ²)",
   "q/(6ε₀)"
  ],
  "3": [
   "The dielectric constant of a metal is",
   "∞",
   "0",
   "2",
   "1"
  ],
  "45": [
   "Four 4 mF capacitors are connected in parallel across A and B. Find the capacitance in mF.",
   "10",
   "4",
   "16",
   "1"
  ],
  "67": [
   "Consider (a) Acetylene is more acidic than propyne. (b) Propyne reacts with sodamide to liberate ammonia. (c) Propyne with excess HBr gives 1,2-dibromopropane as major product. Which are correct?",
   "(a) and (b) only",
   "(b) and (c) only",
   "(a) and (c) only",
   "(a), (b) and (c)"
  ],
  "10": [
   "Two 2 mF capacitors charged to 10 V and 20 V are connected with like plates together. Find the energy loss.",
   "2.8 J",
   "0.5 J",
   "0.05 J",
   "6.6 J"
  ],
  "14": [
   "Electric field 1 m from an infinite non-conducting sheet of surface charge density σ is",
   "σ/ε₀",
   "σ/(2ε₀)",
   "σ²/ε₀",
   "σ²/(2ε₀)"
  ],
  "16": [
   "Find the electric field at perpendicular distance r from an infinite wire of linear charge density λ. K = 1/(4πε₀).",
   "2Kλ/r",
   "Kλ/r",
   "Kλ/(2r)",
   "Kλ/(4r)"
  ],
  "17": [
   "Find the potential of a short dipole of moment p at distance r, polar angle θ. k = 1/(4πε₀).",
   "kp cosθ/r²",
   "kp cosθ/r",
   "kp sinθ/r²",
   "kp sinθ/r³"
  ],
  "18": [
   "A point charge q is in free space. With k = 1/(4πε₀), find E⃗ at position r⃗ relative to q.",
   "kq r̂/r²",
   "kq r̂/r³",
   "kq r⃗/r",
   "kq r⃗/r²"
  ],
  "20": [
   "For potential V, let Vx, Vy, Vz denote its partial derivatives. Which components give E⃗?",
   "(Vx, Vy, Vz)",
   "(−Vx, −Vy, −Vz)",
   "(Vx, −Vy, Vz)",
   "(−Vx, −Vy, Vz)"
  ],
  "21": [
   "Charges +q, +q, −q are at A, B and C of an equilateral triangle of side a. Find the force magnitude on B. k = 1/(4πε₀).",
   "Zero",
   "3kq²/a²",
   "√3 kq²/a²",
   "kq²/a²"
  ],
  "22": [
   "A closed surface encloses an electric dipole of moment 60 × 10⁻⁶ C m. Find net flux in N m²/C.",
   "60 × 10⁻⁶",
   "30 × 10⁻⁶",
   "20 × 10⁻⁶",
   "Zero"
  ],
  "24": [
   "At what distance from the surface of a uniformly charged solid sphere of radius R is potential half its central value?",
   "R",
   "4R/3",
   "R/3",
   "R/4"
  ],
  "26": [
   "A uniformly charged loop of radius a√2 lies in the xy-plane centred at the origin. Where on the z-axis is the magnitude of potential maximum?",
   "z = a/√2",
   "z = a/2",
   "z = a",
   "z = 0"
  ],
  "28": [
   "Four equal charges q are at the corners of a square circumscribing an uncharged conducting sphere of radius a. Find the potential due to induced charge at the point of tangency of its top side.",
   "4kq/a",
   "(kq/a)(2√2 + 2 + 2/√5)",
   "(kq/a)(2√2 − 2 − 2/√5)",
   "(2kq/a)(1 + 1/√5)"
  ],
  "30": [
   "A large insulating slab is 1 cm thick with uniform charge density 1 C/m³. Find the electric field 1 mm from its central plane in N/C.",
   "10⁻³/ε₀",
   "2 × 10⁻³/ε₀",
   "1/(5ε₀)",
   "3 × 10⁻³/ε₀"
  ],
  "31": [
   "Two parallel 4 μF capacitors are in series with a third 4 μF capacitor across a 30 V battery. A switch shorts the third one. How much charge flows through the battery lead as the switch closes?",
   "80 μC",
   "160 μC",
   "40 μC",
   "100 μC"
  ],
  "33": [
   "A ladder network has a 3 μF shunt capacitor at each node and 6 μF between successive nodes. What terminal capacitance C makes the input capacitance independent of section count?",
   "4 μF",
   "3 μF",
   "6 μF",
   "8 μF"
  ],
  "35": [
   "Match a electric flux, b electric field, c linear charge density and d dipole moment with (i) C m, (ii) C/m, (iii) V/m, (iv) N m²/C.",
   "a-i, b-ii, c-iii, d-iv",
   "a-iv, b-iii, c-ii, d-i",
   "a-iii, b-iv, c-i, d-ii",
   "a-ii, b-i, c-iv, d-iii"
  ],
  "23": [
   "Assertion (A) — A negatively charged body has gained electrons, while a positively charged body has lost electrons. Reason (R) — Charging involves transfer of electrons. Choose the correct option.",
   "Both A and R are true and R correctly explains A.",
   "Both A and R are true but R does not correctly explain A.",
   "A is true but R is false.",
   "Both A and R are false."
  ],
  "19": [
   "27 identical drops of mercury are charged simultaneously with same potential of 10 volt. Assuming the drop to be spherical, if all the charged drops are made to combine to form one large drop, then its potential will be (in volts)",
   "90",
   "40",
   "160",
   "10"
  ],
  "51": [
   "Consider the following statements (a) Chlorine and phosphorus in an organic compound can be detected by Lassaigne’s test. (c) AgCI is soluble in ammonium hydroxide but Agi is insoluble in ammonium hydroxide. (c) On treating sodium fusion extract with sodium nitroprusside, appearance of a red colour indicates the presence of iodine in an organic compound. The correct statements are (2)",
   "and (b) only",
   "(b) and (c) only",
   "@), (b) and (0)",
   "(a) and (c) only"
  ],
  "64": [
   "Consider the following statements. Statement I: o-xylene upon reductive ozonolysis gives Butane-2,3-dione and ethylene glycol. ‘Statement Il: Under ultra-violet light at 500 K, three chlorine molecules added to benzene produce gammaxane. In the light of above statements, choose the most appropriate answer from the options given below",
   "Both statement | and statement Il are correct",
   "Both statement | and statement Il are incorrect",
   "Statement | is correct but statement Il is incorrect",
   "Statement | is incorrect but statement Il is correct"
  ],
  "75": [
   "Number of nucleophiles among the given species are S03, BF3, AICIz, H20, NH3, CN",
   "3",
   "4",
   "5",
   "2 L."
  ],
  "99": [
   "According to chemiosmotic hypothesis, ATP synthesis is linked to the",
   "Accumulation of protons in the stroma",
   "Increase in concentration of glucose in stroma",
   "Amount of pigment molecules in thylakoid membrane",
   "Pevelopment of proton gradient across the thylakoid membrane"
  ],
  "106": [
   "alien giycolysts, which of the given steps invoives AIP utilisation?",
   "Glucose-6-phosphate — Fructose-6-phosphate",
   "Slyceraldehyde-3-phosphate ~ 1,3-bisphosphoglyeerc",
   "Fructose-6-phosphate ~ Fructose 1,6-bisphosphate",
   "1,3-bisphosphoglyceric acid + 3-phosphoglyceric acid"
  ],
  "110": [
   "Major limiting factor influencing the rate of photosynthesis is",
   "Light",
   "CO₂ concentration",
   "Temperature",
   "Water"
  ],
  "121": [
   "All of the following are involved in both Cg cycle and photorespiration, except",
   "ATP",
   "NADH +H*",
   "RuBisCO",
   "RuBP 1"
  ],
  "133": [
   "Arrange the following events starting from first CO fixation in Sorghum plant and choose the correct option. A.A ketose sugar is carboxylated within chloroplast B. Cg acid is synthesised that acts as a precursor for malate or aspartate C. A 3C acid is carboxylated by an enzyme that acts as carboxylase only D. A Ca acid, in order to be used as a source of carbon for the most abundant carboxylase enzyme on earth, is sent across plasmodesmata E. A Cg acid (pyruvate) is formed in cells concentrically arranged around vascular bundle",
   "B=-C-D-E-A",
   "A=B=D+C-+E",
   "C=B-D-E-A",
   "C+B+D-+A-E"
  ],
  "134": [
   "Read the following statements and state true (T) or false ©. A. All the ATP production in chloroplast, is linked with development of proton gradient across a membrane, but ‘such is not the case with mitochondria B. Protons released due to splitting of water are released in the thylakoid lumen due to the location of the water splitting complex. C. The role of NADP reductase in removal of protons from stroma can not be observed on the surface of stroma lamellae D. If breakdown of proton gradient across thylakoid membrane occurred by simple diffusion igtea\\ diffusion, it would not result in ATP synth@si M Choose the correct option: [a|B|c|o| ort irr (@\\TIE Fe) (a) elt (a) @ (a) @ @@ (a) Zool 136.The secretions of which of the following mainly helps in lubrication of penis?",
   "Seminal vesicle",
   "Prostate gland",
   "Bulbourethral gland",
   "Vasa efferentia 1"
  ],
  "142": [
   "The functions of which among the following is maintained by testosterone? a. Epididymis b. Seminal vesicles c. Prostate gland d. Vas deferens Select the correct option.",
   "Only aandb",
   "Only bande",
   "Onlycandd",
   "a,b,candd"
  ],
  "143": [
   "In a hypothetical condition, if a 5-weeks pregnant female consumes a drug which inhibits the secretion of hCG, then",
   "Pregnancy will still continue normally",
   "CofPus luteum will still continue secreting progesterone at normal levels",
   "Placenta will start secreting high levels of progesterone immediately for compensating the loss of hCG",
   "Endometrium will start shedding off due to decrease in progesterone levels, 2"
  ],
  "152": [
   "\"Although the neural system provides _ point-to-point coordination among organs, stil regulation by endocrine system is required in human body’. Selegh the most appropriate explanation for the above ory\" E. A M",
   "Slow and short-lived response by for",
   "Widespread response of the former",
   "Dilly of the former to continuously regulate cellular functions Nerve fibres of former do not innervate all cells of the",
   "body"
  ],
  "165": [
   "All of the following are present in a mature sperm, except",
   "Spiral arrangement of mitochondria",
   "Tail for motility",
   "Large amount of cytoplasm in acrosome",
   "Haploid nucleus"
  ]
 },
 "FTS-07": {
  "67": [
   "Two moles of an ideal gas are compressed reversibly and isothermally from 100 L to 10 L at 300 K. Find q in kcal.",
   "2.76",
   "−2.76",
   "1.38",
   "−1.38"
  ],
  "1": [
   "In a series LCR circuit the half-power frequencies are ω₁ and ω₂. Find the resonance frequency.",
   "(ω₁+ω₂)/2",
   "√(ω₁ω₂)",
   "√[(ω₁²+ω₂²)/2]",
   "ω₁ω₂/(ω₁+ω₂)"
  ],
  "5": [
   "The 11th bright fringe in a liquid coincides with the 6th dark fringe in vacuum in Young’s experiment. Find the liquid’s refractive index.",
   "2",
   "1.8",
   "1.33",
   "1.67"
  ],
  "6": [
   "Unpolarised light of intensity I₀ passes through A, then B at 30° to A, then C at 45° to B. Find transmitted intensity.",
   "3I₀/8",
   "I₀/8",
   "I₀/4",
   "3I₀/16"
  ],
  "8": [
   "The quality factor of a series LCR circuit at resonance is",
   "ω₀L/R",
   "1/(ω₀RC)",
   "√(L/C)/R",
   "All of these"
  ],
  "9": [
   "A ray at 30° incidence enters water (n = 4/3) from a medium and emerges parallel to the surface into air. Find the medium’s refractive index.",
   "8/3",
   "3/2",
   "2",
   "√3"
  ],
  "10": [
   "A capacitor C is connected to V = −3t² + 6t volts. Which graph shows displacement current versus time?",
   "Downward parabola with positive intercept",
   "Downward parabola from origin",
   "Descending straight line with positive intercept",
   "Rising straight line with positive intercept"
  ],
  "11": [
   "Double slits 2 mm apart are immersed in a liquid of index 4/3. The screen is 8/3 m away and wavelength in air is 6000 Å. A glass sheet of index 1.5 covers one slit. Minimum thickness to shift the nearest minimum to the centre?",
   "900 nm",
   "1800 nm",
   "1200 nm",
   "450 nm"
  ],
  "12": [
   "In Young’s experiment λ = 900 nm and screen distance is 10 cm. The perpendicular from one slit meets the screen at the first minimum. Slit separation?",
   "0.2 mm",
   "0.4 mm",
   "0.1 mm",
   "0.3 mm"
  ],
  "14": [
   "Three lenses of focal lengths +10, −10 and +30 cm are separated by 5 cm and 10 cm in that order. Object is 30 cm left of the first. Final image position?",
   "40 cm right of second lens",
   "30 cm right of first lens",
   "30 cm right of second lens",
   "50 cm right of first lens"
  ],
  "15": [
   "A bulb runs equally bright on 10 V DC and sinusoidal AC. Find peak AC voltage.",
   "10 V",
   "10/√2 V",
   "10√2 V",
   "√2 V"
  ],
  "17": [
   "A bubble in a glass cube of side 15 cm appears 7 cm deep from one face and 5 cm from the opposite face. Find refractive index.",
   "5/4",
   "5/2",
   "3/2",
   "5/3"
  ],
  "19": [
   "A coil has impedance 10 Ω at 100/π Hz. Voltage leads current by 45°. Find inductance.",
   "20√2 H",
   "10√2 H",
   "1/(20√2) H",
   "1/(10√2) H"
  ],
  "24": [
   "How does capacitive reactance vary with frequency for a pure capacitor?",
   "Decreasing rectangular hyperbola",
   "Rising line from origin",
   "Horizontal line",
   "Initially constant then decreasing linearly"
  ],
  "31": [
   "In Young’s experiment consider 1. Phase difference is zero at the central bright fringe. 2. Maxima are equally spaced. 3. Intensity varies linearly with distance from the centre. Choose the correct option.",
   "Only 1 is incorrect",
   "Only 2 is incorrect",
   "Only 3 is incorrect",
   "All correct"
  ],
  "32": [
   "In single-slit diffraction which statement is correct?",
   "Every maximum has equal intensity",
   "Maxima on one side of the central maximum differ in intensity",
   "Central angular width decreases with decreasing slit width",
   "Central width is independent of slit width"
  ],
  "7": [
   "The angle of minimum deviation is equal to the prism angle A of an equilateral glass prism. The angle of incidence at which this minimum deviation occurs is",
   "60°",
   "30°",
   "4 Drean",
   "37°"
  ],
  "30": [
   "Consider the given statements & choose the incorrect option",
   "The shape of wavefront depends upon the shape of ight source",
   "The phase difference between various particles on the wavefront is zero",
   "Wavetronts travel with the speed of light in all directions in an isotropic medium",
   "Wavetront is the locus of all the particles vibrating at a 90° phase difference."
  ],
  "40": [
   "Two elements are connected in series across an AC source ‘of 10 V (rms) as shown. One element is a >% resistor, and. the other 1s an unknown resistor R. The rms voltage actoss. 5 @ resistor is 6 V. If the resistor R is now replaced bya pure inductor such that rms current in the circuit remains unchanged, the rms voltage across the inductor is, Cow} wre",
   "6V",
   "ev",
   "9Vv",
   "10v"
  ],
  "48": [
   "Which among the following are state functions? (@q (b)w ()q+w (d) AH (e) AS (2)",
   "and (b) only",
   "@), (b) and (¢) only",
   "(c), (d) and (e) only",
   "(6), @) and (e) only"
  ],
  "65": [
   "1 mol of an ideal gas undergoes a change of state from (2 atm, 3 L) to (4 atm, 10 L) with change in enthalpy (AH) of 40 L-atm then change in internal energy",
   "U) (in L-atm) is @ 6",
   "16",
   "74",
   "18"
  ],
  "74": [
   "Consider the following statements",
   "NaCl is more covalent than MgClo (ii) Cslis more ionic as compared to Nal (ii) AIS* has more polarising power than Mg2* Choose the incorrect statement D {) (only rean",
   "(ii) only",
   "(ii) & (il) only",
   "@ & (iii) only"
  ],
  "75": [
   "Consider the following species: (a) AICI3 (b) CHa (c) HoSO4 (d) PCls5 (e) BeClo The total number of species which are exception to octet rule is",
   "Q) 2",
   "3",
   "4",
   "5"
  ],
  "76": [
   "All of the following species have central atom with sp? hybridisation, except",
   "Q) NHg",
   "CCly",
   "H20",
   "SF4"
  ],
  "77": [
   "Choose the incorrect statement about resonance.",
   "Energy of resonance hybrid is always less than that of any of the canonical forms",
   "COg molecule has three canonical forms",
   "C.~C bond length in a benzene molecule is more than the C = C bond length ethene.",
   "An equilibrium exists between the canonical forms."
  ],
  "78": [
   "Choose the pair of species with different hybridisations on central atom but same shapes",
   "Jy and so,",
   "CO and XeF,",
   "Be) and HO",
   "Ig and XeFy"
  ],
  "84": [
   "Intramolecular hydrogen bonding is observed in NO,",
   "O OH OH",
   "cr”",
   "H20",
   "NH"
  ],
  "85": [
   "The formal charge on central oxygen atom in case of ozone molecule is",
   "2",
   "#1",
   "-1",
   "0"
  ],
  "90": [
   "C, and C, are the molar heat capacity at constant pressure and constant volume respectively for an ideal gas. The correct relationship between C, and C,, for 3 moles of an ideal gas is",
   "G+, =3R",
   "G-Ch=4",
   "Gp-Qu=R _&",
   "20, =F Bol"
  ],
  "95": [
   "The region of root which shows the maximum absorption of water and minerals",
   "Can be characterised by the cells that are small, thin- walled and with dense protoplasm",
   "Undergoes rapid elongation and enlargement",
   "Possesses undifferentiated cells",
   "Is found proximal to the region of elongation towards the base of stem"
  ],
  "108": [
   "Sclerenchymatous hypodermis is found in",
   "Dicot root",
   "Dicot stem",
   "Monocot root",
   "Monocot stem"
  ],
  "109": [
   "Lateral roots are formed by",
   "Endodermis",
   "Epidermis",
   "Pericycle",
   "Cortex"
  ],
  "119": [
   "Which of the following features is shared by bract and stipule?",
   "Both are leat-like structures",
   "Both are found associated with leaf base",
   "Absence of both of them can be represented by the symbol ‘Ebr’",
   "Both can be found in Solanum nigrum"
  ],
  "126": [
   "Read the following statements and state them as true (T) or False (F) a, Rose and lotus has apocarpous ovary. b. Floral characteristics are the only basis of classification and identification of flowering plants. c. Stems can be differentiated from roots on the basis of morphological features like the presence of unicellular hairs and positively phototropic nature. d. Leaf is a lateral outgrowth of stem, developed exogenously at the node, e, Epiphyllous stamens are found in lily while belladonna has epipetalous stamens. abede (Q)TTFTT @TFTTF (9) TFFTT (Q)FTTFF",
   "@",
   "@)",
   "3)",
   "(4)"
  ],
  "132": [
   "The three basic tissue systems in the flowering plants show which of the following common features?",
   "Presence of living mechanical tissue",
   "Can facilitate storage of food",
   "Dependence only on the epidermal appendages for gaseous exchange",
   "Constituted entirely by the cel"
  ],
  "142": [
   "Read the following statements. ‘a, Chewing tobacco increases blood pressure and heart rate, b, Morphine is given to a person as a painkiller after surgery c. Patients are advised to take cocaine which accelerates recovery after surgery d, Cannabinoids are generally taken by oral ingestion and inhalation. Choose the correct option wart, correct statements,",
   "abe",
   "abd",
   "b.c&ad",
   "acad"
  ],
  "153": [
   "Read the following statements and select the correct option w.rt. prevention and control of drug/alcohol abuse among adolescents,",
   "A.shild should be pushed unduly to perform beyond his/her threshold limits. Channelise the child's energy into healthy pursuits like",
   "sports, reading, music and other extracurricular activities. Parents and teachers need not to look for the dangér",
   "signs.",
   "Educating and counselling hiner to DOO n never accept disappointments and failures as part of life."
  ],
  "161": [
   "Assertion (A): In a person, the antibody titre produced after vaccination is lower than that produced after natural infection with the same antigen later in life, Reason (R): Vaccination always induces a primary immune response whereas a natural infection always produces a secondary immune response. In the light of above given statements, choose the correct option. Both (A) and (R) are true, (R) is the correct explanation (a) of (A).",
   "Both",
   "and (R) are true, but (R) is not the correct explanation of (A).",
   "(Ais true, (R) is false.",
   "Both (A) and (R) are false."
  ],
  "162": [
   "Select the incorrect statement.",
   "Each clone of lymphocytes is responsive to a single type of antigen,",
   "An antigen stimulates only those cells that possess complementary receptors for it.",
   "Before exposure to specific antigen, the clones of B- lymphocytes remain dormant in the lymphoid tissue. Each antibody is specific for a particular antigen due to",
   "the unique structural organization of amino acids in the constant portions of the light and heavy chains."
  ],
  "167": [
   "Early Greeks like Hippocrates as well as Indian Ayurveda system of medicine linked fever to excess ‘black bile’, Which modern practice directly challenged this belief?",
   "Studying ancient medical texts",
   "Demonstration of normal body temperature in person with black bile using thermometer",
   "Classifying people by personality type",
   "Correlating seasons with disease"
  ]
 },
 "FTS-08": {
  "3": [
   "When ²³⁷₉₂U is converted to ²⁰⁹₈₃Bi, x alpha and y beta-minus particles are emitted. Find x and y.",
   "5, 7",
   "7, 6",
   "7, 5",
   "6, 7"
  ],
  "5": [
   "A current of 0.5 A and voltage 10 V are recorded in an Ohm’s law experiment. Resistance?",
   "10 Ω",
   "10.5 Ω",
   "20 Ω",
   "4.5 Ω"
  ],
  "6": [
   "A stationary nucleus of mass M + Δm decays into masses M/3 and 2M/3. Find speed of the lighter fragment.",
   "c√(Δm/M)",
   "2c√(Δm/M)",
   "4c√(Δm/M)",
   "c√(2Δm/M)"
  ],
  "8": [
   "Find the ratio of nuclear radii of ²⁷Al and ¹²⁵Te.",
   "1 : 4",
   "3 : 5",
   "9 : 25",
   "27 : 125"
  ],
  "10": [
   "A nucleus of mass M emits a gamma photon of energy E. Find the recoil energy.",
   "E",
   "Mc²",
   "E²/(2Mc²)",
   "Mc²/2"
  ],
  "11": [
   "In Rutherford scattering, path A bends away above the nucleus, B turns back head-on, C bends towards the nucleus from below and D bends away below it. Which path is impossible?",
   "D",
   "B",
   "C",
   "A"
  ],
  "14": [
   "A concave mirror’s u–v graph intersects the line v = u at u = −10 cm. Find focal length magnitude.",
   "10 cm",
   "20 cm",
   "5 cm",
   "15 cm"
  ],
  "16": [
   "Assertion — All photoelectrons have the same kinetic energy. Reason — Einstein’s equation gives Kmax = hf − φ.",
   "Both true and reason explains assertion",
   "Both true but reason does not explain assertion",
   "Assertion true, reason false",
   "Assertion false, reason true"
  ],
  "17": [
   "A uniform metre scale pivoted at 50 cm carries 60 gf at 10 cm and 40 gf at 40 cm. What happens?",
   "Rotational equilibrium",
   "Anticlockwise rotation",
   "Net torque about 10 cm mark is zero",
   "Clockwise rotation"
  ],
  "20": [
   "The photoelectric graph of maximum kinetic energy versus frequency makes angle θ with the frequency axis. Find θ.",
   "tan⁻¹(h)",
   "tan⁻¹(h/e)",
   "tan⁻¹(1/h)",
   "tan⁻¹(e/h)"
  ],
  "23": [
   "On the binding energy per nucleon curve versus mass number, A and B are on the light side, C near the peak and D on the heavy declining side. Which is most likely to undergo fission?",
   "A",
   "B",
   "C",
   "D"
  ],
  "24": [
   "Which is true for an n-type semiconductor?",
   "Electron majority, trivalent dopant",
   "Electron majority, pentavalent dopant",
   "Hole majority, pentavalent dopant",
   "Hole majority, trivalent dopant"
  ],
  "27": [
   "Young’s modulus of an ideal unstretchable wire is",
   "0",
   "1",
   "2",
   "∞"
  ],
  "28": [
   "Find the ratio of centripetal accelerations of ground-state electrons in He⁺ and Li²⁺.",
   "4/9",
   "8/27",
   "9/4",
   "3/2"
  ],
  "30": [
   "Assertion — Electrons diffuse from n to p in an unbiased p–n junction. Reason — Electron concentration is greater in the n-region.",
   "Both true and reason explains assertion",
   "Both true but reason does not explain assertion",
   "Assertion true, reason false",
   "Assertion false, reason true"
  ],
  "32": [
   "A stationary nucleus of mass number 216 emits an alpha particle of energy E. Find the Q-value.",
   "53E/54",
   "E/53",
   "53E",
   "54E/53"
  ],
  "12": [
   "The ratio of de Broglie wavelengths of particles having same kinetic energy but mass ratio 4: 1 is",
   "1:2",
   "4:1",
   "1:4",
   "1:3"
  ],
  "19": [
   "According to Bohr’s model for hydrogen atom and hydrogen types atoms. Match the column-I with column-ll (Symbols have their usual meaning) Column-1 Column-H ' i () Proportional to = NEET: Proportional to Potential energy (il) Proportional to > d. Radius (iv) Proportional to 2 Choose the correct answer from the options given below.",
   "afi), btid, etiv), a)",
   "aii, bi), efi), diy",
   "ail), b(iv), c(i), adi)",
   "aii, bGiv), c(i), di) J"
  ],
  "31": [
   "Kinetic energy of the electron in the second orbit of He* ion will be",
   "34ev",
   "136ev",
   "-54.4ev",
   "68 eV"
  ],
  "41": [
   "Consider a charge particle moving in circular motion under the effect of uniform magnetic field. If Bohr's quantization postulate is applied on it, then ratio of its speed in 4\"\" exited state to 24 exited state will be",
   "$",
   "V3",
   "2",
   "v2"
  ],
  "44": [
   "A nucleus at rest splits into two nuclear parts having same density and radii in the ratio 1 : 2. Their velocities are in the ratio",
   "2:2",
   "4:1",
   "6:1",
   "8:1"
  ],
  "48": [
   "Calcium carbonate reacts with aqueous HCI to give CaCl2 and CO₂ according to the reaction, CaCO3(s) + 2HCI(aq) + CaClz(aq) + CO₂(g) + H20(!) The mass of CaCO3 required to react completely with fll mL of 0.25 M HClis.",
   "1.259",
   "0.3129",
   "0.6259",
   "259"
  ],
  "52": [
   "The mole fraction of a solute in an aqueous solution is Ml. The molality of the solution will be",
   "069m",
   "0.138 m",
   "69m",
   "13.88 m"
  ],
  "59": [
   "Boron has two stable isotopes, 2B (Jaq) R . The average atomic weight of boron is",
   "Q) 11.81u B EA I",
   "10.0u",
   "10.81u",
   "105u"
  ],
  "60": [
   "Molecular weight of a compound containing Be by mass is 2700 u. The number of Be atoms present in one molecule of compound is (atomic mass of Be is 9 u)",
   "40",
   "45",
   "35",
   "30"
  ],
  "64": [
   "(EET among the following is",
   "Th",
   "Pr",
   "Lu",
   "Lr"
  ],
  "72": [
   "The threshold frequency vg for a metal is MUNN s~. the maximum kinetic energy of an electron emitted when radiation of v = 1.0 x 1029 s~ hits the metal is",
   "1.98 x 10-203",
   "2.65 107293",
   "7.14 107193",
   "5.19 x 10-203"
  ],
  "79": [
   "Which one of the following represents all isoelectronic species?",
   "CN™, CO, NO* and Nz bd REA i",
   "ar, K*, Ca* and Cl",
   "Na*, Mg2*, O- and F-",
   "N20, N204, NO* and NO"
  ],
  "80": [
   "The quantum number of four electrons are given below. Ln=4,1=2, m=~2, m= Mn=4,1=0, m=0, ms =— MW, n=3,1=1, m=~1, ms == WV. n=5,1=1, m=-1, ms =>} The correct order of their decreasing energies for a multielectron species will be",
   "1>tv>m>t",
   "1=Wv>n=i",
   "IV>t>uom",
   "W>il>t>t 1"
  ],
  "83": [
   "Match list-I with list-II List-I List-Il (Quantum number) — (Orbital) an=5,1=4 (i) 4s b.n=4, 150",
   "5f c. wed, b= 2 Gil) 5g oe (4d option. (2). a(iii), b(ii), c(iv), di)",
   "a(i), b(iii), c(i), d(iv)",
   "ail), b(i), c(iv), d(ii)",
   "a(iv), b(i), e(iii), dGii)"
  ],
  "84": [
   "Consider the following statements. a. If the ground state electronic configuration of N atom is f iven by 1s 2s 2p then this electronic configuration is violating Paul's exclusion principle. b. Heisenberg uncertainty principle rules out existence of definite paths of electrons. c. The negative electronic energy for hydrogen atom means that the energy of the electron in the atom is lower than the energy of a free electron at rest. The incorrect statement(s) is/are",
   "conly",
   "aonly",
   "aand b only",
   "band c only 0"
  ],
  "88": [
   "The number of spectral lines obtained in visible region when electron of hydrogen atom sample de-excites from excited state to ground state is",
   "3",
   "4",
   "5",
   "15"
  ],
  "93": [
   "Monkey, gorilla and gibbon is placed under the order, named",
   "Animalia",
   "Mammalia",
   "Primata",
   "Chordata"
  ],
  "107": [
   "Gymnosperms are called naked seeded plants due to the absence of",
   "Tracheids",
   "Archegonia",
   "Integumented megasporangia",
   "Ovary wall 2"
  ],
  "109": [
   "In Volvox and Spirogyra",
   "Stored food is mannitol",
   "Gametes have two unequal laterally inserted flagella",
   "Major pigments are chlorophyll a and d",
   "Cogamous and isogamous sexual reproduction respectively is seen"
  ],
  "113": [
   "In conifers, all of the following features help to reduce the water loss, except",
   "Sunken stomata",
   "Thick cuticle",
   "Needle like leaves",
   "Highly reduced male gametophyte"
  ],
  "117": [
   "Which of the following statements is correct? Earlier classification systems included bacteria, blue",
   "green algae, fungi, mosses and the ferns under \"Monera Five kingdom classification proposed by Whittaker",
   "placed Paramoecium and Amoeba under animal kingdom.",
   "Classification system by Whittaker's included Chlamydomonas and Spirogyra under algae. The main criteria for Whittaker's classification includes",
   "cell structure, body organisation, mode of nutrition, reproduction and phylogenetic relationships. 3"
  ],
  "122": [
   "Identify the given figure and choose the correct statements about them. 0. 9099,)72'2 7%) *: LALLY) ian 4 <<< 54) ORK 1. PRIMING A MY HOUR (a) (b) A. Both'(a) and (b) were not mentioned in the R.H. Whittaker classification system because they both can either have ic material. regents, an acellular organism that causes mosaic aves of one of the fumigatory plant belonging to Solanaceae. C.-Both have protein coat called a capsomere made up of ‘small subunits called capsids. The correct one(s) is/are.",
   "OnlyB",
   "Onlyc",
   "Only A and B",
   "Only A and"
  ],
  "123": [
   "Which of the following features is common for Sphagnum, Selaginella and Cycas?",
   "Male and female sex organs are multicellular and borne on the same plant body.",
   "Zygote do not undergo reduction division immediately instead they undergo mitotic division to form the embryo.",
   "They Produce two kind of spores, macro and micro spores.",
   "Main plant body is diploid and they are photosynthetic. 1"
  ],
  "127": [
   "Read the following statements and identify the correct sequence of events occurring in the life cycle of mosses. P. Development of sporophyte consisting of foot, seta and capsule. (a) Dispersal of spores. R. Formation of spores by meiosis. S. Sex organs are produced at the apex of leafy gametophyte.",
   "R-Q-+P-S8",
   "Q-P-S-R",
   "P-=R-S-Q",
   "S-P-R-=Q 1"
  ],
  "131": [
   "r-phycoerythrin is major pigment in the members of a class of algae",
   "Where cell wall is composed of cellulose, pectin and polysulphate esters.",
   "With cellulosic cell wall usually covered on the outside by a gelatinous coating of algin.",
   "Muhich most of them have membrane bound inclusion bodies called pyrenoids in the chloroplast.",
   "Inwhich oogamy is not observed. 5"
  ],
  "143": [
   "Downstream processing in biotechnology refers to",
   "$rowing of the cells on a small scale that harbour cloned genes of interest",
   "Addition of microbes into fermentor along with the large quantities of culture medium",
   "Latge scale production of a product by using the bioreactors The process which includes separation and purification",
   "of the products after the completion of the biosynthetic stage 6"
  ],
  "145": [
   "Two DNA samples of 10 kb having two restriction sites for EcoRI was completely digested using EcoRI and the result obtained after agarose gel electrophoresis is shown below. ep | Choose the option which holds true for the above mentioned condition",
   "The DNA sample in lane 2 is a 10 kb circular plasmid.",
   "The smallest fragment of DNA in lane 2 is closer to cathode.",
   "The largest fragment in lane 2 is of 10 kb size.",
   "IM lane 1, two fragments of same size have been obtained. . * oe we"
  ],
  "152": [
   "Bt toxin does not kill the Bacillus thuringiensis itself because",
   "[tS inactivated form binds to the surface of midgut epithelial cells of the target insects only.",
   "Itexists as a protoxin",
   "Pores cannot be created in cell wall of bacterium even by the activated form of the Bt toxin.",
   "It is converted into an active non-harmful form of toxin due to the alkaline pH of the gut"
  ],
  "159": [
   "Choose the incorrect option w.rt. the Green Revolution in India.",
   "Mexican varieties of wheat was introduced",
   "Norman Borlaug and M.S. Swaminathan collaborated to bring about this revolution",
   "During this revolution, the increased yields were only due to the use of improved crop varieties",
   "Involved the use of agrochemicals"
  ],
  "166": [
   "Patent can be granted for how many of the following? a. An invention b. An improvement in an earlier invention . The process of generating a product Select the correct option.",
   "Zero",
   "One",
   "Three",
   "Two"
  ],
  "172": [
   "A forensic laboratory receives a highly degraded sample of nails from a crime scene. For the identification of the individual, the forensic scientists decide to perform PCR. For successful amplification of this degraded sample, the scientists must",
   "USe_small-sized oligonucieosides to inhibit DNA synthesis",
   "Perform all the steps of the PCR reaction at a constant low temperature",
   "USe_a thermostable DNA polymerase to withstand repeated heating cycles",
   "Perform PCR without adding the reverse primer for extension of the DNA sample obtained from the nails Be - . Pram ."
  ]
 },
 "FTS-10": {
  "1": [
   "In a vernier calliper, N + 1 vernier divisions coincide with N main scale divisions. If 1 MSD is 0.1 mm, find the vernier constant in cm.",
   "1/(10N)",
   "1/[100(N + 1)]",
   "100N",
   "10(N + 1)"
  ],
  "3": [
   "The terminal voltage of the battery, whose emf is 10 V and internal resistance 1 Q, when connected through an external resistance of 4 Q as shown in the figure is 42 : 12: : 10V ;",
   "4v",
   "6V",
   "sv",
   "10V"
  ],
  "7": [
   "In an ideal transformer, the tums ratio is 3 = 4. The ratio Vg : Vp is equal to (the symbols carry their usual meaning)",
   "1:2",
   "2:1",
   "dea",
   "1:4"
  ],
  "42": [
   "‘4 metallic bar of Young's modulus, 0.5 x 1012 N m-2 and coefficient of linear thermal expansion 10~ °c, length 1 m and area of cross-section 10? m? is heated from 0°C to 100°C without expansion or bending. The compressive force developed in itis:",
   "5x 103N",
   "50x 103 N",
   "100 1031N",
   "2«103N"
  ],
  "52": [
   "Which one of the following alcohols reacts instantaneously with Lucas reagent?",
   "CHg - CHg - CH - CH20H CH, - CH, - CH- OH",
   "| CH, CH, - CH - CH,OH",
   "| CH, i",
   "CH, - ¢ -OH CH,"
  ],
  "63": [
   "Which reaction is NOT a redox reaction?",
   "Zn +CuSOg ~ ZnSO4 + Cu",
   "2KCIOg +12 + 2KI03 + Clp",
   "H2* Clo + 2HCI",
   "BaClz + NagSO4 ~ BaSO4 + 2NaCl"
  ],
  "65": [
   "‘Spin only’ magnetic moment is same for which ofthe following ions? aTet B.cr2* cc. Mn2* D.Fee* E, sc3* Choose the most appropriate answer from the options given below.",
   "Band D only",
   "Aand E only",
   "Band C only",
   "AandD only 1"
  ],
  "68": [
   "The E° value for the Mn?*/Mn2* couple is much more positive than that of Cr3*/cr?* or Fe?*/Fe®* due to required change of",
   "a to d4 configuration",
   "a® to d® configuration",
   "a4tod° configuration",
   "0? tod configuration"
  ],
  "83": [
   "Major products A and B formed in the following reaction sequence, are OH H.C, PBr, alc, KOH —_A —>sB (major) S (major) Br H.C. H,C.",
   "A= ; B= Br H.C, H,C",
   "A= ; B= OH OH HC Br HC.",
   "A= ; B= OH O° H.C, Br HC.",
   "a ; B="
  ],
  "120": [
   "\\dentify the correct description about the given figure S SE",
   "Wind pointed plant inflorescence showing flowers with well exposed stamens.",
   "Water pollinated flowers showing stamens with mucilaginous covering",
   "Cleistogamous flowers showing autogamy.",
   "Compact inflorescence showing complete autogamy"
  ],
  "131": [
   "In both sexes of cockroach, a pair of jointed filamentous structures called IEEE are present on",
   "sth segment",
   "10\" segment",
   "8!\" and 9! segment",
   "11\" segment 1"
  ]
 },
 "FTS-03": {
  "2": [
   "Three equal masses m are fixed at the vertices of an equilateral triangle of side a. Find their gravitational potential energy.",
   "0",
   "−3Gm²/a",
   "−3√3 Gm²/a",
   "3Gm²/(2a)"
  ],
  "5": [
   "A satellite in circular orbit has gravitational potential energy E₀. Its kinetic and total energies respectively are",
   "−E₀/2, E₀/2",
   "−E₀, E₀/2",
   "E₀/2, E₀/2",
   "E₀, −E₀/2"
  ],
  "16": [
   "A material with Young’s modulus Y is under stress P within its elastic limit. Find elastic energy per unit volume.",
   "PY/2",
   "P²/(2Y)",
   "P/(2Y)",
   "2P/Y"
  ],
  "20": [
   "Two masses m and M are separated by r. Find the ratio of gravitational field at m due to M to that at M due to m.",
   "M : m",
   "M² : m²",
   "1 : 1",
   "√m : √M"
  ],
  "23": [
   "Mass m₁ is at the origin and mass m₂ at (r, r). Find the force on m₂ due to m₁.",
   "Gm₁m₂(î + ĵ)/(2r²)",
   "−Gm₁m₂(î + ĵ)/(2r²)",
   "Gm₁m₂(î + ĵ)/(2√2 r²)",
   "−Gm₁m₂(î + ĵ)/(2√2 r²)"
  ],
  "24": [
   "Terminal velocity of a spherical ball of radius a falling through viscous liquid is proportional to",
   "a",
   "a²",
   "a³",
   "a⁻¹"
  ],
  "33": [
   "A uniform rod hangs vertically from a ceiling. How does stress vary with distance from the ceiling?",
   "Increasing curve of increasing slope",
   "Straight line rising from the origin",
   "Constant positive stress",
   "Straight line falling from maximum to zero"
  ],
  "34": [
   "A and B are spherical blackbody stars. The radius of A is 400 times that of B and A radiates 10⁴ times the power of B. Find the ratio λᴮ/λᴬ of peak wavelengths.",
   "0.5",
   "2",
   "0.75",
   "1.33"
  ],
  "38": [
   "A spherical black body in surroundings at T₀ receives parallel rays of intensity I₀. Assuming only radiative heat exchange, find its steady temperature.",
   "[T₀⁴ + I₀/(4σ)]^(1/4)",
   "[T₀⁴ + 4σ/I₀]^(1/4)",
   "T₀^(1/4) + I₀/(4σ)",
   "T₀^(1/4) − I₀/(4σ)"
  ],
  "49": [
   "Which reaction does not produce N₂ gas?",
   "Heating (NH₄)₂Cr₂O₇",
   "NH₄Cl + Ca(OH)₂",
   "Heating Ba(N₃)₂",
   "Heating NH₄Cl + NaNO₂"
  ],
  "60": [
   "Total number of Cr–O–Cr bridges in Cr₂O₇²⁻ is",
   "6",
   "10",
   "1",
   "4"
  ],
  "64": [
   "Correct order of oxidising power is",
   "VO₂⁺ > Cr₂O₇²⁻ > MnO₄⁻",
   "MnO₄⁻ > VO₂⁺ > Cr₂O₇²⁻",
   "VO₂⁺ > MnO₄⁻ > Cr₂O₇²⁻",
   "MnO₄⁻ > Cr₂O₇²⁻ > VO₂⁺"
  ],
  "68": [
   "How many moles of Cr₂O₇²⁻ oxidise one mole of H₂S to sulphur in acidic medium?",
   "3",
   "2",
   "1/2",
   "1/3"
  ],
  "75": [
   "Arrange ligands in increasing order of field strength.",
   "SCN⁻ < F⁻ < C₂O₄²⁻ < NCS⁻",
   "F⁻ < C₂O₄²⁻ < NCS⁻ < SCN⁻",
   "SCN⁻ < C₂O₄²⁻ < F⁻ < NCS⁻",
   "C₂O₄²⁻ < F⁻ < NCS⁻ < SCN⁻"
  ],
  "77": [
   "Which gas evolves when zinc reacts with dilute nitric acid?",
   "NO₂",
   "NO",
   "N₂O",
   "N₂"
  ],
  "103": [
   "An electron micrograph shows beads on a string in chromatin. Select the correct statement.",
   "400 bases of dsDNA wrap around four pairs of histones per nucleosome.",
   "Nucleosomes form just before DNA synthesis at replication forks.",
   "The nu-body has five types of proteins with basic amino acids.",
   "The proteins of the repeating unit are synthesised during G₂."
  ],
  "157": [
   "A sigmoid oxygen dissociation curve shows Hb saturation of 35% at 20 mmHg, 75% at 40 mmHg and over 90% from 70 to 100 mmHg. Select the incorrect statement.",
   "Between 70 and 100 mmHg Hb remains at least 90% saturated.",
   "Individuals can still perform efficiently at 40 mmHg because Hb remains nearly 75% saturated.",
   "Between 30 and 40 mmHg alveolar pO₂, Hb is less than 50% saturated.",
   "A drop from 40 to 20 mmHg releases substantial oxygen to active tissue."
  ],
  "178": [
   "Select the incorrect statement.",
   "Cells use oxygen and produce energy and substances like CO₂ that are harmful if they accumulate.",
   "Frogs can breathe through multiple respiratory structures including lungs.",
   "Flatworms exchange O₂ and CO₂ by diffusion across the entire body surface.",
   "All vertebrates respire through lungs."
  ]
 },
 "FTS-06": {
  "30": [
   "Which description correctly represents magnetic field lines of a bar magnet?",
   "N to S outside and N to S inside",
   "S to N outside with no lines inside",
   "N to S outside and S to N inside forming closed loops",
   "N to S outside with no lines inside"
  ],
  "36": [
   "Which graph is correct for a constant resistance?",
   "V versus I rises linearly from the origin",
   "R versus V is horizontal",
   "I versus R is vertical",
   "All of these"
  ]
 },
 "PRENEET-02": {
  "47": [
   "Formaldehyde reacts with PhCH₂MgBr followed by H₂O. The product is oxidised with CrO₃/H₂SO₄, treated with NaOH and heated with NaOH/CaO. Major product?",
   "Benzene",
   "Ethylbenzene",
   "Toluene",
   "Benzyl alcohol"
  ],
  "63": [
   "Which ethylene glycol conformer is most stable?",
   "Staggered anti, OH groups 180° apart",
   "Eclipsed with OH groups aligned",
   "Eclipsed with each OH aligned with H",
   "Staggered gauche, OH groups 60° apart"
  ],
  "80": [
   "Which statement is incorrect?",
   "In light, air oxidises CHCl₃ to poisonous carbonyl chloride (phosgene).",
   "Freon-12 is prepared from tetrachloromethane by the Swarts reaction.",
   "DDT has the structure CCl₃CH(C₆H₄Cl-p)₂.",
   "Biphenyl with two ortho COOH groups on one ring and two ortho Br groups on the other is optically active."
  ]
 },
 "FTS-13": {
  "2": [
   "The CGS unit of moment of inertia is",
   "kg m²",
   "g m²",
   "kg cm²",
   "g cm²"
  ],
  "6": [
   "A swimmer’s speed relative to water is v. River width is b and current speed u. Minimum crossing time?",
   "b/u",
   "b/v",
   "b/√(v² + u²)",
   "b/√(v² − u²)"
  ],
  "14": [
   "A particle strikes smooth ground at speed u and angle 30° to horizontal. If e = 1/√2, find rebound speed.",
   "7u/(2√2)",
   "√7 u/(2√2)",
   "√(8/9) u",
   "u/2"
  ],
  "20": [
   "A 1 kg block on a smooth table is linked over a pulley to hanging blocks of 2 and 3 kg connected vertically. Strings are light and inextensible. Find acceleration.",
   "20/3 m/s²",
   "40/3 m/s²",
   "25/3 m/s²",
   "50/3 m/s²"
  ],
  "23": [
   "Two bubbles of radius 1 cm each coalesce isothermally in vacuum. New radius?",
   "√2 cm",
   "2 cm",
   "1/2 cm",
   "8 cm"
  ],
  "31": [
   "Potential V has a positive peak at r = 0, rising on the left and falling on the right. If E = −dV/dr, what is the sign of E on the two sides?",
   "Negative on both",
   "Negative on left and positive on right",
   "Positive on left and negative on right",
   "Positive on both"
  ],
  "33": [
   "A 2 kg body is projected at 20 m/s at 60° above horizontal. Find the torque magnitude of its weight about launch point after 2 s. Take g = 10 m/s².",
   "200 N m",
   "200√3 N m",
   "400√3 N m",
   "400 N m"
  ],
  "39": [
   "How does the phase difference of current relative to source voltage vary across resonance ω₀ in an ideal series LC circuit?",
   "Linear rise on either side with a jump at resonance",
   "+π/2 below resonance and −π/2 above",
   "−π/2 below resonance and +π/2 above",
   "Continuous linear decrease through zero"
  ],
  "42": [
   "A long wire carries I along +z. Find B⃗ at (a,b,0).",
   "μ₀I(aĵ − bî)/[2π(a²+b²)]",
   "μ₀I(aî + bĵ)/[2π(a²+b²)]",
   "μ₀I(−aî + bĵ)/[2π(a²+b²)]",
   "μ₀I(aî + bĵ)/[2π(a²+b²)^(3/2)]"
  ],
  "55": [
   "An alkene gives equimolar 2-butanone and propanal on reductive ozonolysis. What is the major HBr addition product?",
   "3-Bromo-4-methylhexane",
   "2-Bromo-3-methylhexane",
   "3-Bromo-3-methylhexane",
   "2-Bromo-4-methylhexane"
  ],
  "73": [
   "Which reaction gives an alkene as the major product?",
   "Secondary alcohol with CrO₃",
   "Primary alcohol over Cu at 573 K",
   "Tertiary alcohol over Cu at 573 K",
   "Alcohol with acyl chloride in pyridine"
  ],
  "81": [
   "Which reagent distinguishes ethanal and propanone?",
   "I₂/NaOH",
   "Neutral FeCl₃",
   "Tollens’ reagent",
   "Lucas reagent"
  ],
  "88": [
   "Chlorocyclohexane reacts with KCN, hot acidic water, Br₂/red phosphorus and then water. Identify the major product.",
   "2-Bromocyclohexanecarbonitrile",
   "1-Bromocyclohexanecarboxylic acid",
   "2-Bromocyclohexanecarboxylic acid",
   "2-Bromocyclohexanol"
  ],
  "147": [
   "Which graph best represents enzyme activity versus pH?",
   "Irregular zigzag",
   "Rise followed by plateau",
   "Sideways parabola",
   "Bell-shaped curve"
  ]
 },
 "BIO-PYQ-XI-02": {
  "98": [
   "Black rust of wheat is caused by",
   "Puccinia",
   "Mucor",
   "Aspergillus",
   "Rhizopus"
  ]
 },
 "BIO-PYQ-XI-05": {
  "7": [
   "Roots of which plant contain an oxidising agent?",
   "Carrot",
   "Soyabean",
   "Mustard",
   "Radish"
  ],
  "98": [
   "In a grass embryo the cotyledon is represented by",
   "Scutellum",
   "Prophyll",
   "Coleoptile",
   "Coleorhiza"
  ]
 },
 "BIO-PYQ-XI-19": {
  "57": [
   "Melatonin is produced by",
   "Thymus",
   "Skin",
   "Pituitary",
   "Pineal gland"
  ]
 },
 "BIO-PYQ-XII-12": {
  "8": [
   "Which is not a function of an ecosystem?",
   "Energy flow",
   "Decomposition",
   "Productivity",
   "Stratification"
  ]
 },
 "FTS-04": {
  "14": [
   "Which graph depicts Charles’ law for an ideal gas?",
   "PV vs V is horizontal",
   "V/T vs V is horizontal",
   "P/T vs T is horizontal",
   "PV/T vs T rises linearly from zero"
  ],
  "22": [
   "Transverse waves travel at 30 m/s on a string under 3 N tension. Cross-section is 2/27 cm². Find the material density.",
   "0.045 kg/m³",
   "135 kg/m³",
   "450 kg/m³",
   "13500 kg/m³"
  ],
  "23": [
   "Two fixed-end springs of stiffness k support a light movable pulley via a string. A second string tied to its axle passes under a lower pulley carrying mass m and is fixed to the ceiling. Find the period of oscillation.",
   "4π√(m/k)",
   "π√(m/2k)",
   "π√(m/k)",
   "2π√(m/k)"
  ],
  "27": [
   "Three non-reacting gases each at P, V, T are mixed into volume V at temperature T. Find final pressure.",
   "P/3",
   "P",
   "3P",
   "√3 P"
  ],
  "29": [
   "A polyatomic ideal gas has 3 translational and 3 rotational degrees of freedom. Find Cₚ/Cᵥ.",
   "7/5",
   "7/6",
   "4/3",
   "5/3"
  ],
  "31": [
   "RMS speed of a gas is V. Pressure doubles at constant temperature. New RMS speed?",
   "V",
   "2V",
   "4V",
   "V/2"
  ],
  "38": [
   "The straight-line acceleration–displacement graph of an SHM passes through the origin with slope −8 s⁻². Find the frequency.",
   "2/π Hz",
   "√2/π Hz",
   "2√2/π Hz",
   "1/π Hz"
  ],
  "41": [
   "A string is divided into segments with fundamental frequencies f₁, f₂, f₃. What is the relation with original frequency f₀?",
   "1/f₀ = 1/f₁ + 1/f₂ + 1/f₃",
   "f₀ = f₁ + f₂ + f₃",
   "√f₀ = √f₁ + √f₂ + √f₃",
   "1/√f₀ = 1/√f₁ + 1/√f₂ + 1/√f₃"
  ],
  "44": [
   "Which displacement-time graph represents periodic motion?",
   "Identical triangular peaks repeating every T",
   "Identical curved arches repeating every T",
   "Identical trapezoidal pulses repeating every T",
   "All of these"
  ],
  "46": [
   "Slope of log₁₀ k vs 1/T is −10 K. Find the activation energy.",
   "R",
   "23.03R",
   "R/23.03",
   "10R"
  ],
  "54": [
   "A one molal solution of CrCl₃·xNH₃ gives three times the boiling point elevation of one molal glucose. Assuming complete ionisation and coordination number 6, find x.",
   "4",
   "5",
   "6",
   "2"
  ],
  "55": [
   "Which rate versus concentration graph represents a zero-order reaction?",
   "Straight line rising from zero",
   "Horizontal straight line",
   "Decreasing hyperbola",
   "Increasing convex curve"
  ],
  "62": [
   "Henry constants for A, B, C and D are 30.2, 1.32, 1.07 × 10⁻⁴ and 0.27 kbar at the same temperature. Which has maximum solubility in water?",
   "A",
   "B",
   "C",
   "D"
  ],
  "87": [
   "Find Kc for Cu(s) / Cu²⁺(0.01 M) ∥ Cu²⁺(0.1 M) / Cu(s).",
   "10²",
   "10⁻²",
   "10",
   "1"
  ]
 },
 "FTS-14": {
  "4": [
   "A ball is projected at 20 m/s at 60° to horizontal. Find its speed at the highest point in m/s.",
   "Zero",
   "10",
   "20",
   "10√3"
  ],
  "13": [
   "Which graph shows susceptibility χ vs 1/T for a paramagnet?",
   "Horizontal line",
   "Rising convex curve",
   "Straight line rising from origin",
   "Falling straight line"
  ],
  "14": [
   "A and B are each passed through NOT gates and then fed to a NOR gate. Identify the equivalent gate.",
   "OR",
   "AND",
   "NOR",
   "NAND"
  ],
  "19": [
   "r⃗(t) = 4tî + 2t²ĵ + 5k̂ in metres. Find speed and direction relative to x at t = 1 s.",
   "3√2 m/s, 30°",
   "3√2 m/s, 45°",
   "4√2 m/s, 45°",
   "4√2 m/s, 60°"
  ],
  "24": [
   "A medium has permittivity 2ε₀ and permeability 1.5μ₀. Find its refractive index.",
   "3",
   "2",
   "√2",
   "√3"
  ],
  "29": [
   "Earth’s escape speed is 11.2 km/s. An object is launched vertically at 22.4 km/s. Find its speed at infinity.",
   "11.2 km/s",
   "11.2√3 km/s",
   "11.2√2 km/s",
   "Zero"
  ],
  "33": [
   "A 1 kg object strikes a wall at 1 m/s at 60° to the wall and reflects at the same angle. Contact lasts 0.1 s. Find the average force on the wall.",
   "10√3 N",
   "20√3 N",
   "30√3 N",
   "Zero"
  ],
  "34": [
   "A pendulum has period √3 s in air. It is immersed in a non-viscous liquid with density one-fourth of the bob density. New period?",
   "2 s",
   "√3/2 s",
   "2√3 s",
   "2/√3 s"
  ],
  "43": [
   "A 2 kg block is placed on a 30° rough incline with μ = 1/√3. Take g = 10 m/s². Find net force.",
   "10 N",
   "20 N",
   "10√3 N",
   "Zero"
  ],
  "55": [
   "X converts RCOOH into RCH₂OH after acidic hydrolysis and RCH=CH₂ into RCH₂CH₂OH after alkaline peroxide treatment. Identify X.",
   "NaBH₄",
   "H₂/Pd",
   "B₂H₆",
   "LiAlH₄"
  ],
  "66": [
   "Which species is least basic?",
   "Guanidine",
   "Guanidinium ion",
   "Urea",
   "O-protonated urea"
  ],
  "79": [
   "One mole of p-bromochlorobenzene reacts with one mole of Mg in dry ether followed by D₂O. Identify X.",
   "1,4-Dideuteriobenzene",
   "p-Bromodeuteriobenzene",
   "p-Chlorodeuteriobenzene",
   "p-C₆H₄(OD)₂"
  ],
  "82": [
   "Chlorocyclobutane reacts successively with KCN, hot aqueous HCl, Br₂/red phosphorus and water. Identify the product.",
   "1-Bromo-1-chlorocyclobutane",
   "Bromocyclobutane",
   "Cyclobutanecarbonyl bromide",
   "1-Bromocyclobutanecarboxylic acid"
  ],
  "83": [
   "2-(2-Oxopropyl)cyclopentanone is treated with NaBH₄ then hot H₂SO₄. Find the major product.",
   "2-(Prop-1-enyl)cyclopentanone",
   "3-(Prop-1-enyl)cyclopentene",
   "1-(Prop-1-enyl)cyclopentene",
   "1-Allylcyclopentene"
  ],
  "84": [
   "Which compound does not react with Hinsberg’s reagent?",
   "Cyclohexylamine",
   "Piperidine",
   "Benzylamine",
   "N-Ethyl-N-methylaniline"
  ],
  "85": [
   "Which benzenediazonium chloride reacts fastest with alkaline phenol?",
   "p-Methoxy derivative",
   "Unsubstituted",
   "p-Methyl derivative",
   "p-Nitro derivative"
  ],
  "87": [
   "Which compound loses its identity in aqueous solution?",
   "FeSO₄·(NH₄)₂SO₄·6H₂O",
   "K₃[Fe(CN)₆]",
   "[Co(NH₃)₃Cl₃]",
   "K₂[Zn(OH)₂Cl₂]"
  ],
  "145": [
   "Which is the quiescent stage of the cell cycle?",
   "G₁",
   "G₀",
   "M",
   "G₂"
  ]
 },
 "FTS-11": {
  "1": [
   "A [MIMI battery is connected across a 10 Q resistor and current of 5 A flows. The internal resistance of the battery is",
   "50",
   "109",
   "209",
   "259"
  ],
  "2": [
   "The main objective of taking mean of several observations in an experiment is",
   "To avoid zero error in the instrument",
   "To increase the precision of measurement",
   "To take observations keenly",
   "To minimize random errors in an experiment"
  ],
  "26": [
   "The area of cross-section of the wider tube shown in figure is [Mljcm®. If a mass of 20 kg is placed on the massless piston, then the difference in heights A in the level of water in the two tubes is",
   "200m",
   "45cm",
   "50cm",
   "40cm"
  ],
  "33": [
   "A point source of light is used in a photoelectric experiment. If the source is moved closer to the emitting metal plate, then the stopping potential will",
   "Increase",
   "Decrease",
   "Remain constant",
   "Either increase or decrease"
  ],
  "40": [
   "Figure shows a standard two slit arrangement with slits: S,, S,. P, and P; are the two points on either side of central maxima (P) where intensity is half of the maximum intensity. screen , P; P 2 T st Ss. S, 2 PA ‘| ‘second screen At P, on the screen, there is a hole and behind P, is a second 2-slit arrangement with slits S; and S, and a second screen behind them. Then",
   "The second screen would be totally dark",
   "There would be no interference pattern on the second ‘screen but it would be lighted",
   "There would be single bright point on the second screen",
   "There would be regular two slit pattern on the second screen, 1"
  ],
  "42": [
   "An electron makes a transition from an excited state to the {ground state of a hydrogen like atomlion. Then its",
   "Kinetic energy decreases and potential energy increases",
   "Kinetic energy increases and potential energy decreases",
   "Both kinetic energyand potential energy decrease",
   "Both kinetic energy and potential energy increase"
  ],
  "61": [
   "Which of the following will give fastest Sy1 reaction? CH,CI",
   "o",
   "CHz = CH-CH2cI CH; - CHLCHY.",
   "| ci a",
   "Cty -G—CHs CHs 1"
  ],
  "78": [
   "The activation energy for a reaction, if its rate triples when the temperature is raised from 30°C to 40°C is (R=8.314 J mot K7; log 3 = 0.477)",
   "103k) mor",
   "44.3) mor",
   "86.62 kJ mor",
   "160.71 k3 mor"
  ],
  "89": [
   "The solubility of AgCI in 0.1 M aqueous solution of CaCl2 is (Kp of AgCl is 1.8 x 10710)",
   "1.8 x 10-® moti?",
   "9x 10-9 molt",
   "91072 mol t=",
   "1.8 x 1071 mot it 2"
  ],
  "92": [
   "A man suffering from colour-blindness, married a normal woman whose father was colour-blind. What is the ‘expected pattern in their children?",
   "75% of the progeny would be colourblind",
   "Allthe daughters would be colourblind but all the sons would be normal",
   "50% sons and 50% daughters would be colourblind",
   "Allthe sons would be colourblind but all the daughters would be normal"
  ],
  "109": [
   "In human beings, the respiratory pigment is °X’ that helps in the transport of 'Y' and CO through blood. The role of *Y’ in regulation of respiratory rhythm is quite insignificant. Identity ‘x’ and ‘Y’ and select the correct statement regarding 'X’ and ‘Y’",
   "°X’has a very high affinity for‘Y\" than CO",
   "One Molecule of *X' combines with a maximum of four molecules of °Y’",
   "YS tansported in chemical combination with °X' in RBCs in the form of carbamino-haemoglobin",
   "‘Y'is more soluble than COz in water"
  ],
  "110": [
   "The structure among the following which forms the part of the conducting zone of human respiratory system and is not ‘supported by incomplete cartilaginous rings is",
   "Initial bronchiole",
   "Trachea",
   "Tertiary bronchus",
   "Terminal bronchiole"
  ],
  "124": [
   "Select the correctly matched pair.",
   "Makoi Leaf base is swollen and is called pulvinus",
   "Cassia = Imbricate aestivation in corolla” and actinomorphic flowers",
   "Matigold ~ Ovary has a single ovule attached to the placenta present at its base",
   "Rose - Apocarpous gynoecium wi"
  ],
  "125": [
   "Among the givermproducts, how many of the following are produced by the activity of monerans? (a) Beer (b) Swiss cheese (6) Cyclosporin A",
   "Bread (e) Curd (9) Dosa and Il Choose the correct option Q) Two",
   "Three",
   "One",
   "Four"
  ],
  "126": [
   "Select the correct statement,",
   "Families like Poaceae and Anacardiaceae are characterized on the basis of reproductive features only indica, tuberosum and leo represent the specific",
   "epithets while Panthera, Mammalia and Gibbon represent genera. ‘The scientist, who used Systema Naturae as the title of",
   "his publication, also gave two kingdom classification system of living organisms",
   "Canidae includes classes like Carnivora and Primata"
  ],
  "129": [
   "The common feature between Spirogyra, Gelidium and Pinus is",
   "Presence of archegonia and pyrenoids in chloroplast",
   "The presence of free-living sporophytic and gametophytic stage",
   "Sexual reproduction by non-motile gametes",
   "The predominance of chlorophyll a and b as major pigments"
  ],
  "135": [
   "Rana tigrina is similar. to Homo sapiens in possessing/exhibiting (a) Ureotelic mode of excretion (b) Renal portal system (c) Hepatic portal system (a) Nucleated RBCs (e) Red coloured pigment, namely haemoglobin Select the correct option.",
   "a,b,c, dande",
   "b.candd only",
   "a, bande only",
   "a,cande only"
  ],
  "136": [
   "How many of the following sexually transmitted infections ‘are completely curable if detected early and treated properly? ‘Syphilis, Genital herpes. HIV infection, Trichomoniasis, Hepatitis-B, Chlamydiasis Choose the correct option.",
   "One",
   "Three",
   "Two",
   "Four 2"
  ],
  "137": [
   "Read the following statements Statement A: Evolution of herbicide resistance in weeds occurred over a relatively short time scale due to strong selection pressure. Statement B: Resistance conferring mutations developed in weeds as a direct result of herbicide exposure which ‘explains that evolution is a directed process in the sense of determinism. Choose the correct option.",
   "Both statements A and B are correct,",
   "Both statements A and B are incorrect",
   "Only statement A is correct",
   "Only statement B is correct"
  ],
  "141": [
   "The first transgenic cow produced milk enriched with the human protein alpha lactalbumin, present at a concentration of",
   "1.2 gramstitre",
   "4.2 gramsfitre",
   "24 gramsiivec.42",
   "3.8 gramsfltre"
  ],
  "151": [
   "Choose the incorrect match w.r. function of the tubules present in the human kidney.",
   "PCT- Selective secretion of NHg into the filtrate DCT- Maintains the pH of blood by selective secretion",
   "+ of H Collecting duct — Selective secretion of Na* and",
   "— HCO3",
   "Ascending li"
  ],
  "154": [
   "How many of the hormones given in the box below interact with the intracellular receptors and play a vital role in erythropoiesis? Cortisol, Thyroxine, Estradiol, Testosterone, Adrenaline, ‘Somatotropin Select the correct option.",
   "Three",
   "Four",
   "Five",
   "Two"
  ],
  "155": [
   "Identify the human developmental stage shown below in a normal pregnant woman. Select the option that correctly indicates its right place of occurrence. Oo OCON Celanese (a) A",
   "Middle partoPevidiiet",
   "Uterus",
   "End part of oviduct",
   "Starting point of oviduct"
  ],
  "157": [
   "Match column-| with column-I Column Column-tt (a) The algae in which fucoxanthin is abundant and (Shows absence of stored food is laminarin bs (0) The organism in which gullet and cilia are present and it _{!) Produces sexual Baie nee spores endogenously (ii) Can asexually (c) The organism in which __ reproduce by motile fruiting body is ascocarp zoospores and can be sed as food",
   "The organism which belongs to the class to which causative (\\V) Shows presence of auentotvnestnstalsoSprepaton Choose the correct option, ) aiid, BG), ei), atv)",
   "a(i, biv), et), i)",
   "aliv), b(), cli), i)",
   "ali), b(v),ctid, dQ) :"
  ],
  "158": [
   "Observe the section of a plant part shown below: Based on that choose the correct statement about it. acces cee ay Papo — 8 2.132% Ay Oscar —< presse sce A es Fos Qs 2522S E PeissessineaNtag ty @ 05 ee, oH pape, Re cts Sas Oh Psiverreceed PRIN 2 OS, a! (¢ 62: G BOF oo",
   "8: Cand G are parenchymatous and € is composed of complex permanent tissue All the tissues present on the inner side of C are",
   "derived from part of stelar region and are secondary.in origin.",
   "C is starch sheath and D is in the form of semi-lunar patches of sclerenchyma.",
   "Mand F are the members of simple permanent tissue and present on the outer side of phloem."
  ],
  "162": [
   "In the below given pedigree chart, the shaded symbols represent the trait expression which is under consideration. ‘On the basis of this, choose the correct option regarding it. P t 7 2 7 OS Ib 2 4 8 7 5 67 Wh T2354",
   "sepresents the inheritance pattern of myotonic dystrophy and haemophilia",
   "It represents the inheritance of a trait that is X-linked dominant",
   "Wdividuals (2),",
   "and_mH(1) ean never be the carriers for any trait under consideration (a) The individual 12) and 1) are affected with disorders like Turner's'orKlinfeter's syndrome"
  ],
  "163": [
   "Read the following stages in the life cycle of gymnosperms. ‘Arrange the following stages in the correct sequence. (A) Meiosis in megaspore mother cell (8) Formation of male cone and female cone in sporophyte (C) Landing of pollen grain on the opening of ovule (a) Embryo formation (€) Formation of archegonia Choose the correct answer from options given below:",
   "DAB.CE",
   "A.B.E,C,D",
   "B.A, E,C,D",
   "D.E.C.B.A"
  ],
  "176": [
   "Consider the following: a. Tiny finger-like structure b. Included under female external genitalia cc. Lies at the upper junction of the two labia minora above the urethral opening d. Homologous to penis Allof the above-givenatts are true for",
   "Hymen",
   "Clitoris",
   "Mons pubis",
   "Vagina :"
  ],
  "177": [
   "Choose the option which represents the correct decreasing order of cellular components according to their percentage of total cellular mass.",
   "Water > Proteins > Nucleic acids > Carbohydrates > Lipids > tons",
   "Nudleic acids > Proteins > Lipids > Carbohydrates > lons > Water",
   "Pidteins > Nucleic acids > lons > Carbohydrates > Water > Lipids",
   "1095 > Lipids > Carbohydrates > Nucleic acids > Proteins > Water"
  ],
  "178": [
   "Anopheles is similar to Ascaris in a. Having organ-system level of body organisation b. Exhibiting internal fertilisation c. Possessing complete alimentary canal d. Having a pseudocoelom Choose the correct option.",
   "aandc only",
   "band d only",
   "a, b and c only",
   "a,b, candd"
  ],
  "180": [
   "A 26-year-old women has regular 28-days menstrual cycle. Hormonal analysis shows: * Rise in estrogen from day 6\" to 13%\" * Asharp LH surge on about 14!\" day + Rise in progesterone after 15\"\" day ‘The primary trigger for LH surge is",
   "Rising estrogen from corpus luteum",
   "Decline in FSH levels",
   "Inhibition of GHRH secretion",
   "Sustained high estrogen exerting positive feedback i ea Scan the QR Code fe i ay Detailed Video Solt i EY (Video will be available to access post 8 p. F"
  ]
 },
 "FTS-12": {
  "27": [
   "Rotational kinetic energy per molecule for a diatomic gas sample kept at temperature T is (kg is Boltzmann constant)",
   "pho?",
   "Sher",
   "ket fo. ~",
   "Ske ;"
  ],
  "31": [
   "Two coherent «monochromatic light beams of intensities and 4/ are’ superposed. The maximum and minimum possible intensities in the resulting beam are",
   "Sl'and 1",
   "5! and 3/",
   "9/and/",
   "9/ and 3"
  ],
  "35": [
   "In a fusion process, two nuclei A and B fuse to form nucléus | C and energy is released. If their binding energies are Ba , Ep and E¢ respectively, Then",
   "Ec< Eat 4",
   "Ec=Eat Eb &",
   "Ec> Eat Eb sh ld",
   "Ec=2Ea Aa eS"
  ],
  "40": [
   "A system consists of 3 particles each of mass m located at point (1, 2), (2, 3) and (3, 4). The coordinates of the center of mass of system are",
   "G2)",
   "2)",
   "(2,3)",
   "(2,2)"
  ],
  "71": [
   "Which among the following expressions is correct for Heisenberg's uncertainty principle?",
   "E: Uncertainity of energy; At: Uncertainity of time ) () Arx Av< pe",
   "Apx Av>&",
   "dex dv>t",
   "AExAt>%"
  ],
  "78": [
   "Consider the following compounds/ species 9° \" OQ A O",
   "(ii) (iii) O of Se O, (iv) (v) (vi) The number of compounds/ species which obey Huckel's tule is () 2",
   "5",
   "4",
   "6"
  ],
  "99": [
   "A dihybrid cross is performed between two pea plants with genotype BBYY and bbyy, The gene B controls synthesis of starch grains and gene Y controls seed colour, Choose the correct option w.t, the F2 generation if Fy progeny obtained by this cross is selfed.",
   "25% of the progeny will be having wrinkled yellow seeds",
   "12.5% of the seeds would be round-green with intermediate size starch grains.",
   "The phenotypic ratio obtained will be 3:5: 1: 4: 2:1 (ay 35% of the progeny of F2 generation will be having more",
   "‘than two dominant alleles"
  ],
  "105": [
   "Select the incorrect statement w.rt. polymorphism.",
   "Polymorphism arises due to mutations",
   "Polymorphism in DNA sequence is the basis of DNA fingerprinting",
   "Polymorphism represents variation at genetic level",
   "Polymorphism do not play any role in evolution and speciation"
  ],
  "114": [
   "41 the presence of Ca2* channel blockers, which of the following will be true, during synaptic transmission?",
   "Neurotransmitter will be released but Na* channels of post-synaptic neuron will not open",
   "Neurotransmitter will not be released but Na* channels of post-synaptic neuron will open",
   "Neurotransmitter will be released and K* channels on post-synaptic neuron will open up Neither neurotransmitter will be released subsequently",
   "nor the Na* channels of post-synaptic neuron will open up"
  ],
  "122": [
   "The sequence of template and coding strand of eukaryotic DNA is given below: 3 TACCTATGCACGCAG 5° Template 5'ATGGATACGTGCGTC 3’ Coding ‘Choose the correct option for it. (A) In the produced mRINA, there is a codon that will code for phenylalanine, (B) On the produced mRNA, there will be binding of tRNA on start codon, having anticodon sequence as 3’ UAC 5’, (C) For the termination, there will be binding of release factor to the anticodon having 5’UAA 3 sequence, (0) If 12\" nucleotide from 5' end is replaced by adenine in coding strand then the mRNA will code only for two amino acids, How many of the above statement(s) is/are correct?",
   "One",
   "Two",
   "Three",
   "Four"
  ],
  "127": [
   "The four chromatids of each bivalent chromosomes become distinct and clearly appear as tetrads in X sub-stage of reduction division, where recombinase is active, Select the option which is true for the stage that occurs just before sub-stage X :",
   "Formation of synaptonemal complex.",
   "Recombination between homologous chromosomes is completed,",
   "Meiatic spindle is assembled to prepare the homologous chromosomes for separation.",
   "Nucleolus and nuclear membrane reappear."
  ],
  "144": [
   "Which of the following alternations in renal physiology\\is most consistent with impaired/reduced ADH secretion? Reduced permeability of the distal convoluted tubule to",
   "water,",
   "Defeased sodium reabsorption in the _pr@ximal convoluted tubule. ,",
   "Enhanced glomerular fitration leading to decrease in output of urine.",
   "Failure of counter-current mechanism in the loop\" of Henle,"
  ],
  "146": [
   "Select the incorrect statement. Afferent nerve fibres conduct sensory impulses from",
   "peripheral tissues and organs toward the central nervous system,",
   "The somatic neural system conveys motor impulses from the central nervous system to skeletal muscles.",
   "The autonomic neural system transmits impulses from the CNS to involuntary organs and smooth muscles, The visceral nervous system functions independently of",
   "the peripheral nervous system and includes only efferent fibres supplying to internal organs."
  ],
  "164": [
   "Find. the statement that is not correct with regard to the Intérnal structure of dicot root.",
   "Innermost layer of cortex have a deposition of water- impermeable, waxy material suberin,",
   "Pericycle forms lateral root and vascular cambium,",
   "Conjunetive tissue is not the component of stele,",
   "%vlem and phloem within a vascular bundle are arranged in an alternate manner along the different radii,"
  ],
  "179": [
   "Select the incorrect statement wir.t. muscle contraction.",
   "During shortening of a muscle, reduction in size of | band is seen, while the A-band retains its size",
   "Binding of a new ATP with the myosin heads breaks the cross-bridge between actin and myosin Pumping of Ca®* from sarcoplasm into sarcoplasmic",
   "cisternae exposes the active site of actin filaments for ) myosin",
   "Rapid and repeated activation of voluntary muscles can lead to fatigue due to lactic acid accumulation"
  ]
 },
 "PRENEET-01": {
  "4": [
   "& shell is fired from a canon at a speed of 240ms-'in the direction 37°above the horizontal. The average velocity of shell in its entire journey is (Take g = 10 ms~2)",
   "144ms?",
   "192ms!",
   "162ms!",
   "240ms\"!"
  ],
  "5": [
   "The temperature of an ideal gas is -23°C. To what temperature the gas should be heated so that the rms speed becomes three times of the initial speed?",
   "1977 °c",
   "2250 °C",
   "250°C",
   "500°C"
  ],
  "12": [
   "A box of mass 4 kg is pulled up by a cord, along a rough surface (coefficient of friction is 0.2) inclined at 37°with the horizontal. The tension in the cord is 60 N. The acceleration of the box is (Take g = 10 ms~*)",
   "9ms=",
   "6.4ms2",
   "74ms2",
   "Zero"
  ],
  "17": [
   "The output (Y) of the given logic implementation is similar to the output of ania gate A B Y A",
   "AND",
   "NAND",
   "NOR",
   "oR"
  ],
  "24": [
   "A bob of heavy mass m is suspended by a light string of length 1. The bob is given a horizontal velocity vas shown in figure. The string becomes slack when the bob has risen to a height h above the lowest point. if the angle between the string and vertical at the slack point is a, then the value of Sis",
   "2-3cosa",
   "2+3cosa",
   "3+2c08a",
   "3-2c0sa"
  ],
  "31": [
   "A thermodynamic gaseous system is taken through the cycle abcda as shown below. The work done by the gas along the path bcis d 400.em* -eee 8 Vv 100 cm*P ~~ ~~ ty b 5 f 1 ' 100 kPa 300 kPa P—>",
   "Zero",
   "303",
   "-903",
   "903"
  ],
  "42": [
   "A solid cylinder of length 1 m and radius 1.5 m is connected across a source of emf 20 V and negligible intemal resistance as shown in figure. The resistivity of the rod as function of x (x measured from left end) is given by p=aoz, where ao is a positive constant. The electric field at point A ata distance 20 cm from left end is na laren! 20v",
   "2vIm",
   "4vim",
   "8vim",
   "6 vim"
  ],
  "43": [
   "In accylindrical region having radius R, magnetic field varies with time as, B=a+bt. The magnitude of induced emf through the loop of radius R at t= 1 will be",
   "=f",
   "mRa",
   "mR",
   "Zero"
  ],
  "44": [
   "A sphere of radius ris moving with constant terminal velocity v, in a viscous fluid. The rate of heat generation will increase by what factor if the radius of the sphere is doubled? (assuming the same fluid and same density difference driving the motion)?",
   "16 times",
   "32 times",
   "Btimes",
   "4 times"
  ],
  "49": [
   "Consider the following statements (a) The single N — N bond is weaker than the single P — P bond. (b) Phosphorus and arsenic can form dx—dx bond with transition metals when their compounds like P(C2Hg)s and ‘As(CoHs)s act as ligands. (c) Thermal decomposition of ammonium dichromate gives ammonia gas as one of the produets. The correct statements are (2)",
   "and (b) only",
   "(b) and (c) only",
   "(a), (b) and (c)",
   "(a) and (c) only"
  ],
  "54": [
   "Consider the following reaction sequence",
   "NaNH CH.CH.C - CH Tener A(Major) (Major)B | N Liquid NH, Major product B is HY 7 NH. () - = Q H.C. CH HY i CH",
   "- = Q H.C. H HY cy H",
   "ie = a H.C. CH",
   "CHs~CH2~ CH2~CH2~ CH;"
  ],
  "56": [
   "Match List-l with List-II List| (Reaction) maar OH (i) NaOH a ()) Filtig reaction (ili) HO CN f",
   "SnCIJHCL, (jy Gatterman-Koch —— (HO reaction anhyd AICI CuCl cl d. e Na (iv) Kolbe's reaction —— Dry ether Choose the correct match",
   "ativ), bil), fi), dQ) 2 alii), BG), c(i, a)",
   "alii, BG, ctv), adi)",
   "aliv), bil), e(), (i)"
  ],
  "58": [
   "58 Given below are the two statements: one is labelled as Assertion (A) and other is labelled as Reason (R) Assertion (A): Aniline is less basic than cyclohexylamine. Reason (R): In aniline, the lone pair on nitrogen is delocalised in the benzene ring In light of above statements, choose the correct answer (a) Bath (A) and (R) are true and (R) is the correct explanation of (A),",
   "Both",
   "and (R) are true but (R) is not the correct explanation of (A).",
   "(A)is true but (R) is false",
   "(A)is false but (R) is true"
  ],
  "60": [
   "Consider the following statements (a) Mixture of CO and Ha is called synthesis gas. (b) Buckminsterfullerene contains twenty six membered rings. (c) SiOz on reaction with NaOH forms NagSiOg. ‘The correct statements are (2)",
   "and (b) only",
   "(a), (b) and (c) (8)",
   "and (¢) only",
   "(b) and (c) only"
  ],
  "62": [
   "Consider the following compounds: CH. ta) H OH H OH CH NO NO. » CD () Br CH SOH oO) SOH CH (dy H Br H Br CH. Optically active compound(s) is/are (2)",
   "and (b) only",
   "(a), (b) and (c) only",
   "(b) only",
   "(a), (b), (c) and (a)"
  ],
  "65": [
   "Correct order of electronegativity of the given elements based on Pauling scale is",
   "P>casiral",
   "C>P>siral",
   "C>P>Al>Si",
   "P>C>Al>si"
  ],
  "67": [
   "If the radius of second Bohr orbit of Li?* ionis « pm, then the radius of third Bohr orbit of He* ion will be",
   "$2 pm",
   "42 pm",
   "ea pm",
   "32 pm"
  ],
  "69": [
   "For the reaction, A(i) ~ 2B(g) + C(g) if AU=4.2 kcal, AS = 40 cal K~! at 300 K then AG for the reaction will be",
   "-7.5 kcal",
   "-6.0 kcal",
   "-4.5 kcal",
   "-8.1 kcal"
  ],
  "84": [
   "100 mL of 0.08 M acetic acid is mixed with 400 mL of 0.02 M NaOH solution. The pH of the resultant solution becomes ( pK, of acetic acid = 4.76)",
   "85",
   "92",
   "96",
   "75"
  ],
  "85": [
   "Consider the given reaction = at_—_ equilibrium N2(q) +3H2(9) © 2NHs(g). If small amount of helium gas is added to the given reaction at constant pressure then",
   "Formation of ammonia will increase",
   "Dissociation of ammonia will increase",
   "There is no effect on equilibrium",
   "Equilibrium constant value will decrease"
  ],
  "96": [
   "Which one of the following is the characteristic feature of pteridophytes?",
   "Seeds are naked",
   "They have independent sporophyte and gametophyte",
   "Seeds are enclosed in fruits",
   "They have flowers for reproduction"
  ],
  "97": [
   "Match List | with List Il. List! List 1 a. Estrogen (i) Hypothalamus b. Aldosterone (ji) Pars distalis, ¢. Gonadotropin (iii) Adrenal cortex 4. Somatostatin (iv) Ovary Choose the correct answer from the options given below:",
   "ati), bGw), c(i), adi)",
   "aliv), bil), efi), dQ)",
   "aliv), bail), (0, adi)",
   "ali), Bi), efi), d(v)"
  ],
  "103": [
   "What is the main function of the centrosome during mitosis?",
   "To repair damaged DNA",
   "To regulate cell growth",
   "To form mitotic apparatus",
   "To synthesise new DNA"
  ],
  "109": [
   "Given below are two statements; One is labelled as Assertion (A) and the other is labelled as Reason (R). Assertion (A): Pollen grains coming in contact with the stigma is a chance factor in both wind and water pollination. Reason (R): In wind and water pollinated flowers, the flowers produce enormous amount of pollen when compared to the number of ovules available for pollination. In the light of the above statements, choose the correct answer from the options given below",
   "Ais true but Ris false",
   "Ais false but Ris true",
   "BothA and R are true and Ris the correct explanation of A",
   "Both A and R ate tue but R is not the correct explanation of A"
  ],
  "131": [
   "Which are correct: ‘A. Cancer detection is based on biopsy and histopatho- logical studies of the tissue and blood. B. MRI uses strong magnetic field and ionizing radiations to accurately detect pathological changes in the living tissue. C. Antibodies against cancer-specific antigens are used for detection of certain cancers. D. c-onc when inactivated under certain conditions, could lead to oncogenic transformation of the cells, E. Majority of chemotherapeutic drugs have side effects like anemia. Choose the correct answer from the options given below",
   "Aand B only",
   "A.C and E only",
   "8, Cand D only",
   "Dand E only"
  ],
  "134": [
   "In algae, the fronds mainly help in which one of the following?",
   "Anchorage to the substratum",
   "Formation of fruiting body",
   "Nutrient mobilisation",
   "Performing photosynthesis"
  ],
  "135": [
   "Given below are two statements: one is labelled as Assertion (A), and the other is labelled as Reason (R). Assertion (A): The Golgi apparatus remains in close association with the endoplasmic reticulum. Reason (R): Materials to be packaged in the form of vesicles from the ER fuse with the cis face of the golgi apparatus and move towards the maturing face. In the light of the above statements, choose the correct answer from the options given below:",
   "Ais true but Ris false",
   "Ais false but Ris true",
   "BothA and R are true and R is the correct explanation of A",
   "Both A and R ate tue but R is not the correct explanation of A"
  ],
  "139": [
   "In over 60% of angiosperms, how many meiotic and mitotic divisions need to occur for the development of a mature male gametophyte that can be released, from a microspore mother cell?",
   "1 meiosis and 1 mitosis",
   "No meiosis and 2 mitosis",
   "2 meiosis and 3 mitosis",
   "1 meiosis and 2 mitosis"
  ],
  "142": [
   "Given below are two statements; One is labelled as Assertion (A) and other is labelled as Reason (R). Assertion (A): Cells of endothecium have a-cellulosic fibrous bands arising from inner tangential wall and have hygroscopic nature. Reason (R): Along with endothecium, epidermis and middle layer perform the function of protection and help in dehiscence of anther. In light of the above statements, choose the most appropriate answer from the options given below:",
   "Ais true but Ris false",
   "Ais false but Ris true",
   "BothA and R are true and R is the correct explanation of A",
   "Both A and R are true but R is not the correct explanation of A"
  ],
  "158": [
   "Who developed the chemical method that was instrumental in synthesising RNA molecules with defined combination of bases?",
   "Marshall Nirenberg",
   "Severo Ochoa",
   "Har Gobind Khorana",
   "George Gamow"
  ],
  "174": [
   "The correct sequence of events in a life cycle of pteridophytes is ‘A. Male gametes are released to the mouth of archegonium B. Sporophytes bear sporangia that subtended by leaf-like appendages C. Formation of antherozoids and archegonia D. Formation of zygote E. The spores germinate to give rise to prothallus Choose the correct answer from the options given below:",
   "B.E,C,A,D",
   "B,E,A,D,C",
   "DEACB",
   "BEA CD"
  ]
 },
 "BIO-PYQ-XI-09": {
  "16": [
   "Which one of the following is the most abundant protein in the animals?",
   "Collagen",
   "Lectin",
   "Insulin",
   "Haemoglobin"
  ],
  "17": [
   "Which one of the following glucose transporters is insulin-dependent?",
   "GLUT 1",
   "GLUT II",
   "GLUT III",
   "GLUT IV"
  ],
  "18": [
   "Which one is the most abundant protein in the animal world?",
   "Trypsin",
   "Haemoglobin",
   "Collagen",
   "Insulin"
  ],
  "19": [
   "Conjugated proteins containing carbohydrates as prosthetic group are known as",
   "Chromoproteins",
   "Glycoproteins",
   "Lipoproteins",
   "Nucleoproteins Topic-Nature of Bond Linking Monomers in a Polymer"
  ],
  "22": [
   "Inulin is a polymer of:",
   "Amino acids",
   "Glucose",
   "Fructose",
   "Galactose"
  ],
  "24": [
   "Which one of the following is a non-reducing carbohydrate?",
   "Maltose",
   "Sucrose",
   "Lactose",
   "Ribose 5-phosphate"
  ],
  "27": [
   "Which of the following is a reducing sugar?",
   "galactose",
   "gluconic acid",
   "β-methyl galactoside",
   "sucrose"
  ],
  "28": [
   "Most abundant organic compound on earth is",
   "Protein",
   "Cellulose",
   "Lipids",
   "Steroids"
  ],
  "33": [
   "A polysaccharide, which is synthesized and stored in liver cells, is",
   "arabinose",
   "galactose",
   "lactose",
   "glycogen"
  ],
  "35": [
   "DNA synthesis can be specifically measured by estimating the incorporation of radio labelled",
   "thymidine",
   "deoxyribose sugar",
   "guanine",
   "uracil"
  ],
  "37": [
   "Which one contains four pyrimidine bases?",
   "GATCATGC",
   "GCUAGCAA",
   "UACCGGAA",
   "TGCCTAAGG"
  ],
  "38": [
   "Adenine is",
   "Purine",
   "Pyrimidine",
   "Nucleoside",
   "Nucleotide"
  ],
  "39": [
   "Which is distributed more widely in a cell?",
   "DNA",
   "RNA",
   "Chloroplasts",
   "Spherosomes"
  ],
  "40": [
   "In RNA, thymine is replaced by",
   "Adenine",
   "Guanine",
   "Cytosine",
   "Uracil"
  ],
  "41": [
   "The basic unit of nucleic acid is",
   "Pentose sugar",
   "Nucleoid",
   "Nucleoside",
   "Nucleotide"
  ],
  "42": [
   "DNA is composed of repeating units of",
   "Ribonucleotides",
   "Deoxyribonucleotides",
   "Ribonucleotides",
   "Deoxyribonucleotides"
  ],
  "44": [
   "Alpha-helix is found in which level of protein structure?",
   "Secondary structure",
   "Tertiary structure",
   "Quaternary structure",
   "Primary structure"
  ],
  "48": [
   "\"Ramachandran plot\" is used to confirm the structure of",
   "DNA",
   "RNA",
   "Proteins",
   "Triacylglycerides"
  ]
 },
 "BIO-PYQ-XI-12": {
  "43": [
   "During which stage in the complete oxidation of glucose are the greatest number of ATP molecules formed from ADP? [NCERT | Page-160, 161 | 2005]",
   "glycolysis",
   "krebs cycle",
   "conversion of pyruvic acid to acetyl Co-A",
   "electron transport chain"
  ]
 },
 "BIO-PYQ-XII-02": {
  "95": [
   "Amount of yolk and its distribution are changed in the egg. Which one is affected?",
   "Pattern of cleavage",
   "Formation of zygote",
   "Number of blastomeres",
   "Fertilisation"
  ]
 },
 "BIO-PYQ-XII-05": {
  "102": [
   "Which one of the following makes use of RNA as a template to synthesize DNA? 2005 (A) DNA polymerase",
   "GUCTAUTCG (2) GACUAUCG (3) GAUTATUG (4) UACTATCU In transcription, the DNA site at which RNA polymerase binds is called 2003 (1) enhancer (2) promoter (3) regulator (4) receptor",
   "RNA polymerase",
   "Reverse dependant RNA polymerase",
   "DNA dependant RNA polymerase The template sequence of CTGATAGC is transcribed over mRNA as 2004"
  ]
 },
 "BIO-PYQ-XII-09": {
  "60": [
   "Which one of the following palindromic base sequences in DNA can be easily cut at about the middle by some particular restriction enzyme? M 5' CGTTCG 3' 5' ATGGTA 3' 5' GATATG 3' 5' CTACTA 3' 5' GAATTC 3' 5' CTTAAG 3' 5' CACGTA 3' 5' CTCAGT 3' DNA or RNA segment tagged with a radioactive molecule is called: [NCERT|Page-167 | 2010]",
   "biodiesel production (2) seedless fruit production (3) energy production from sewage (4) gene transfer without a vector",
   "Probe (4) Plasmid Clone 2009 Restriction endonucleases are enzymes which (1) make cuts at specific positions within the DNA molecule (2) recognize a specific nucleotide sequence for binding of DNA ligase",
   "restrict the action of the enzyme DNA polymerase",
   "remove nucleotides from the ends of the DNA molecule Polyethylene glycol method is used for 2009"
  ]
 },
 "BIO-PYQ-XII-13": {
  "31": [
   "The table below gives the population (in thousands) of ten species (A-J) in four areas (i-iv) consisting of the number of habitats given within brackets against each. Study the table and answer the question which follows: Area and Number of habitats A B C D E F G H I J (i) (11) 2.3 1.2 0.52 6.0 - 3.1 1.1 9.0 - 10.3 (ii) (10) 10.2 - 0.62 - 1.5 3.0 - 8.2 1.1 11.2 (iii) (13) 11.3 0.9 0.48 2.4 1.4 4.2 0.8 8.4 2.2 4.1 (iv) (12) 3.2 10.2 11.1 4.8 0.4 3.3 0.8 7.3 11.3 2.1 Which area out of (i) to (iv) shows maximum species diversity? (2) (iii)",
   "(i)",
   "",
   "(iv)",
   "(i)"
  ],
  "61": [
   "Cryopreservation of gametes of threatened species in on biodiversity. viable and fertile condition can be referred to as:- (2) Western Ghats have a very high degree of species RS richness and endemism. [NCERT | Page-225 | 2015]",
   "Advanced ex-situ conservation of biodiversity",
   "In situ conservation by sacred groves the developed countries. (3) In situ cryo-conservation of biodiversity",
   "Conservation of biodiversity is just a fad pursued by",
   "The desert areas of Rajasthan and Gujarat have a (4) In situ conservation of biodiversity very high level of desert animal species as well as"
  ],
  "64": [
   "An example of ex situ conservation is: (2) Accelerated species loss (3) Lesser inter-specific competition [NCERT | Page-225 | 2014; 2002]",
   "National Park",
   "Seed Bank",
   "Wildlife Sanctuary (4) Sacred Grove 89. World Summit on Sustainable Development was",
   "Species richness"
  ]
 }
};
  const seen = new WeakSet();
  function prepare(tests) {
    for (const [id, test] of Object.entries(tests)) {
      if (seen.has(test)) continue;
      seen.add(test);
      for (const item of test.questions || []) {
        const row = records[id]?.[item.n];
        if (row) {
          item.q = row[0];
          if (row.length === 5) item.o = row.slice(1);
        }
        item.q = item.q.replace(/ *[(]official key *= *[1-4][)]/gi, '');
        item.o = item.o.map((value,i) => {
          if (/^Option [(][1-4][)]/.test(value)) return 'Choice ' + (i+1) + (id === 'FTS-01' ? ' · text unavailable' : ' · see original scan');
          return String(value || '').trim() || 'Text missing from source';
        });
      }
    }
  }
  function scan(q) {
    if (!q.img || (!/^[0-3]-\d+-\d+$/.test(q.img) && !/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(q.img))) return '';
    return '<details class="sp-source"><summary>View original scan</summary><sunny-scan alt="Original question and diagrams" data-ref="'+q.img+'"></sunny-scan></details>';
  }
  return {prepare,scan};
})();
