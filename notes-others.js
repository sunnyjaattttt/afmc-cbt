// Sunny Prep physics revision • original summaries and examples, ordered by the existing chapter IDs.
// Scope reference https://neet.nta.nic.in/document/syllabus-for-neet-ug-2026-examination/
window.SP_NOTES_SEED=(window.SP_NOTES_SEED||[]).concat([
  {
    "id": "phy01",
    "s": "Physics",
    "t": "1. Units & Measurements",
    "b": "Units likh kar pehle check karo ki answer kis type ki quantity hai. 0.00450 m mein 3 significant figures hain.\n### Dimensions & precision\n- **SI base units** m, kg, s, A, K, mol, cd. Force = [MLT⁻²], energy = [ML²T⁻²], pressure = [ML⁻¹T⁻²].\n- Every term in a sum needs the same dimensions. Dimensions alone cannot give a numerical constant like ½.\n- **Rounding** When adding or subtracting, keep the fewest decimal places among the inputs. When multiplying or dividing, keep the fewest significant figures. Round at the end.\n- **Maximum error** For sums or differences, add absolute errors. For z = xᵃyᵇ, Δz/z ≈ |a|Δx/x + |b|Δy/y for small errors.\n### Practical\n- Vernier least count = 1 MSD − 1 VSD for a usual direct vernier (main and vernier scale divisions). Use outer jaws for external diameter, inner jaws for bore, rod for depth.\n- Screw gauge least count = pitch ÷ circular divisions. Reading = main scale + coinciding division × least count − signed zero error.\n### Common mistake\nA reading can be precise but inaccurate if the instrument has a zero error.\n### Worked example\nA sphere has radius (2.00 ± 0.01) cm. Since V ∝ r³, maximum percentage error ≈ 3 × (0.01/2.00) × 100 = **1.5%**.",
    "check": [
      "A screw advances 0.5 mm per turn and has 50 divisions. What is its least count?",
      "0.5/50 = **0.01 mm**. A positive zero error would be subtracted from the observed reading."
    ]
  },
  {
    "id": "phy02",
    "s": "Physics",
    "t": "2. Motion in a Straight Line",
    "b": "Pehle positive direction choose karo. Uske baad displacement, velocity aur acceleration ke signs fix karo.\n### Motion graphs\n- **Average speed** = total distance / total time. Average velocity = displacement / total time.\n- Slope of x–t gives v. Slope of v–t gives a. A tangent gives the instantaneous value.\n- Signed area under v–t gives displacement. Add the magnitudes of the areas for distance. Area under a–t gives Δv.\n### Constant acceleration\n- v = u + at, Δx = ut + ½at², v² = u² + 2aΔx and Δx = (u + v)t/2.\n- If up is positive, a = −g throughout free flight. Speed decreases when v and a have opposite signs.\n- **Relative velocity** v of A as seen by B = vA − vB.\n### Common mistake\nA turning point can have v = 0 and a ≠ 0. At maximum height gravity still acts.\n### Worked example\nA car slows from 20 m/s to rest in 4 s uniformly. a = (0 − 20)/4 = −5 m/s². The triangular v–t area gives **40 m**.",
    "check": [
      "Equal distances are covered at 30 and 60 km/h. What is the average speed?",
      "Take 60 km each way. Total time = 2 + 1 = 3 h. Average = 120/3 = **40 km/h**."
    ]
  },
  {
    "id": "phy03",
    "s": "Physics",
    "t": "3. Motion in a Plane",
    "b": "Projectile ka horizontal aur vertical motion alag solve karo. Dono ka time same hota hai.\n### Vectors\n- From the positive x-axis, Aₓ = A cosθ and Aᵧ = A sinθ. Unit vector along A = A⃗ / |A⃗|.\n- Resultant magnitude = √(A² + B² + 2AB cosθ). Dot product = AB cosθ. Cross product magnitude = AB sinθ, direction by right-hand rule.\n### Projectile & circular motion\n- Ignore air drag. x = u cosθ × t and y = u sinθ × t − ½gt² relative to launch.\n- **Same landing level** T = 2u sinθ/g, R = u² sin(2θ)/g. Horizontal range peaks at 45°.\n- **Maximum rise** H = u² sin²θ/(2g). At the top only the vertical velocity vanishes.\n- **Uniform circle** v = ωr, a = v²/r = ω²r inward, period = 2π/ω.\n### Common mistake\nFor a throw from a roof, use the actual vertical displacement to find time. The same-level range formula fails.\n### Worked example\nLaunch at 20 m/s, 30°, g = 10 m/s². Vertical component = 10 m/s. T = 2 s and R = 10√3 × 2 = **20√3 m**.",
    "check": [
      "Same speed and level, angles 30° and 60°. Which projectile stays longer?",
      "**60°**. Its time is √3 times as long, though the two ranges are equal."
    ]
  },
  {
    "id": "phy04",
    "s": "Physics",
    "t": "4. Laws of Motion",
    "b": "Har body ka alag free-body diagram banao. Friction contact surfaces ke beech relative slipping ko oppose karta hai.\n### Forces & momentum\n- In an inertial frame ΣF⃗ = dp⃗/dt = ma⃗ for fixed mass. Impulse = area under F–t = Δp. Zero external impulse conserves total momentum.\n- Action and reaction act on different bodies. At equilibrium, resolve forces so ΣFₓ = ΣFᵧ = 0.\n- On a fixed incline with only gravity and contact forces, N = mg cosθ and gravity pulls mg sinθ down the slope.\n- Static friction adjusts up to μₛN. During sliding, fₖ ≈ μₖN. Rolling resistance is usually much smaller.\n### Turns\n- Inward net force = mv²/r. Level road without skidding, vₘₐₓ = √(μₛrg). Frictionless bank, tanθ = v²/(rg).\n### Common mistake\nCentripetal force is the inward resultant. Adding another force labelled mv²/r double-counts it.\n### Worked example\nA 5 kg box on a level floor has μₛ = 0.4, g = 10 m/s². Maximum friction is 20 N. A 12 N horizontal push gives **12 N friction and zero acceleration**.",
    "check": [
      "An upward-moving lift slows at 2 m/s². Find the scale reading for 50 kg if g = 10 m/s².",
      "Acceleration is down. N = m(g − 2) = **400 N**."
    ]
  },
  {
    "id": "phy05",
    "s": "Physics",
    "t": "5. Work, Energy & Power",
    "b": "Force aur displacement ka angle dekho. Speed chahiye aur time missing hai toh work–energy useful hai.\n### Work & energy\n- W = Fs cosθ for constant force. For changing force, use signed area under Fₓ versus x. Net work = ΔK, K = ½mv².\n- P = F⃗·v⃗. Conservative force Fₓ = −dU/dx. With only conservative forces, K + U stays constant.\n- Near Earth ΔU = mgΔh. Ideal spring U = ½kx². Work by non-conservative forces = Δ(K + U).\n- **Vertical circle** A mass on a light string just completes a frictionless loop if v at top ≥ √(gr), so v at bottom ≥ √(5gr).\n### Collisions\n- With negligible external impulse, conserve momentum independently along x and y. Elastic collisions conserve total kinetic energy too.\n- If bodies stick, v = (m₁u₁ + m₂u₂)/(m₁ + m₂) in 1D.\n### Common mistake\nA spring force grows from zero. Stretching slowly from natural length needs ½kx² of work, not kx².\n### Worked example\nA 2 kg mass at 6 m/s sticks to a stationary 1 kg mass. v = 12/3 = 4 m/s. K falls from 36 J to 24 J. **12 J** becomes other forms of energy.",
    "check": [
      "A 200 N/m spring stores 1 J. What is the compression?",
      "x = √(2U/k) = √(2/200) m = **10 cm**."
    ]
  },
  {
    "id": "phy06",
    "s": "Physics",
    "t": "6. System of Particles & Rotational Motion",
    "b": "Axis pehle mark karo. Same body ka moment of inertia axis badalne par badal jaata hai.\n### Centre of mass & rotation\n- xcm = Σmᵢxᵢ/Σmᵢ. M a⃗cm = ΣF⃗external. Equilibrium needs both ΣF⃗ = 0 and Στ⃗ = 0.\n- Torque magnitude = rF sinθ. About a fixed axis, τ = Iα for constant I, L along the axis = Iω, Krot = ½Iω².\n- Zero external torque conserves angular momentum. For constant α, ω = ω₀ + αt and Δθ = ω₀t + ½αt².\n### Moment of inertia\n- I = Σmr² = Mk², k is radius of gyration. Parallel axes, I = Icm + Md². For a plane lamina in the xy-plane, Iz = Iₓ + Iᵧ through one point.\n- Central axis perpendicular to the plane, ring MR² and disc ½MR². About a diameter, solid sphere ⅖MR² and thin spherical shell ⅔MR².\n- Uniform rod, perpendicular axis through centre ML²/12, through end ML²/3. Pure rolling gives vcm = ωR.\n### Common mistake\nIn a moment balance, use perpendicular distances from the pivot to the lines of action.\n### Worked example\n**Metre scale** Pivot at the scale’s centre of mass. A 60 g mass hangs 20 cm left of the pivot and balances m hanging 30 cm to its right. m = 60 × 20/30 = **40 g**.",
    "check": [
      "A spinning skater halves I without external torque. What happens to ω and K?",
      "ω doubles. Since K = L²/(2I), **K also doubles**. The skater supplies the extra energy."
    ]
  },
  {
    "id": "phy07",
    "s": "Physics",
    "t": "7. Gravitation",
    "b": "Altitude h diya hai toh centre se distance r = R + h lo. Surface se distance aur orbital radius alag hain.\n### Gravity\n- F = GMm/r², field magnitude g = GM/r². With zero at infinity, V = −GM/r and U = mV outside a spherical mass.\n- g at altitude h = g₀[R/(R+h)]² ≈ g₀(1 − 2h/R) for h ≪ R. At depth d in a uniform sphere, g = g₀(1 − d/R).\n- **Kepler** Elliptic orbit, central body at a focus. Equal areas in equal times. T² ∝ a³ for the same central mass, a = semi-major axis.\n### Circular satellite\n- v = √(GM/r), T = 2π√(r³/GM). K = GMm/(2r), U = −2K and total E = −K.\n- Escape speed = √(2GM/r) without drag or rotation. It is √2 times the local circular speed.\n### Common mistake\nWeightlessness in orbit means free fall together. The gravitational field is still present.\n### Worked example\nAt h = 2R, r = 3R. The gravitational acceleration becomes **g₀/9**.",
    "check": [
      "A circular orbit radius becomes 4 times as large. How do speed and period change?",
      "v ∝ 1/√r and T ∝ √(r³). **Speed halves and period becomes 8 times**."
    ]
  },
  {
    "id": "phy08",
    "s": "Physics",
    "t": "8. Mechanical Properties of Solids",
    "b": "Stress mein force ko area se divide karo. Strain mein change ko original dimension se divide karo.\n### Elasticity\n- Tensile stress = F/A in Pa. Longitudinal strain = ΔL/L, dimensionless. Hooke’s law holds in the linear region.\n- Young’s modulus Y = FL/(AΔL). Wire stiffness k = YA/L. For a round wire A = πd²/4.\n- Bulk modulus B = −Δp/(ΔV/V). Compressibility = 1/B. Shear modulus = shear stress / shear strain.\n- Poisson ratio = −lateral strain / longitudinal strain. Elastic energy per volume in linear loading = ½ × stress × strain.\n### Graph & practical\n- Initial stress–strain slope gives Y. The area up to an elastic strain gives energy stored per unit volume.\n- For a wire, plot extension versus load force. Slope = L/(AY). Diameter error counts twice in area.\n### Common mistake\nHigh Y means less strain at the same stress. It does not by itself tell you the breaking stress.\n### Worked example\nA 2 m wire has A = 1 mm² and Y = 2 × 10¹¹ Pa. At 100 N, ΔL = 200/(2 × 10⁵) m = **1 mm**.",
    "check": [
      "At fixed material and load, double both length and diameter. What happens to extension?",
      "ΔL ∝ L/d². The factor is 2/4, so extension **halves**."
    ]
  },
  {
    "id": "phy09",
    "s": "Physics",
    "t": "9. Mechanical Properties of Fluids",
    "b": "Fluid at rest mein depth dekho. Flow mein area, speed aur height ka relation check karo.\n### Pressure & flow\n- Gauge pressure = ρgh. Pascal’s law gives F₁/A₁ = F₂/A₂ in an ideal hydraulic lift. Buoyant force = weight of displaced fluid.\n- Steady incompressible flow, Av = constant. Along a streamline with negligible viscosity, p + ½ρv² + ρgh = constant.\n- Reynolds number = ρvd/η. Larger values favour turbulence. At a given critical value, critical speed ∝ η/(ρd).\n### Viscosity & surface tension\n- For slow flow around a small sphere, Stokes drag = 6πηrv. At terminal speed, weight = buoyancy + drag, so vₜ = 2r²(ρₛ − ρ)g/(9η) for a sinking sphere.\n- Surface tension S in N/m equals energy per unit added surface area. Excess pressure = 2S/r for one interface and 4S/r for a soap bubble.\n- Capillary rise h = 2S cosθ/(ρgr). Contact angle is measured through liquid. Detergent lowers water’s surface tension.\n### Common mistake\nIn a horizontal narrowing pipe, speed rises and static pressure falls for ideal flow. Check height before comparing pressures.\n### Worked example\nA soap bubble has r = 2 mm and S = 0.030 N/m. Δp = 4 × 0.030/0.002 = **60 Pa**.",
    "check": [
      "In a viscosity experiment, a sphere of twice the radius falls through the same liquid. Terminal speed ratio?",
      "For the same sphere material and Stokes regime, vₜ ∝ r², so the ratio is **4:1**. Measure the travel time only after the speed stabilises."
    ]
  },
  {
    "id": "phy10",
    "s": "Physics",
    "t": "10. Thermal Properties of Matter",
    "b": "Temperature badle toh mcΔT. Phase badle toh mL. Dono ho rahe hain toh stages alag likho.\n### Expansion & calorimetry\n- ΔL = αLΔT. For an isotropic solid and small expansion, area coefficient ≈ 2α and volume coefficient ≈ 3α. A hole expands with the plate.\n- Heat capacity C = mc. During phase change at fixed pressure, Q = mL while temperature stays fixed for a pure substance in equilibrium.\n- **Mixtures** In an insulated setup, heat lost = heat gained. Include the calorimeter’s heat capacity and any phase change.\n### Heat transfer\n- Steady conduction through a slab, heat per second = kAΔT/L. Thermal resistance = L/(kA). Convection involves bulk fluid motion.\n- Net radiation to large surroundings = εσA(T⁴ − T₀⁴). Use kelvin. Wien’s law gives λₘₐₓ T ≈ 2.90 × 10⁻³ m K.\n### Common mistake\nWater has maximum density near 4 °C. Warming it from 0 to 4 °C reduces its volume.\n### Worked example\nMix 100 g water at 80 °C with 300 g at 20 °C, ignoring losses and vessel. T = (100 × 80 + 300 × 20)/400 = **35 °C**.",
    "check": [
      "A black body doubles its absolute temperature. How do emitted power per area and peak wavelength change?",
      "Emission ∝ T⁴, so **16 times the power per area**. Peak wavelength halves."
    ]
  },
  {
    "id": "phy11",
    "s": "Physics",
    "t": "11. Thermodynamics",
    "b": "Yahan W gas ke dwara kiya gaya work hai. Expansion mein positive aur compression mein negative.\n### Heat, work & internal energy\n- **Zeroth law** If A and B separately reach thermal equilibrium with C, they are in thermal equilibrium with each other.\n- **First law** Q = ΔU + W. Heat entering the gas is positive. For a fixed amount of ideal gas, internal energy depends only on T.\n- On a quasi-static P–V graph, work = signed area under the path. A clockwise cycle gives positive net work. For any complete cycle ΔU = 0.\n### Four paths for an ideal gas\n- Isochoric → W = 0. Isobaric → W = PΔV.\n- Isothermal → ΔU = 0. For a reversible path, W = nRT ln(V₂/V₁).\n- Adiabatic → Q = 0. If reversible with constant γ, P × V^γ is constant. Its curve is steeper than an isotherm at the same point.\n- **Second law** A cyclic engine cannot turn all heat from one reservoir into work. Reversible limit η = 1 − Tc/Th for two reservoirs in kelvin.\n### Common mistake\nAdiabatic means no heat exchange. Temperature can still change because of work.\n### Worked example\nA gas absorbs 500 J and expands at 10⁵ Pa by 2 L. W = 10⁵ × 0.002 = 200 J, so **ΔU = +300 J**.",
    "check": [
      "A gas is compressed adiabatically and 80 J of work is done on it. Find ΔU.",
      "Q = 0 and W by gas = −80 J. **ΔU = +80 J**."
    ]
  },
  {
    "id": "phy12",
    "s": "Physics",
    "t": "12. Kinetic Theory",
    "b": "Same temperature par molecules ki average translational kinetic energy same hoti hai. Lighter gas ki speed zyada hoti hai.\n### From molecules to pressure\n- Ideal gas molecules move randomly. Their volume and intermolecular forces are neglected between elastic collisions.\n- PV = nRT = NkBT. N = nNₐ, Nₐ ≈ 6.022 × 10²³ mol⁻¹. R = NₐkB ≈ 8.314 J mol⁻¹ K⁻¹.\n- P = ρ(vᵣₘₛ)²/3. vᵣₘₛ = √(3RT/M), where molar mass M is in kg/mol. Mean translational kinetic energy per molecule = 3kBT/2.\n### Energy sharing\n- Each active quadratic degree of freedom contributes kBT/2 per molecule. For f such degrees, U = fnRT/2.\n- Molar Cᵥ = fR/2, Cₚ = Cᵥ + R and γ = (f + 2)/f. Monatomic f = 3, diatomic near room temperature f ≈ 5.\n- Mean free path = 1/(√2 πd²nᵥ) for molecular diameter d and number density nᵥ = N/V.\n### Common mistake\nMean velocity can be zero in a gas at rest while RMS speed is positive.\n### Worked example\nAt the same T, vᵣₘₛ of H₂ divided by that of O₂ = √(32/2) = **4**.",
    "check": [
      "An ideal gas is heated from 27 °C to 927 °C. What happens to RMS speed?",
      "Temperature changes from 300 K to 1200 K approximately. √(1200/300) = **2 times**."
    ]
  },
  {
    "id": "phy13",
    "s": "Physics",
    "t": "13. Oscillations",
    "b": "SHM pehchanne ke liye equilibrium se displacement x lo. Acceleration opposite direction mein aur x ke proportional hona chahiye.\n### Motion & energy\n- a = −ω²x, x = A cos(ωt + φ), ω = 2π/T. Speed = ω√(A² − x²).\n- At the centre, speed = ωA and a = 0. At an extreme, speed = 0 and |a| = ω²A. Centre to extreme takes T/4.\n- Spring force = −kx. Total energy = ½kA², potential = ½kx² and kinetic = ½k(A² − x²).\n### Springs & pendulum\n- Mass on an ideal spring, T = 2π√(m/k). Parallel spring constants add. In series their reciprocals add.\n- Simple pendulum, small angle θ in radians gives aₜ ≈ −gθ = −(g/L)x. Hence T = 2π√(L/g).\n- **Practical** Plot amplitude squared against time. The falling envelope tracks lost energy because E ∝ A² for small oscillations.\n### Common mistake\nThe bob can have centripetal acceleration at the bottom even when its tangential acceleration is zero.\n### Worked example\nA mass of 0.50 kg oscillates on a spring of 200 N/m. ω = √400 = 20 rad/s, so **T = π/10 s**.",
    "check": [
      "At x = A/2 what fraction of total energy is kinetic?",
      "U/E = x²/A² = 1/4. The remaining **3/4 is kinetic**."
    ]
  },
  {
    "id": "phy14",
    "s": "Physics",
    "t": "14. Waves",
    "b": "Wave aage travel karti hai, medium ke particles apni equilibrium position ke aas-paas oscillate karte hain.\n### Travelling waves\n- y = A sin(kx − ωt) moves along +x. Replace minus with plus for −x. k = 2π/λ and v = fλ = ω/k.\n- Transverse displacement is perpendicular to propagation. Longitudinal displacement is parallel. A taut string has speed √(F/μ), μ = mass per length.\n- Superposition adds displacements. Reflection at a fixed end inverts the displacement pulse. A free end does not.\n### Standing waves\n- Adjacent nodes are λ/2 apart. Nearest node and antinode are λ/4 apart.\n- String fixed at both ends or pipe open at both ends, fₙ = nv/(2L). Pipe closed at one end, fₙ = (2n − 1)v/(4L), n = 1, 2, …\n- **Beats** Two close frequencies give |f₁ − f₂| beats per second.\n### Common mistake\nA closed end is a displacement node and a pressure antinode. At an open end the roles reverse.\n### Worked example\n**Resonance tube** Consecutive resonant lengths are 17 cm and 51 cm at 500 Hz. λ = 2 × 0.34 = 0.68 m. Speed = **340 m/s**.",
    "check": [
      "A pipe closed at one end has a 120 Hz fundamental. What is its first overtone?",
      "Even harmonics are absent in the ideal pipe. First overtone = 3 × 120 = **360 Hz**."
    ]
  },
  {
    "id": "phy15",
    "s": "Physics",
    "t": "15. Electric Charges & Fields",
    "b": "Electric field ki direction positive test charge ke force se milti hai. Electron ka force ulta hota hai.\n### Charge, field & dipole\n- Charge is conserved and q = ne, with integer n and e ≈ 1.60 × 10⁻¹⁹ C. In vacuum k = 1/(4πε₀) ≈ 9 × 10⁹ N m²/C².\n- Point charge field magnitude = k|Q|/r². F⃗ = qE⃗. Add fields vectorially, integrating small charge elements for continuous distributions.\n- Dipole moment p = q × separation, directed from − to +. Far away, axial field = 2kp/r³ along p⃗, equatorial field = kp/r³ opposite p⃗.\n- Uniform field gives torque pE sinθ and zero net force on a dipole.\n### Gauss’s law\n- Uniform field through a flat patch gives Φ = EA cosθ, where θ is with the area normal. Net closed flux = Qinside/ε₀.\n- Infinite line, E = |λ|/(2πε₀r). Infinite nonconducting sheet, E = |σ|/(2ε₀).\n- Uniform thin spherical shell, E = 0 inside. Outside use a point charge at its centre.\n### Common mistake\nZero net flux only tells you that enclosed net charge is zero. External charges can still give a local field.\n### Worked example\nA +2 μC point charge is 0.30 m away. E = (9 × 10⁹)(2 × 10⁻⁶)/0.09 = **2 × 10⁵ N/C outward**.",
    "check": [
      "A charge q sits at the centre of a cube. What is the flux through one face?",
      "All six faces are equivalent. Each gets **q/(6ε₀)**. Off-centre, the total stays the same but the shares can change."
    ]
  },
  {
    "id": "phy16",
    "s": "Physics",
    "t": "16. Electrostatic Potential & Capacitance",
    "b": "Potential scalar hai, field vector hai. Capacitor ke question mein pehle dekho battery connected hai ya disconnected.\n### Electric potential\n- For point charges V = kΣ(qᵢ/rᵢ). Along x, Eₓ = −dV/dx. A field points toward lower potential and is normal to equipotentials.\n- Pair energy = kq₁q₂/r. Work by field = q × (initial potential − final potential). Dipole energy = −pE cosθ, lowest when aligned.\n- Far dipole V = kp cosθ/r². A conductor in electrostatic equilibrium has E = 0 inside its material and constant potential.\n### Capacitance\n- C = Q/V. Parallel plates C ≈ Kε₀A/d with gap fully filled by dielectric of relative permittivity K.\n- Parallel capacitors share V and capacitances add. In series with uncharged middle conductors, charge magnitudes match and reciprocals add.\n- Energy = ½CV² = Q²/(2C) = ½QV. Insert dielectric with fixed V → Q and energy multiply by K. At fixed Q → V and energy divide by K.\n### Common mistake\nV = 0 need not mean E = 0. At the midpoint of equal opposite charges, potentials cancel but fields reinforce.\n### Worked example\n3 μF and 6 μF in series across 12 V give C = 2 μF. Q = 24 μC. Voltages are **8 V and 4 V** respectively.",
    "check": [
      "A charged parallel-plate capacitor is isolated, then its plate spacing doubles. What happens to stored energy?",
      "C halves and Q stays fixed. From Q²/(2C), **energy doubles**. Pulling the plates apart requires work."
    ]
  },
  {
    "id": "phy17",
    "s": "Physics",
    "t": "17. Current Electricity",
    "b": "Ek hi unbranched path mein components series mein hain. Same two nodes ke beech lage components parallel mein hain. Diagram ka shape misleading ho sakta hai.\n### Current & resistance\n- I = dQ/dt = neAvd in magnitude, n is carrier number density. Mobility = vd/E. Electron drift opposes conventional current.\n- V = IR for an ohmic conductor at fixed conditions. R = ρL/A, conductivity = 1/ρ. For small temperature changes R ≈ R₀(1 + αΔT).\n- Series resistances add. Parallel conductances 1/R add. Power = VI = I²R = V²/R. Energy = Pt at constant power.\n### Cells & networks\n- Delivering current, terminal voltage V = ℰ − Ir. For n identical cells, series aiding gives nℰ and nr. Parallel gives ℰ and r/n.\n- Kirchhoff junction rule conserves charge. Around a loop signed voltage changes sum to zero.\n- **Balanced bridge** P/Q = R/S. Metre bridge, X left and R right, X/R = ℓ/(100 − ℓ) for ℓ in cm from left. Wire resistivity = XA/L.\n### Common mistake\nOn a V versus I graph slope gives R for an ohmic wire. With I on the vertical axis the slope gives 1/R.\n### Worked example\nA 12 V cell of internal resistance 1 Ω feeds 5 Ω. I = 12/6 = 2 A. Terminal voltage = **10 V** and load power = **20 W**.",
    "check": [
      "A uniform wire stretches to twice its length at constant volume and resistivity. New resistance?",
      "Area halves. R ∝ L/A, so **R becomes 4R₀**."
    ]
  },
  {
    "id": "phy18",
    "s": "Physics",
    "t": "18. Moving Charges & Magnetism",
    "b": "Right-hand rule positive charge ke liye lagao. Negative charge ho toh force reverse karo.\n### Force & motion\n- F⃗ = q(E⃗ + v⃗ × B⃗). Magnetic force magnitude = |q|vB sinθ. A uniform B alone changes direction without changing speed.\n- Circular radius r = mv⊥/(|q|B), period T = 2πm/(|q|B) at nonrelativistic speed. Parallel velocity adds pitch v∥T to a helix.\n- For perpendicular crossed fields with opposing forces, undeflected speed v = E/B. Straight wire force = BIL sinθ.\n### Sources & instruments\n- Long straight wire B = μ₀I/(2πr). N-turn loop centre B = μ₀NI/(2R). Long air-core solenoid B ≈ μ₀nI with n turns per metre.\n- Parallel currents in the same direction attract. Force per length = μ₀I₁I₂/(2πd).\n- Loop moment = NIA and torque = NIAB sinθ. In a radial field, galvanometer deflection per ampere = NBA/κ for torsion constant κ.\n- For coil resistance G and full-scale current Ig, ammeter shunt S = IgG/(I − Ig). Voltmeter series resistor = V/Ig − G.\n### Common mistake\nAmmeter goes in series. Voltmeter goes in parallel. Meter connection and internal conversion are opposite choices.\n### Worked example\nA 100 Ω coil reaches full scale at 1 mA. For a 10 V voltmeter add 10/0.001 − 100 = **9.9 kΩ in series**.",
    "check": [
      "Same speed, same transverse B. A proton and an alpha particle enter. Which orbit is larger?",
      "r ∝ m/|q|. The alpha particle has nearly 4 times the mass and twice the charge. Its radius is **about twice** the proton’s."
    ]
  },
  {
    "id": "phy19",
    "s": "Physics",
    "t": "19. Magnetism & Matter",
    "b": "Bar magnet ko current loop jaisa dipole samjho. Field lines bahar N se S aur andar S se N jaati hain.\n### Magnetic dipole\n- Magnetic moment m = NIA for a flat N-turn coil of area A and current I, in A m². Curl right fingers with current. The thumb gives the area normal.\n- In uniform B, net force is zero, torque magnitude mB sinθ and potential energy U = −mB cosθ. Parallel is stable, antiparallel unstable.\n- Far from a short magnet, axial B = (μ₀/4π)2m/r³ and equatorial B = (μ₀/4π)m/r³. Directions are along and opposite the moment respectively.\n### Magnetic response\n- In a linear medium M = χH, B = μ₀(H + M) and μᵣ = 1 + χ.\n- **Diamagnetic** χ is small and negative. Examples include bismuth and copper. **Paramagnetic** χ is small and positive, as in aluminium and oxygen.\n- **Ferromagnetic** Domains align strongly in iron, cobalt and nickel. Above the Curie temperature ferromagnetic order is lost.\n- **Practical** Galvanometer figure of merit = I/deflection. For half deflection with total external series resistance R and shunt S, G = RS/(R − S).\n### Common mistake\nTorque vanishes at both 0° and 180°. Only the parallel orientation has minimum potential energy.\n### Worked example\nA dipole of moment 0.40 A m² is at 30° to 0.50 T. τ = 0.40 × 0.50 × ½ = **0.10 N m**.",
    "check": [
      "A short magnet’s axial field is B at a distant point. What is its equatorial field magnitude at twice that distance?",
      "Equatorial factor ½ and distance factor 1/8 give **B/16**."
    ]
  },
  {
    "id": "phy20",
    "s": "Physics",
    "t": "20. Electromagnetic Induction",
    "b": "Magnetic flux badalne par emf milti hai. Pehle area ka normal mark karo, phir field, area aur angle mein change check karo.\n### Flux & Lenz’s law\n- Uniform field, flux per turn Φ = BA cosθ. Faraday’s law ℰ = −N dΦ/dt. The induced current opposes the change in flux.\n- A loop entering a region of increasing field into the page develops an outward field, so the induced current is anticlockwise as seen by you.\n- Rod moving perpendicular to both its length and B, with rod perpendicular to B, gives |ℰ| = Bℓv. Positive charge is pushed along v⃗ × B⃗.\n- At constant resistance R with negligible self-induction, magnitude of net charge passed = N|ΔΦ|/R.\n### Inductors\n- Self-induced emf = −L dI/dt. Magnetic energy = ½LI². Mutual induction gives |ℰ₂| = M|dI₁/dt| for fixed coils.\n- Eddy currents oppose relative motion in magnetic brakes. Laminating a transformer core restricts their paths.\n### Common mistake\nA large steady flux through a stationary loop can give zero emf. An open coil can have emf with no sustained current.\n### Worked example\n100 turns, area 0.02 m², normal field falls from 0.5 T to 0 in 0.1 s. Average |ℰ| = 100 × 0.02 × 0.5/0.1 = **10 V**.",
    "check": [
      "A 2 H inductor carries 3 A. How much energy is stored?",
      "½LI² = ½ × 2 × 9 = **9 J**. Doubling current would quadruple the energy."
    ]
  },
  {
    "id": "phy21",
    "s": "Physics",
    "t": "21. Alternating Current",
    "b": "Series AC circuit mein voltages ko phase ke saath add karo. Resistor, inductor aur capacitor ka voltage ek saath peak par nahi hota.\n### Sinusoidal AC\n- For i = I₀ sinωt, Iᵣₘₛ = I₀/√2 and full-cycle mean current is zero. Similarly Vᵣₘₛ = V₀/√2. Angular frequency ω = 2πf.\n- Inductive reactance XL = ωL. Current lags voltage by 90° in a pure inductor. Capacitive reactance XC = 1/(ωC). Current leads by 90° in a pure capacitor.\n- Series LCR impedance Z = √[R² + (XL − XC)²]. Iᵣₘₛ = Vᵣₘₛ/Z and power factor cosφ = R/Z.\n### Power & resonance\n- Average P = Vᵣₘₛ Iᵣₘₛ cosφ. Pure L or C has zero average power. At series resonance f₀ = 1/(2π√(LC)), Z = R and current peaks.\n- Rotating coil generator, peak emf = NBAω. Ideal transformer, Vₛ/Vₚ = Nₛ/Nₚ = Iₚ/Iₛ in magnitude.\n### Common mistake\nAt resonance the inductor and capacitor voltages cancel as phasors. Each voltage can still be large.\n### Worked example\nR = 30 Ω, XL = 50 Ω, XC = 10 Ω and supply = 100 V RMS. Z = 50 Ω, I = 2 A. P = I²R = **120 W**.",
    "check": [
      "At fixed L, how does doubling C affect the resonant frequency?",
      "f₀ ∝ 1/√C. The new frequency is **f₀/√2**."
    ]
  },
  {
    "id": "phy22",
    "s": "Physics",
    "t": "22. Electromagnetic Waves",
    "b": "Electromagnetic wave mein E aur B dono propagation ke perpendicular hote hain. Travel direction E⃗ × B⃗ se milti hai.\n### Fields & energy\n- Changing electric flux contributes displacement current Id = ε₀ dΦE/dt in vacuum. In a charging ideal parallel-plate capacitor it matches the wire current.\n- In vacuum c = 1/√(μ₀ε₀) ≈ 3 × 10⁸ m/s. For a plane wave E₀/B₀ = c. The electric and magnetic fields oscillate in phase.\n- Intensity is proportional to E₀². At a stationary boundary frequency remains fixed while wave speed and wavelength may change.\n### Spectrum in increasing frequency\n- Radio → microwaves → infrared → visible → ultraviolet → X-rays → gamma rays. Wavelength decreases and photon energy hf increases along this order.\n- Radio broadcasts, microwave radar, infrared thermal imaging, visible photography, UV fluorescence, X-ray imaging and gamma-ray astronomy are common examples.\n### Common mistake\nIn vacuum, high frequency means shorter wavelength and higher photon energy. All bands travel at c.\n### Worked example\nA 100 MHz radio wave has λ = c/f = (3 × 10⁸)/(10⁸) = **3 m**.",
    "check": [
      "In vacuum E₀ = 300 V/m. What is B₀?",
      "B₀ = E₀/c = 10⁻⁶ T = **1 μT**."
    ]
  },
  {
    "id": "phy23",
    "s": "Physics",
    "t": "23. Ray Optics",
    "b": "Pehle principal axis aur light ki direction draw karo. Cartesian convention mein incident light ki direction positive hoti hai.\n### Reflection & refraction\n- Measure from mirror pole or lens centre. For a real object on the left with light moving right, u < 0.\n- **Mirror** 1/f = 1/v + 1/u, m = −v/u, f = R/2. **Thin lens** 1/f = 1/v − 1/u, m = v/u.\n- Snell’s law n₁ sin i = n₂ sin r. Total internal reflection requires n₁ > n₂ and i > C, where sin C = n₂/n₁.\n- Spherical surface n₂/v − n₁/u = (n₂ − n₁)/R. Thin lens in air, 1/f = (n − 1)(1/R₁ − 1/R₂).\n### Lenses, prism & instruments\n- Power in dioptres = 1/f in metres. Powers add for thin lenses in contact.\n- At minimum prism deviation i = e and r₁ = r₂ = A/2. In air, n = sin[(A + δmin)/2] / sin(A/2).\n- Final image at infinity, magnifying power magnitude for a simple microscope D/f, compound microscope ≈ (L/fₒ)(D/fₑ), astronomical telescope fₒ/fₑ. D = 25 cm, L is optical tube length. The objective is a lens in a refractor and a concave mirror in a reflector.\n### Practical\n- No relative motion on shifting the eye means no parallax between pin and image. A convex mirror can be tested with an auxiliary convex lens.\n- A prism’s deviation versus incidence graph has a minimum. Near normal viewing, slab index ≈ real thickness / apparent thickness.\n### Common mistake\nA converging lens has positive f, while a concave mirror has negative f for light entering from the left.\n### Worked example\nConvex lens f = +10 cm, u = −15 cm. 1/v = 1/10 − 1/15 = 1/30. **v = +30 cm, m = −2**, a real inverted image.",
    "check": [
      "Two thin lenses of +5 D and −2 D touch. Find their equivalent focal length.",
      "Total power = +3 D. **f = +⅓ m ≈ +33.3 cm**."
    ]
  },
  {
    "id": "phy24",
    "s": "Physics",
    "t": "24. Wave Optics",
    "b": "Interference mein do sources ka phase relation dekho. Diffraction mein ek slit ki width important hai.\n### Wavefronts & interference\n- Huygens’ construction takes the common forward envelope of secondary wavelets. Rays are normal to a wavefront in an isotropic medium.\n- Coherent waves have the same frequency and a fixed phase difference. A path difference Δ in one medium adds phase 2πΔ/λ.\n- **YDSE** In-phase slits, d ≪ D. Δ ≈ dy/D. Bright when Δ = nλ and dark when Δ = (n + ½)λ. Fringe width β = λD/d.\n- I = I₁ + I₂ + 2√(I₁I₂) cosφ. Equal individual intensities I₀ give maximum 4I₀ and minimum zero.\n### Diffraction & polarisation\n- Single slit of width a, minima at a sinθ = mλ for nonzero integers m. Central width ≈ 2Dλ/a at small angles.\n- For unpolarised input, the first ideal polariser transmits half. An analyser at θ transmits I = I(in) cos²θ for plane-polarised light.\n- Brewster’s law tan iB = n₂/n₁. Reflected and refracted rays are then perpendicular. Polaroids can reduce glare.\n### Common mistake\nWider slit narrows the diffraction pattern. Wider slit separation narrows the interference fringes.\n### Worked example\nλ = 600 nm, D = 2 m, d = 0.5 mm. β = (600 × 10⁻⁹ × 2)/(5 × 10⁻⁴) = **2.4 mm**.",
    "check": [
      "Unpolarised light of intensity I₀ crosses two ideal polarisers at 60°. Final intensity?",
      "After the first it is I₀/2. Multiply by cos²60° = 1/4 to get **I₀/8**."
    ]
  },
  {
    "id": "phy25",
    "s": "Physics",
    "t": "25. Dual Nature of Radiation & Matter",
    "b": "Photoelectric effect mein frequency ek photon ki energy decide karti hai. Fixed frequency par intensity badhane se photon count badhta hai.\n### Photon & photoelectric effect\n- Photon E = hf = hc/λ, p = h/λ. Useful conversion hc ≈ 1240 eV nm. 1 eV ≈ 1.60 × 10⁻¹⁹ J.\n- Work function φ = hf₀ = hc/λ₀. Ordinary single-photon emission requires f ≥ f₀, equivalently λ ≤ λ₀.\n- Einstein equation Kₘₐₓ = hf − φ = eVstop. Plotting Kₘₐₓ in joules against f gives slope h. Stopping potential versus f has slope h/e.\n- Above threshold, higher intensity at fixed frequency increases saturation current. The maximum kinetic energy stays the same.\n### Matter waves\n- De Broglie wavelength λ = h/p. Nonrelativistic particle accelerated from rest through V, λ = h/√(2m|q|V).\n- For an electron at low voltage, λ ≈ 1.227/√V nm with V in volts.\n### Common mistake\nBelow threshold, even strong light cannot release electrons in the single-photon model.\n### Worked example\nA 400 nm photon hits a metal with φ = 2.0 eV. E = 1240/400 = 3.1 eV. **Kₘₐₓ = 1.1 eV and stopping potential = 1.1 V**.",
    "check": [
      "An electron’s accelerating voltage rises from 100 V to 400 V. Wavelength ratio?",
      "λ ∝ 1/√V, so λnew/λold = √(100/400) = **1/2**."
    ]
  },
  {
    "id": "phy26",
    "s": "Physics",
    "t": "26. Atoms",
    "b": "Hydrogen-like ion mein sirf ek electron hota hai. H, He⁺ aur Li²⁺ par same Bohr relations lagte hain.\n### Rutherford to Bohr\n- Most alpha particles pass through the foil nearly straight. Rare large deflections reveal a tiny, massive, positively charged nucleus.\n- Classical orbits could not explain stable discrete spectra. Bohr imposed mvr = nℏ, with ℏ = h/(2π).\n- For nuclear charge Ze, rₙ = 0.0529 n²/Z nm. Orbital speed ∝ Z/n. Energy Eₙ = −13.6 Z²/n² eV.\n- In a bound Coulomb orbit U = −2K and E = −K. Zero energy corresponds to an electron at rest at infinity.\n### Spectrum\n- Emission is a downward transition. hf = Eupper − Elower. Absorption needs the matching positive energy difference.\n- For emission from n₂ to n₁, 1/λ = RZ²(1/n₁² − 1/n₂²), R ≈ 1.097 × 10⁷ m⁻¹. Hydrogen series ending at 1, 2, 3 are Lyman, Balmer, Paschen.\n- For an ensemble with all lower transitions possible from level n, maximum distinct pairs = n(n − 1)/2.\n### Common mistake\nIonisation from level n needs |Eₙ|. Excitation to the next level costs only the difference.\n### Worked example\nHydrogen n = 3 → 2 emits 13.6(1/4 − 1/9) = 1.89 eV. Wavelength ≈ 1240/1.89 = **656 nm**.",
    "check": [
      "How much energy ionises He⁺ from n = 2?",
      "Z = 2. Required energy = 13.6 × 2²/2² = **13.6 eV**."
    ]
  },
  {
    "id": "phy27",
    "s": "Physics",
    "t": "27. Nuclei",
    "b": "Mass defect nikalne se pehle dekho given mass atom ka hai ya bare nucleus ka. Electron counting consistent rakho.\n### Size & composition\n- Atomic number Z = proton count. Mass number A = protons + neutrons. Neutrons N = A − Z.\n- Isotopes share Z, isobars share A and isotones share N. Nuclear radius R ≈ 1.2 ∛A fm. Nuclear density is roughly independent of A.\n- With **nuclear masses**, Δm = Zmₚ + Nmₙ − Mnucleus. With **atomic masses**, use Δm ≈ ZmH + Nmₙ − Matom, with mH the hydrogen atom mass.\n### Binding energy\n- Binding energy B = Δmc². Use 1 u × c² ≈ 931.5 MeV. Divide by A to compare binding per nucleon.\n- Binding per nucleon peaks near iron and nickel. Very light nuclei can release energy by fusion, and very heavy ones by fission.\n- Reaction Q = (total initial mass − total final mass)c². Positive Q means energy is released.\n### Common mistake\nA larger total binding energy does not automatically mean a larger binding energy per nucleon.\n### Worked example\nA nucleus with A = 4 has mass defect 0.030 u. B ≈ 0.030 × 931.5 = 27.945 MeV. **B/A ≈ 7.0 MeV per nucleon**.",
    "check": [
      "If A increases from 27 to 216, how does nuclear radius change?",
      "R₂/R₁ = ∛(216/27) = **2**. Volume becomes eight times as large."
    ]
  },
  {
    "id": "phy28",
    "s": "Physics",
    "t": "28. Semiconductor Electronics",
    "b": "Doping se majority carrier change hota hai. P-type aur n-type semiconductor dono overall electrically neutral hote hain.\n### Junction & devices\n- Intrinsic material has equal electron and hole densities. Pentavalent donors give n-type, trivalent acceptors give p-type in silicon.\n- Forward bias connects p to positive and narrows the depletion region. Reverse bias widens it. Current is small before breakdown.\n- A diode rectifies AC. Half-wave ripple frequency = f, full-wave = 2f. An LED emits under forward bias. A photodiode usually detects light under reverse bias.\n- A solar cell supplies power in photovoltaic mode. A reverse-biased Zener in breakdown stabilises voltage with a current-limiting series resistor.\n### Logic gates\n- AND needs both 1. OR needs at least one 1. NOT flips the input. NAND and NOR invert AND and OR respectively.\n- Input order 00, 01, 10, 11 gives AND **0001**, OR **0111**, NAND **1110**, NOR **1000**.\n### Practical\n- On the diode I–V plot, look for the forward knee. On the Zener reverse curve, read the voltage magnitude where current rises sharply.\n- The stripe on a typical axial diode marks its cathode. A typical uncut LED has a longer anode lead. Resistors often show colour bands, capacitors carry a capacitance code or value.\n### Common mistake\nA logic 0 at either AND input forces its output to 0. For the same inputs NAND must give 1.\n### Worked example\nIn an ideal regulator, a 12 V supply feeds a 6 V Zener through 300 Ω. Total resistor current = (12 − 6)/300 = 20 mA. With a 5 mA load, **Zener current = 15 mA**.",
    "check": [
      "Both inputs of a NAND gate are tied to A. Which gate does it act like?",
      "Output = NOT(A AND A) = **NOT A**. It acts as an inverter."
    ]
  },
  {
    "id": "che01",
    "s": "Chemistry",
    "t": "1. Physical: Some Basic Concepts (Mole Concept)",
    "b": "Mass se particles tak pehle moles nikalo.\n### Core concepts\n- n = m/M = N/Nₐ. Nₐ ≈ 6.022 × 10²³ mol⁻¹. Balanced equation ke coefficients mole ratios dete hain.\n### Revision tip\n- Limiting reagent ke liye har reactant ke moles ko uske coefficient se divide karo. Sabse chhota ratio reaction ki limit hai.\n### Common mistake\nSmallest mass zaroori nahi limiting ho.",
    "check": [
      "2H₂ + O₂ → 2H₂O. 3 mol H₂ aur 2 mol O₂ se kitna water?",
      "3 mol. H₂ ka ratio 3/2 hai aur O₂ ka 2, so H₂ limits."
    ]
  },
  {
    "id": "che02",
    "s": "Chemistry",
    "t": "2. Physical: Atomic Structure",
    "b": "Quantum numbers electron ka address batate hain.\n### Core concepts\n- n = shell, ℓ = 0 to n−1, mℓ = −ℓ to +ℓ. Spin projection ±½. A subshell has 2ℓ+1 orbitals.\n### Revision tip\n- Hydrogen-like ion ke liye Eₙ = −13.6 Z²/n² eV. Emission mein electron lower level par aata hai.\n### Common mistake\nEk orbital mein maximum 2 opposite-spin electrons hote hain.",
    "check": [
      "3d subshell mein maximum electrons?",
      "ℓ = 2 gives five orbitals, so 10 electrons."
    ]
  },
  {
    "id": "che03",
    "s": "Chemistry",
    "t": "3. Physical: States of Matter (Gaseous State)",
    "b": "Gas law mein absolute temperature use karo.\n### Core concepts\n- PV = nRT. At fixed T and n, PV constant. At fixed P and n, V/T constant.\n### Revision tip\n- Dalton law gives total pressure as sum of partial pressures. For an ideal mixture pᵢ = xᵢP.\n### Common mistake\nR ki units pressure aur volume se match karo.",
    "check": [
      "Fixed volume par gas 300 K se 450 K ho toh pressure?",
      "P₂/P₁ = 450/300 = 1.5 for fixed amount of ideal gas."
    ]
  },
  {
    "id": "che04",
    "s": "Chemistry",
    "t": "4. Physical: Thermodynamics",
    "b": "Chemistry mein work done on system positive hota hai.\n### Core concepts\n- ΔU = q + w. Constant external pressure par w = −Pext ΔV. Only PV work ho toh constant pressure par q = ΔH.\n### Revision tip\n- ΔG = ΔH − TΔS at fixed T. Constant T and P par spontaneous forward change ke liye ΔG < 0.\n### Common mistake\nNegative ΔG se reaction ki speed pata nahi chalti.",
    "check": [
      "System 100 J absorb kare aur 30 J work kare. ΔU?",
      "100 − 30 = +70 J."
    ]
  },
  {
    "id": "che05",
    "s": "Chemistry",
    "t": "5. Physical: Chemical Equilibrium",
    "b": "Equilibrium dynamic hai. Dono directions mein reaction chalti rehti hai.\n### Core concepts\n- Kc uses product concentrations divided by reactant concentrations raised to stoichiometric powers. Pure solids and liquids omit karo.\n### Revision tip\n- Q < K means forward shift. Ideal gases ke liye Kp = Kc(RT)^Δn, counting gaseous coefficients only.\n### Common mistake\nCatalyst equilibrium jaldi laata hai. K sirf temperature se badalta hai for a fixed reaction.",
    "check": [
      "N₂ + 3H₂ ⇌ 2NH₃ mein compression ka effect?",
      "Higher pressure by compression favours NH₃ because gas moles fall from four to two."
    ]
  },
  {
    "id": "che06",
    "s": "Chemistry",
    "t": "6. Physical: Ionic Equilibrium",
    "b": "Acid strength aur concentration alag concepts hain.\n### Core concepts\n- Dilute solution mein pH ≈ −log[H⁺]. At 25 °C, pH + pOH = 14. Conjugate pair ke liye KaKb = Kw.\n### Revision tip\n- Acid buffer mein pH ≈ pKa + log([A⁻]/[HA]). Precipitation starts when ionic product exceeds Ksp.\n### Common mistake\nNeutral pH temperature ke saath change ho sakta hai.",
    "check": [
      "AgCl ki pure water mein solubility s ho toh Ksp?",
      "AgCl gives equal Ag⁺ and Cl⁻, so Ksp ≈ s²."
    ]
  },
  {
    "id": "che07",
    "s": "Chemistry",
    "t": "7. Physical: Redox Reactions",
    "b": "Oxidation number badhe toh oxidation.\n### Core concepts\n- Oxidation is electron loss, reduction is gain. Oxidising agent accepts electrons and gets reduced.\n### Revision tip\n- Half reactions mein atoms aur charge balance karo. Acidic medium mein H₂O and H⁺ use karo. Basic medium mein OH⁻ se H⁺ neutralise karo.\n### Common mistake\nPeroxide mein oxygen −1 hota hai.",
    "check": [
      "MnO₄⁻ se Mn²⁺ banne par kitne electrons gain hote hain?",
      "Mn falls from +7 to +2, so 5 electrons."
    ]
  },
  {
    "id": "che08",
    "s": "Chemistry",
    "t": "8. Physical: Solid State",
    "b": "Unit cell mein shared atoms ka fraction count karo.\n### Core concepts\n- Corner 1/8, edge 1/4, face 1/2, body centre 1. Simple cubic, BCC, FCC have Z = 1, 2, 4 and coordination numbers 6, 8, 12.\n### Revision tip\n- Cubic density = ZM/(Nₐa³). BCC touches along body diagonal and FCC along face diagonal.\n### Common mistake\nSchottky vacancies reduce density. Frenkel displacement preserves mass.",
    "check": [
      "FCC mein a aur r ka relation?",
      "√2 a = 4r, hence a = 2√2 r."
    ]
  },
  {
    "id": "che09",
    "s": "Chemistry",
    "t": "9. Physical: Solutions",
    "b": "Colligative properties dissolved particles ki sankhya par depend karti hain.\n### Core concepts\n- Molarity = mol/L solution. Molality = mol/kg solvent. Ideal volatile component follows pᵢ = xᵢpᵢ°.\n### Revision tip\n- Dilute solutions mein ΔTb = iKb m, ΔTf = iKf m and osmotic pressure π = iCRT.\n### Common mistake\nTemperature change se molarity badal sakti hai. Molality fixed composition par same rahegi.",
    "check": [
      "Ideal complete dissociation of CaCl₂ gives i?",
      "One Ca²⁺ and two Cl⁻ give i = 3."
    ]
  },
  {
    "id": "che10",
    "s": "Chemistry",
    "t": "10. Physical: Electrochemistry",
    "b": "Anode par oxidation aur cathode par reduction yaad rakho.\n### Core concepts\n- Using reduction potentials E°cell = E°cathode − E°anode. ΔG° = −nFE°cell.\n### Revision tip\n- At 298 K, E = E° − (0.05916/n)log Q in volts. Electrolysis mein charge = It and mass deposited = MIt/(nF).\n### Common mistake\nHalf reaction multiply karne par electrode potential multiply mat karo.",
    "check": [
      "Zn and Cu reduction potentials −0.76 V and +0.34 V. E°cell?",
      "Cu is cathode. 0.34 − (−0.76) = 1.10 V."
    ]
  },
  {
    "id": "che11",
    "s": "Chemistry",
    "t": "11. Physical: Chemical Kinetics",
    "b": "Rate law experiment se nikalta hai.\n### Core concepts\n- Rate = k[A]ᵐ[B]ⁿ, overall order m+n. Zero order gives [A] = [A]₀ − kt.\n### Revision tip\n- First order gives kt = ln([A]₀/[A]) and half-life = 0.693/k. Arrhenius plot ln k vs 1/T has slope −Ea/R.\n### Common mistake\nOverall equation ke coefficients directly reaction order nahi dete.",
    "check": [
      "First order reaction mein 3 half-lives ke baad kitna bacha?",
      "½ × ½ × ½ = 1/8 or 12.5%."
    ]
  },
  {
    "id": "che12",
    "s": "Chemistry",
    "t": "12. Inorganic: Periodic Table",
    "b": "Across a period effective nuclear attraction generally increases.\n### Core concepts\n- Atomic radius generally decreases across and increases down a group. Ionisation enthalpy usually follows the opposite trend.\n### Revision tip\n- Isoelectronic particles mein greater nuclear charge means smaller radius. Filled and half-filled subshells explain Be > B and N > O in first ionisation energy.\n### Common mistake\nChlorine ki electron gain enthalpy fluorine se more negative hai.",
    "check": [
      "O²⁻, F⁻, Na⁺ mein largest?",
      "O²⁻. All have 10 electrons but oxygen has the fewest protons."
    ]
  },
  {
    "id": "che13",
    "s": "Chemistry",
    "t": "13. Inorganic: Chemical Bonding",
    "b": "Shape ke liye central atom ke electron domains count karo.\n### Core concepts\n- Two, three and four domains give linear, trigonal planar and tetrahedral electron arrangements. Multiple bond counts as one domain.\n### Revision tip\n- Lone pair repulsion reduces bond angles. MO bond order = (bonding electrons − antibonding electrons)/2.\n### Common mistake\nElectron geometry aur molecular shape alag ho sakti hain.",
    "check": [
      "NH₃ aur H₂O mein smaller bond angle?",
      "H₂O has two lone pairs, about 104.5° compared with 107° in ammonia."
    ]
  },
  {
    "id": "che14",
    "s": "Chemistry",
    "t": "14. Inorganic: Hydrogen",
    "b": "Hydrogen ki chemistry bonding partner par depend karti hai.\n### Core concepts\n- Protium, deuterium and tritium have 0, 1 and 2 neutrons. Ionic hydrides like NaH contain H⁻.\n### Revision tip\n- H₂O₂ mein oxygen −1 hai, so it can act as oxidant or reductant. Temporary hardness comes from calcium and magnesium bicarbonates.\n### Common mistake\nHeavy water D₂O ko hard water se confuse mat karo.",
    "check": [
      "NaH + H₂O products?",
      "NaOH + H₂. Hydride accepts a proton."
    ]
  },
  {
    "id": "che15",
    "s": "Chemistry",
    "t": "15. Inorganic: s-Block",
    "b": "Group 1 gives M⁺ and Group 2 usually gives M²⁺.\n### Core concepts\n- Atomic size increases down each group. Li resembles Mg and Be resembles Al diagonally.\n### Revision tip\n- Group 2 hydroxide solubility generally increases downwards while sulphate solubility decreases. BeO is amphoteric.\n### Common mistake\nAlkali metals soft hote hain but salts ki solubility har case mein same nahi.",
    "check": [
      "MgSO₄ aur BaSO₄ mein less soluble?",
      "BaSO₄. Hydration becomes less favourable down the group."
    ]
  },
  {
    "id": "che16",
    "s": "Chemistry",
    "t": "16. Inorganic: p-Block (Boron & Carbon Family)",
    "b": "Boron electron-deficient compounds banata hai. Carbon strong catenation dikhata hai.\n### Core concepts\n- BF₃ is trigonal planar and accepts an electron pair. Diborane has two three-centre two-electron bridges.\n### Revision tip\n- Diamond has an sp³ network. Graphite has sp² layers and delocalised electrons. Group 14 mein +2 state becomes more stable downwards.\n### Common mistake\nBoric acid acts as a Lewis acid by accepting OH⁻.",
    "check": [
      "BF₃ + NH₃ adduct mein donor kaun?",
      "NH₃ donates its lone pair to boron."
    ]
  },
  {
    "id": "che17",
    "s": "Chemistry",
    "t": "17. Inorganic: p-Block (N, O, Halogens, Noble Gases)",
    "b": "First member ka small size aur strong multiple bonding exceptions create karte hain.\n### Core concepts\n- NH₃ is pyramidal, H₂O bent, PCl₅ gas trigonal bipyramidal and SF₆ octahedral.\n### Revision tip\n- Hydrogen halide acidity in water increases HF to HI as H–X weakens. F₂ is the strongest oxidising halogen in aqueous solution.\n### Common mistake\nNoble gases bhi compounds bana sakte hain, especially xenon.",
    "check": [
      "XeF₄ ki shape?",
      "Six electron domains with two opposite lone pairs give square planar geometry."
    ]
  },
  {
    "id": "che18",
    "s": "Chemistry",
    "t": "18. Inorganic: d- & f-Block",
    "b": "Transition elements mein d subshell partially filled ho sakti hai.\n### Core concepts\n- Variable oxidation states arise from close ns and (n−1)d energies. Cation formation mein ns electrons pehle remove hote hain.\n### Revision tip\n- Spin-only magnetic moment ≈ √[n(n+2)] BM for n unpaired electrons. Weak 4f shielding causes lanthanoid contraction.\n### Common mistake\nZn²⁺ is d¹⁰ and diamagnetic.",
    "check": [
      "High-spin Fe³⁺ mein unpaired electrons?",
      "3d⁵ gives five unpaired electrons and about 5.92 BM."
    ]
  },
  {
    "id": "che19",
    "s": "Chemistry",
    "t": "19. Inorganic: Metallurgy",
    "b": "Ore se metal tak concentration, conversion, reduction aur refining samjho.\n### Core concepts\n- Froth flotation enriches sulphide ores. Roasting uses excess oxygen. Calcination heats with little or no air.\n### Revision tip\n- Highly reactive metals often need molten salt electrolysis. Copper electrorefining uses an impure anode and pure copper cathode.\n### Common mistake\nFlux reacts with gangue to form slag.",
    "check": [
      "CaCO₃ ko heat karne par kya banta hai?",
      "Calcination gives CaO + CO₂."
    ]
  },
  {
    "id": "che20",
    "s": "Chemistry",
    "t": "20. Inorganic: Coordination Compounds",
    "b": "Ligand charge aur donor atoms separately count karo.\n### Core concepts\n- Coordination number counts donor atoms. NH₃ and H₂O neutral hain, Cl⁻ is −1 and en is neutral bidentate.\n### Revision tip\n- Octahedral splitting gives lower t₂g and higher eᵍ levels. Strong fields favour pairing when splitting exceeds pairing energy.\n### Common mistake\nCounter ions outside brackets coordination number mein count nahi hote.",
    "check": [
      "[Co(en)₂Cl₂]⁺ mein oxidation state and coordination number?",
      "Co is +3. Two en provide four sites and two Cl⁻ give two more, total 6."
    ]
  },
  {
    "id": "che21",
    "s": "Chemistry",
    "t": "21. Organic: GOC",
    "b": "Organic mechanism mein electron-rich site se electron-poor site tak arrow draw karo.\n### Core concepts\n- Inductive effect travels through σ bonds and weakens with distance. Resonance needs overlapping orbitals. Hyperconjugation involves adjacent σ electrons.\n### Revision tip\n- Acidity compare karne ke liye conjugate base stability dekho. Electrophiles accept a pair, nucleophiles donate one.\n### Common mistake\nResonance structures mein atomic positions fixed rehte hain.",
    "check": [
      "Phenol ethanol se more acidic kyun?",
      "Phenoxide disperses negative charge by resonance. Ethoxide lacks this stabilisation."
    ]
  },
  {
    "id": "che22",
    "s": "Chemistry",
    "t": "22. Organic: Hydrocarbons",
    "b": "Saturation identify karke reaction type choose karo.\n### Core concepts\n- Alkanes undergo radical substitution. Alkenes undergo electrophilic addition. Terminal alkynes have an acidic sp C–H bond.\n### Revision tip\n- Propene + HBr normally gives 2-bromopropane. Peroxides favour radical addition giving 1-bromopropane.\n### Common mistake\nPeroxide effect for HX is characteristic of HBr.",
    "check": [
      "Benzene normally addition ki jagah substitution kyun karta hai?",
      "Substitution restores aromaticity after the intermediate forms."
    ]
  },
  {
    "id": "che23",
    "s": "Chemistry",
    "t": "23. Organic: Haloalkanes & Haloarenes",
    "b": "Substrate, nucleophile aur solvent milkar mechanism decide karte hain.\n### Core concepts\n- SN1 rate = k[RX] and a carbocation forms. SN2 rate = k[RX][Nu] and backside attack inverts configuration.\n### Revision tip\n- Primary halides generally favour SN2. Tertiary ones favour SN1 in ionising solvents. Aryl C–X has partial double bond character.\n### Common mistake\nHot alcoholic KOH often favours elimination while aqueous KOH favours substitution.",
    "check": [
      "CH₃Br with OH⁻ follows which substitution pathway?",
      "SN2 because methyl has low steric hindrance and an unstable carbocation."
    ]
  },
  {
    "id": "che24",
    "s": "Chemistry",
    "t": "24. Organic: Alcohols, Phenols & Ethers",
    "b": "Alcohol, phenol aur ether mein oxygen ki position dekho.\n### Core concepts\n- Primary alcohols oxidise to aldehydes then acids. Secondary alcohols give ketones. Phenol gives a white precipitate with bromine water.\n### Revision tip\n- Williamson synthesis uses alkoxide and preferably a primary alkyl halide. Anisole with HI cleaves at methyl carbon.\n### Common mistake\nPhenol reacts with NaOH but usually cannot liberate CO₂ from NaHCO₃.",
    "check": [
      "Phenol plus excess bromine water gives?",
      "2,4,6-Tribromophenol."
    ]
  },
  {
    "id": "che25",
    "s": "Chemistry",
    "t": "25. Organic: Aldehydes, Ketones & Carboxylic Acids",
    "b": "Carbonyl carbon electrophilic hota hai.\n### Core concepts\n- Aldehydes generally undergo nucleophilic addition more readily than ketones. Tollens reagent gives a silver mirror with ordinary aldehydes.\n### Revision tip\n- Aldol requires an α-H on the enolate donor. Aldehydes without α-H can undergo Cannizzaro reaction in concentrated base.\n### Common mistake\nCarboxylic acids release CO₂ with bicarbonate. Ordinary alcohols do not.",
    "check": [
      "Benzaldehyde with concentrated NaOH gives?",
      "Benzyl alcohol and sodium benzoate by disproportionation."
    ]
  },
  {
    "id": "che26",
    "s": "Chemistry",
    "t": "26. Organic: Amines",
    "b": "Basicity ke liye nitrogen lone pair ki availability dekho.\n### Core concepts\n- Aniline is less basic than ammonia because its lone pair delocalises into the ring. Aqueous basicity also depends on solvation.\n### Revision tip\n- Primary aromatic amines give diazonium salts with NaNO₂/HCl at 0–5 °C. These undergo coupling to form azo dyes.\n### Common mistake\nOnly primary amines give the carbylamine test.",
    "check": [
      "Hofmann bromamide reaction of CH₃CONH₂ gives?",
      "CH₃NH₂. The product has one fewer carbon atom."
    ]
  },
  {
    "id": "che27",
    "s": "Chemistry",
    "t": "27. Organic: Biomolecules",
    "b": "Linkage identify karo, phir hydrolysis products predict karo.\n### Core concepts\n- Monosaccharides join by glycosidic bonds. Amino acids form peptide bonds. Nucleotides form phosphodiester bonds.\n### Revision tip\n- Sucrose gives glucose and fructose. Maltose gives two glucose units. Protein denaturation disrupts higher structure, generally sparing peptide bonds.\n### Common mistake\nFructose is a ketose but gives reducing sugar tests in alkaline solution.",
    "check": [
      "Sucrose non-reducing kyun hai?",
      "Both anomeric carbons participate in the glycosidic linkage."
    ]
  },
  {
    "id": "che28",
    "s": "Chemistry",
    "t": "28. Organic: Polymers",
    "b": "Repeating unit se monomer identify karo.\n### Core concepts\n- Ethene forms polyethylene and vinyl chloride forms PVC by addition. Condensation often removes small molecules like water.\n### Revision tip\n- Nylon-6,6 comes from hexamethylenediamine and adipic acid. PET comes from ethylene glycol and terephthalic acid.\n### Common mistake\nThermosets are cross-linked and cannot simply be remoulded on heating.",
    "check": [
      "Natural rubber ka monomer?",
      "Isoprene. Natural rubber is cis-1,4-polyisoprene."
    ]
  },
  {
    "id": "che29",
    "s": "Chemistry",
    "t": "29. Organic: Chemistry in Everyday Life",
    "b": "Everyday compounds ko function se classify karo.\n### Core concepts\n- Antacids neutralise excess acid. Analgesics reduce pain. Antibiotics act against susceptible bacteria.\n### Revision tip\n- Antiseptics are used on living tissues, disinfectants on inanimate surfaces. Soap is a long-chain fatty acid salt.\n### Common mistake\nHard water mein Ca²⁺ and Mg²⁺ form insoluble scum with soaps.",
    "check": [
      "Synthetic detergents hard water mein effective kyun hote hain?",
      "Many sulphonate detergents form soluble calcium and magnesium salts."
    ]
  },
  {
    "id": "zoo01",
    "s": "Zoology",
    "t": "1. Animal Kingdom",
    "b": "Animal identify karne ke liye symmetry, germ layers, coelom aur notochord dekho.\n### Core concepts\n- Porifera have cellular organisation and a canal system. Cnidarians have cnidocytes. Flatworms are acoelomate and roundworms pseudocoelomate.\n### Revision tip\n- Annelids show metamerism, arthropods jointed appendages and molluscs a mantle. Chordates have a notochord at least during development.\n### Common mistake\nAdult echinoderms radial hote hain, larvae bilateral.",
    "check": [
      "Water vascular system kis group mein hai?",
      "Echinodermata. Tube feet help in movement, feeding and respiration."
    ]
  },
  {
    "id": "zoo02",
    "s": "Zoology",
    "t": "2. Structural Organisation in Animals",
    "b": "Structure ko function ke saath link karo.\n### Core concepts\n- Squamous epithelium supports diffusion, cuboidal secretion and absorption, and ciliated epithelium moves material. Connective tissues have extracellular matrix.\n### Revision tip\n- Tendon joins muscle to bone. Ligament joins bone to bone. Frog has a three-chambered heart and can exchange gases through moist skin.\n### Common mistake\nCardiac muscle striated hai but involuntary hai.",
    "check": [
      "Alveoli ka lining thin kyun hota hai?",
      "Simple squamous cells minimise diffusion distance for O₂ and CO₂."
    ]
  },
  {
    "id": "zoo03",
    "s": "Zoology",
    "t": "3. Biomolecules",
    "b": "Cell ke macromolecules ko building blocks se yaad karo.\n### Core concepts\n- Amino acids form polypeptides, nucleotides form nucleic acids and monosaccharides form polysaccharides. Lipids are generally not true polymers.\n### Revision tip\n- Enzymes lower activation energy. Increasing substrate eventually saturates active sites. High temperature can denature proteins.\n### Common mistake\nCatalyst equilibrium constant change nahi karta.",
    "check": [
      "Cellulose aur starch dono glucose polymers hain. Difference?",
      "Cellulose uses β-1,4 links. Starch uses α-1,4 and in amylopectin α-1,6 branches."
    ]
  },
  {
    "id": "zoo04",
    "s": "Zoology",
    "t": "4. Breathing & Exchange of Gases",
    "b": "Inspiration mein thoracic volume badhta hai aur lung pressure girta hai.\n### Core concepts\n- Diaphragm contracts and flattens. Air enters as intrapulmonary pressure falls below atmospheric pressure. Quiet expiration is largely passive.\n### Revision tip\n- Most O₂ travels as oxyhaemoglobin and most CO₂ as bicarbonate. High CO₂, high temperature and low pH favour O₂ unloading.\n### Common mistake\nVital capacity = IRV + TV + ERV. Residual volume is excluded.",
    "check": [
      "500 mL tidal volume and 12 breaths per minute give what ventilation?",
      "Minute ventilation = 6 L/min. Alveolar ventilation is lower because of dead space."
    ]
  },
  {
    "id": "zoo05",
    "s": "Zoology",
    "t": "5. Body Fluids & Circulation",
    "b": "Heart ka route trace karo, phir valves aur ECG jodo.\n### Core concepts\n- Venae cavae → right atrium → tricuspid valve → right ventricle → pulmonary artery → lungs → pulmonary veins → left atrium → mitral valve → left ventricle → aorta.\n### Revision tip\n- SA node initiates the beat. P wave is atrial depolarisation, QRS ventricular depolarisation and T ventricular repolarisation.\n### Common mistake\nArtery means away from heart. Pulmonary artery carries deoxygenated blood.",
    "check": [
      "Stroke volume 70 mL and heart rate 72/min. Cardiac output?",
      "70 × 72 = 5040 mL/min or 5.04 L/min."
    ]
  },
  {
    "id": "zoo06",
    "s": "Zoology",
    "t": "6. Excretory Products & Elimination",
    "b": "Nephron mein filtration, reabsorption aur secretion alag processes hain.\n### Core concepts\n- Glomerulus filters into Bowman’s capsule. PCT reabsorbs most filtered water and salts and normally almost all glucose and amino acids.\n### Revision tip\n- Descending loop allows water loss. Ascending limb transports salts and is nearly impermeable to water. ADH increases collecting duct water permeability.\n### Common mistake\nNormal filtrate mein glucose hota hai, final urine mein negligible.",
    "check": [
      "GFR 125 mL/min ho toh daily filtrate?",
      "125 × 1440 = 180 L/day. Most returns to blood."
    ]
  },
  {
    "id": "zoo07",
    "s": "Zoology",
    "t": "7. Locomotion & Movement",
    "b": "Sarcomere Z line se next Z line tak hota hai.\n### Core concepts\n- Ca²⁺ binds troponin, shifting tropomyosin and exposing actin binding sites. Myosin heads form cross-bridges. ATP binding releases myosin.\n### Revision tip\n- During contraction, Z lines approach, I band and H zone narrow, and A band length stays constant.\n### Common mistake\nFilaments slide past each other. Individual filament lengths remain constant.",
    "check": [
      "Shoulder aur elbow ka joint type?",
      "Shoulder is ball-and-socket. The main elbow joint is a hinge."
    ]
  },
  {
    "id": "zoo08",
    "s": "Zoology",
    "t": "8. Neural Control & Coordination",
    "b": "Impulse ki direction dendrite se axon terminal tak trace karo.\n### Core concepts\n- Resting membrane is negative inside. Na⁺ influx depolarises and K⁺ efflux repolarises. The Na⁺/K⁺ pump maintains gradients.\n### Revision tip\n- Myelinated fibres conduct between nodes of Ranvier. At a chemical synapse Ca²⁺ entry triggers neurotransmitter release.\n### Common mistake\nChemical synapses usually unidirectional hote hain because vesicles and receptors are on different sides.",
    "check": [
      "Na⁺/K⁺ pump per ATP kya move karta hai?",
      "Three Na⁺ out and two K⁺ in."
    ]
  },
  {
    "id": "zoo09",
    "s": "Zoology",
    "t": "9. Chemical Coordination & Integration",
    "b": "Gland → hormone → target → feedback ka chain banao.\n### Core concepts\n- Anterior pituitary releases GH, TSH, ACTH, FSH, LH and prolactin. ADH and oxytocin are made in the hypothalamus and released through posterior pituitary.\n### Revision tip\n- Insulin from β cells lowers blood glucose. Glucagon from α cells raises it. PTH increases blood calcium.\n### Common mistake\nAdrenal cortex produces steroids. Medulla releases adrenaline and noradrenaline.",
    "check": [
      "Thyroid hormones rise karein toh normal feedback mein TSH?",
      "TSH decreases through negative feedback on the pituitary and hypothalamus."
    ]
  },
  {
    "id": "zoo10",
    "s": "Zoology",
    "t": "10. Human Reproduction",
    "b": "Gamete production aur hormone sequence ko parallel revise karo.\n### Core concepts\n- LH stimulates Leydig cells to make androgens. FSH acts on Sertoli cells. Spermatogenesis occurs in seminiferous tubules.\n### Revision tip\n- LH surge triggers ovulation. Corpus luteum secretes progesterone. Fertilisation usually occurs at the ampullary–isthmic junction. Blastocyst implants in endometrium.\n### Common mistake\nOvulation par secondary oocyte metaphase II mein arrested hota hai.",
    "check": [
      "Meiosis II kab complete hoti hai?",
      "After sperm entry, producing the ovum and second polar body."
    ]
  },
  {
    "id": "zoo11",
    "s": "Zoology",
    "t": "11. Reproductive Health",
    "b": "Methods ko mechanism ke basis par compare karo.\n### Core concepts\n- Barrier methods limit sperm passage. Copper IUDs impair sperm function. Hormonal methods can suppress ovulation. Vasectomy interrupts the vas deferens.\n### Revision tip\n- In IVF, fertilisation occurs outside the body. ZIFT transfers a zygote or early embryo to the tube. IUT transfers a later embryo to the uterus.\n### Common mistake\nContraceptive methods differ in protection against sexually transmitted infections.",
    "check": [
      "NCERT classification mein 8 blastomeres tak embryo fallopian tube mein transfer kya hai?",
      "ZIFT. Embryos with more than eight blastomeres are transferred into the uterus."
    ]
  },
  {
    "id": "zoo12",
    "s": "Zoology",
    "t": "12. Human Health & Disease",
    "b": "Pathogen, vector aur host response separately yaad karo.\n### Core concepts\n- Malaria is caused by Plasmodium and transmitted by infected female Anopheles. Typhoid is bacterial and common cold often rhinoviral.\n### Revision tip\n- Innate immunity uses physical, physiological, cellular and cytokine barriers. Acquired immunity has specificity and memory. B cells give antibody responses and T cells mediate cellular immunity.\n### Common mistake\nAntibiotics do not directly kill viruses.",
    "check": [
      "Colostrum se infant ko kaunsi immunity milti hai?",
      "Natural passive immunity via maternal antibodies, especially IgA."
    ]
  },
  {
    "id": "zoo13",
    "s": "Zoology",
    "t": "13. Evolution",
    "b": "Evolution population ke allele frequencies mein generations ke across change hai.\n### Core concepts\n- For two alleles p + q = 1. At Hardy–Weinberg equilibrium p² + 2pq + q² = 1. Mutation, migration, drift and selection can disturb it.\n### Revision tip\n- Homologous structures share origin and support divergent evolution. Analogous structures perform similar functions through convergence.\n### Common mistake\nRecessive phenotype frequency q² hai, q nahi, under equilibrium and complete dominance.",
    "check": [
      "Recessive phenotype 9% ho toh heterozygotes?",
      "q = 0.3 and p = 0.7. Thus 2pq = 0.42 or 42%."
    ]
  },
  {
    "id": "zoo14",
    "s": "Zoology",
    "t": "14. Microbes in Human Welfare",
    "b": "Microbe ko uske product aur role ke saath revise karo.\n### Core concepts\n- Lactobacillus helps form curd. Saccharomyces releases CO₂ in bread dough. Penicillium produces penicillin. Methanogens help generate biogas.\n### Revision tip\n- Primary sewage treatment removes solids physically. Secondary treatment uses microbial flocs to oxidise organic matter and lower BOD.\n### Common mistake\nHigh BOD usually indicates more biodegradable organic pollution.",
    "check": [
      "Rhizobium aur mycorrhiza ka role kaise alag hai?",
      "Rhizobium fixes nitrogen in legume nodules. Mycorrhizal fungi improve phosphate and water absorption."
    ]
  }
]);
