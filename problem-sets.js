// Original quantitative cases. Each set uses SI unless another unit is stated.
// The five entries are alternative quantities for the paper compiler, not five options.
window.SPProblems = function(add) {
  const {PI:p,sqrt:r,log,log10}=Math;
  const P=(u,c,t,f)=>add(0,u,c,t,f);
  const C=(u,c,t,f)=>add(1,u,c,t,f);
  // Block 1 · Measurements, motion and dynamics
  P(1,'Measurements','Density and error propagation',k=>{
    const m=20*k,d=k+4,h=3*k,V=p*d*d*h/4000,R=m/V;
    return [`A cylindrical sample has mass ${m} g, diameter ${d} mm and height ${h} mm. The respective maximum errors are 0.1 g, 0.02 mm and 0.05 mm. Use first-order worst-case errors.`,
      'V = πd²h/4. Convert mm³ to cm³ by dividing by 1000. For density, add Δm/m, 2Δd/d and Δh/h.',
      {'volume (cm³)':V,'density (g/cm³)':R,'volume error (%)':100*(.04/d+.05/h),'density error (%)':100*(.1/m+.04/d+.05/h),'mass error (%)':10/m}];
  });
  P(1,'Kinematics','Crossing a river',k=>{
    const w=15*k,u=k+2,v=3*u/5;
    return [`A boat points directly across a ${w} m wide river. Its still-water speed is ${u} m/s. The current is ${3*u}/5 m/s. Compare this trip with steering upstream to land exactly opposite the start.`,
      'Normal steering gives t = width/u and drift = vt. To cancel drift, the cross-stream speed is √(u² − v²).',
      {'normal-steering time (s)':w/u,'downstream drift (m)':w*v/u,'first ground speed (m/s)':Math.hypot(u,v),'no-drift time (s)':w/(.8*u),'extra time to avoid drift (s)':w/(4*u)}];
  });
  P(1,'Kinematics','Launch from a ledge',k=>{
    const u=3*k,v=4*k,h=k*k,z=r(v*v+20*h),t=(v+z)/10;
    return [`A ball leaves a cliff ${h} m high with horizontal and upward velocity components ${u} and ${v} m/s. Ignore drag and use g = 10 m/s².`,
      'At impact h + v t − 5t² = 0. The apex is v²/20 above launch. Horizontal velocity stays constant. Use the magnitude of the final velocity vector.',
      {'flight time (s)':t,'horizontal range (m)':u*t,'apex above ground (m)':h+v*v/20,'impact speed (m/s)':Math.hypot(u,z),'time to apex (s)':v/10}];
  });
  P(1,'Kinematics','Braking and reaction',k=>{
    const v=10+k,a=3+k%4,t=.8;
    return [`A driver travelling at ${v} m/s reacts for 0.8 s before braking uniformly at ${a} m/s² until rest. Compare with braking immediately from twice this initial speed.`,
      'Reaction travel = vt. Under braking, time = v/a and distance = v²/(2a). Doubling speed quadruples the braking distance.',
      {'total distance before rest (m)':v*t+v*v/(2*a),'elapsed time to rest (s)':t+v/a,'reaction travel (m)':v*t,'second braking distance (m)':2*v*v/a,'mean speed for the first stop (m/s)':(v*t+v*v/(2*a))/(t+v/a)}];
  });
  P(1,'Laws of motion','Incline with friction',k=>{
    const m=k+1,s=2*k,a=4.4;
    return [`A ${m} kg crate slides from rest down a rough slope of length ${s} m. Here sin θ = 0.6, μₖ = 0.2 and g = 10 m/s². Assume it starts sliding immediately.`,
      'N = 0.8mg, friction = 0.2N and a = 6 − 1.6 = 4.4 m/s². Use v² = 2as, heat = fs and K = mas.',
      {'normal force (N)':8*m,'heat generated (J)':1.6*m*s,'bottom speed (m/s)':r(2*a*s),'travel time (s)':r(2*s/a),'final kinetic energy (J)':m*a*s}];
  });
  P(1,'Laws of motion','Two-mass pulley',k=>{
    const m=k,M=k+3,a=30/(m+M),T=m*(10+a);
    return [`Masses ${m} and ${M} kg are joined over a smooth massless pulley by a light string. Released from rest, each travels 2 m without obstruction. Use g = 10 m/s².`,
      'Subtract the two force equations to get a = (M − m)g/(M + m). T = m(g + a). Each vertical strand pulls on the pulley. Use s = at²/2.',
      {'acceleration (m/s²)':a,'string tension (N)':T,'pulley support force (N)':2*T,'speed after 2 m (m/s)':r(4*a),'elapsed time (s)':r(4/a)}];
  });
  P(1,'Laws of motion','Banked track',k=>{
    const R=15*k,v=r(7.5*R),m=500;
    return [`A 500 kg car takes a circular bend of radius ${R} m banked at tan θ = 3/4. There is no lateral friction. Use g = 10 m/s².`,
      'The ratio of inward to vertical force gives v²/(Rg) = tan θ. Then ω = v/R, T = 2π/ω and K = mv²/2.',
      {'safe speed (m/s)':v,'angular speed (rad/s)':v/R,'lap time (s)':2*p*R/v,'kinetic energy (kJ)':m*v*v/2000,'distance in 5 s (m)':5*v}];
  });
  P(1,'Work and energy','Variable force',k=>{
    const m=2*k,W=3*k*k+4*k,v=r(9+2*W/m);
    return [`A ${m} kg trolley moving at 3 m/s along +x at x = 0 is acted on by the net force F = (6x + 4) N, with x in metres. Evaluate the motion up to x = ${k} m.`,
      'Area under the F–x graph is W = 3x² + 4x. Add initial kinetic energy, then use v² = 9 + 2W/m. Instantaneous power is Fv.',
      {'net work (J)':W,'final speed (m/s)':v,'final kinetic energy (J)':W+4.5*m,'final power (W)':(6*k+4)*v,'average force over distance (N)':W/k}];
  });
  P(1,'Work and energy','Spring and rough patch',k=>{
    const x=k/100,K=800,m=.4,E=K*x*x/2;
    return [`A 400 g block is launched on a smooth table by a spring of stiffness 800 N/m compressed by ${k} cm. At natural length it loses contact and enters a rough patch with μₖ = 0.25. Use g = 10 m/s².`,
      'Released energy Kx²/2 becomes mv²/2 and is then dissipated by friction μmg. Peak spring force is Kx. Braking time = v/(μg).',
      {'spring work (J)':E,'entry speed (m/s)':r(2*E/m),'stopping distance on rough patch (cm)':100*E,'peak spring force (N)':K*x,'braking time (s)':r(2*E/m)/2.5}];
  });
  P(1,'Collisions','Ballistic pendulum',k=>{
    const u=10*k,v=u/20;
    return [`A 10 g pellet travelling horizontally at ${u} m/s embeds in a 190 g block suspended by a long string. The combination rises freely. Take g = 10 m/s².`,
      'Conserve horizontal momentum only during impact: v = u/20. The combined kinetic energy 0.1v² becomes gravitational energy. Subtract it from 0.005u² for impact loss.',
      {'speed after impact (m/s)':v,'vertical rise (m)':v*v/20,'energy lost at impact (J)':.005*u*u-.1*v*v,'impulse on block (N s)':.19*v,'post-impact kinetic energy (J)':.1*v*v}];
  });
  P(1,'Collisions','Elastic recoil',k=>{
    const u=3*k+1,M=4,v=u/3,w=2*u/3;
    return [`A 2 kg cart at ${u} m/s hits a stationary 4 kg cart in a one-dimensional elastic collision. The carts then coast for 3 s.`,
      'Momentum conservation and unit restitution give velocities −u/3 and 2u/3. Relative separation speed is u. Impulse on the heavier cart = 4 × 2u/3.',
      {'rebound speed (m/s)':v,'heavy cart speed (m/s)':w,'gap after 3 s (m)':3*u,'impulse magnitude (N s)':M*w,'energy transferred (J)':M*w*w/2}];
  });
  P(1,'Kinematics','Relative motion',k=>{
    const d=10*k,u=k+1,v=k+4,b=u*u+v*v,t=d*u/b;
    return [`A cyclist moving east at ${u} m/s starts ${d} m west of a crossing. At that instant another cyclist leaves the crossing north at ${v} m/s. Both speeds stay constant.`,
      'Separation squared is (d − ut)² + v²t². Minimise it at t = du/(u² + v²). The relative velocity has perpendicular components u and v.',
      {'time to closest approach (s)':t,'least separation (m)':d*v/r(b),'eastward travel by then (m)':u*t,'northward travel by then (m)':v*t,'relative speed (m/s)':r(b)}];
  });
  // Block 2 · Rotation, fields, elasticity and fluids
  P(2,'Rotation','Rolling without slipping',k=>{
    const m=k,R=.2,h=k/2,v=r(40*h/3);
    return [`A uniform solid cylinder of mass ${m} kg and radius 20 cm rolls from rest down a vertical drop of ${h} m without slipping. Use g = 10 m/s².`,
      'I = mR²/2 and ω = v/R. Equate mgh to 3mv²/4. The rotational share is one third of the total. Angular momentum about the centre is Iω.',
      {'final speed (m/s)':v,'angular speed (rad/s)':v/R,'spin energy (J)':m*10*h/3,'centre-axis angular momentum (kg m²/s)':m*R*v/2,'translational energy (J)':m*v*v/2}];
  });
  P(2,'Rotation','Inelastic coupling of discs',k=>{
    const w=k*3,I=2,J=k,f=I*w/(I+J);
    return [`Two coaxial rotors with moments of inertia 2 and ${J} kg m² have speeds ${w} and 0 rad/s. A clutch locks them with no external torque.`,
      'Angular momentum 2ω stays fixed. Divide it by the combined inertia for the final speed. Spin energy = Iω²/2, and the loss is the difference.',
      {'common speed (rad/s)':f,'angular momentum (kg m²/s)':2*w,'final energy (J)':.5*(I+J)*f*f,'energy lost (J)':w*w-.5*(I+J)*f*f,'energy loss (%)':100*J/(I+J)}];
  });
  P(2,'Rotation','Unwinding a drum',k=>{
    const m=k,R=.2,I=.4,a=10*m/(m+I/R**2),T=m*(10-a);
    return [`A ${m} kg mass drops from rest, unwinding a light string from a fixed drum (I = 0.4 kg m², radius 0.20 m). There is no slip or axle friction. Take g = 10 m/s².`,
      'TR = I a/R and mg − T = ma, giving a = mg/(m + I/R²). The drop in 1 s is a/2.',
      {'downward acceleration (m/s²)':a,'tension (N)':T,'angular acceleration (rad/s²)':a/R,'torque (N m)':T*R,'distance in 1 s (m)':a/2}];
  });
  P(2,'Rotation','Rod about an end',k=>{
    const L=k/5,m=3,I=L*L,w=r(30/L);
    return [`A uniform 3 kg rod of length ${k*20} cm pivots at one end in a vertical plane. It falls from rest in the horizontal position to the downward vertical. Use g = 10 m/s².`,
      'I = mL²/3. Initially the moment of weight is mgL/2. The centre drops L/2, so at the bottom Iω²/2 = mgL/2.',
      {'pivot inertia (kg m²)':I,'initial torque (N m)':15*L,'initial angular acceleration (rad/s²)':15/L,'bottom angular speed (rad/s)':w,'bottom tip speed (m/s)':w*L}];
  });
  P(2,'Gravitation','Circular orbit',k=>{
    const R=6400,a=k*R,v=8/r(k);
    return [`A planet has radius 6400 km and a surface circular speed of 8 km/s. A satellite circles at a distance ${k} planetary radii from its centre. Ignore rotation and air.`,
      'Use v = √(GM/r), local escape speed = √2 v and T = 2πr/v. The binding energy per kg is v²/2. Convert km/s to m/s for acceleration.',
      {'orbit speed (km/s)':v,'local escape speed (km/s)':v*r(2),'period (h)':2*p*a/v/3600,'local gravity (m/s²)':v*v*1000/a,'binding energy per kg (MJ/kg)':v*v/2}];
  });
  P(2,'Gravitation','Field cancellation',k=>{
    const d=10*(k+1),x=d/(1+k),gm=4;
    return [`Two fixed masses M and ${k*k}M are ${d} m apart. GM = 4 m³/s². Point P between them has zero resultant gravitational field. Set potential zero at infinity.`,
      'At P, GM/x² = k²GM/(d − x)². The distances are in the ratio 1:k. Add the two negative potentials, then use v = √(2|V|) for the zero-energy speed.',
      {'distance from the larger mass (m)':d-x,'magnitude of potential at P (J/kg)':gm*(1+k)/x,'zero-energy speed at P (m/s)':r(2*gm*(1+k)/x),'potential magnitude due to larger mass (J/kg)':gm*k/x,'midpoint field magnitude (m/s²)':4*gm*(k*k-1)/d**2}];
  });
  P(2,'Gravitation','Kepler scaling',k=>{
    const a=k+1,T=a**1.5,e=.4;
    return [`Around a star a circular orbit of radius 1 AU has period 1 year. A comet has semi-major axis ${a} AU and eccentricity 0.4. Use v² = GM(2/r − 1/a), with GM = 4π² AU³/year².`,
      'T² = a³. The apsidal radii are a(1 ∓ e). At perihelion insert the smaller radius into the given energy relation. The mean angular rate is 2π/T.',
      {'period (years)':T,'perihelion radius (AU)':a*(1-e),'aphelion radius (AU)':a*(1+e),'perihelion speed (AU/year)':2*p*r(7/(3*a)),'mean angular rate (rad/year)':2*p/T}];
  });
  P(2,'Elasticity','Composite wires',k=>{
    const F=k*20,A=2e-6,Y=2e11,x=F/(A*Y);
    return [`Two wires in series carry a steady ${F} N load within the elastic range. Both areas are 2 mm². One is 1 m long with Y = 200 GPa. The other is 2 m long with Y = 100 GPa. Neglect weight.`,
      'Each stress is F/A. Extension FL/(AY) is four times as large in the second wire. Elastic work equals half the product of force and total extension.',
      {'stress (MPa)':F/A/1e6,'first extension (mm)':x*1000,'second extension (mm)':x*4000,'total extension (mm)':x*5000,'elastic energy (J)':F*5*x/2}];
  });
  P(2,'Fluids','Continuity and pressure',k=>{
    const v=k/2,A=.002;
    return [`Water (1000 kg/m³) flows steadily in a level pipe narrowing from 20 to 5 cm². The upstream speed is ${v} m/s. Assume ideal flow with sufficient absolute pressure.`,
      'Av is constant, so the throat speed quadruples. Bernoulli gives pressure drop ρ(16v² − v²)/2. Volume collected equals flow rate times time.',
      {'throat speed (m/s)':4*v,'volume flow (L/s)':A*v*1000,'pressure drop (kPa)':7.5*v*v,'kinetic energy per kg at throat (J/kg)':8*v*v,'volume in 12 s (L)':24*v}];
  });
  P(2,'Fluids','Jet range',k=>{
    const H=2*k,h=k/2,v=r(20*(H-h)),t=r(h/5);
    return [`An open tank holds water to a constant depth of ${H} m. A tiny horizontal outlet is ${h} m above the floor. Neglect losses. Use g = 10 m/s².`,
      'Torricelli speed = √[2g(H − h)]. The jet falls freely for √(2h/g). Range is speed times flight time, maximal at height H/2.',
      {'exit speed (m/s)':v,'time in air (s)':t,'horizontal range (m)':v*t,'impact speed (m/s)':r(20*H),'maximum range for any hole height (m)':H}];
  });
  P(2,'Fluids','Soap bubbles',k=>{
    const R=k/1000,S=.03;
    return [`Two separate spherical soap bubbles have radii ${k} and ${2*k} mm. Surface tension is 0.030 N/m. Each has two surfaces and the same ambient pressure.`,
      'Each bubble has excess pressure 4S/r and surface energy 8πr²S. Subtract excess pressures for the pressure difference. Volume scales as r³.',
      {'small bubble excess (Pa)':4*S/R,'pressure difference (Pa)':2*S/R,'small bubble energy (μJ)':8*p*R**2*S*1e6,'total surface energy (μJ)':40*p*R**2*S*1e6,'large bubble volume (mL)':4*p*(2*R)**3/3*1e6}];
  });
  P(2,'Fluids','Terminal speed',k=>{
    const R=k*1e-5,v=2*R**2*3000*10/9;
    return [`A sphere of radius ${10*k} μm and density 4000 kg/m³ falls at terminal speed in oil of density 1000 kg/m³ and viscosity 1 Pa s. Use Stokes law and g = 10 m/s².`,
      'Balance 6πηrv against excess weight 4πr³(ρₛ − ρ)g/3. Thus terminal speed scales as r². Viscous power equals drag times speed.',
      {'speed (mm/s)':v*1000,'drag (nN)':6*p*R*v*1e9,'buoyancy (nN)':4*p/3*R**3*1e4*1e9,'speed for double radius (mm/s)':4*v*1000,'dissipation (pW)':6*p*R*v*v*1e12}];
  });
  // Block 3 · Thermal physics and periodic motion
  P(3,'Thermal properties','Calorimetry',k=>{
    const m=10*k,T=20+80*m/(m+200);
    return [`In an insulated vessel ${m} g of water at 100 °C mixes with 200 g at 20 °C. Neglect evaporation and vessel heat capacity. Use c = 4.2 J/(g K).`,
      'Balance m(100 − T) = 200(T − 20). Heat transferred = 840(T − 20) J. Add the heat capacities.',
      {'final temperature (°C)':T,'heat exchanged (kJ)':.84*(T-20),'hot water cooling (K)':100-T,'cold water warming (K)':T-20,'total heat capacity (J/K)':4.2*(m+200)}];
  });
  P(3,'Thermal properties','Steady conduction',k=>{
    const R=k/10,Q=100/(R+.4);
    return [`A composite slab of area 0.1 m² has two layers in perfect contact. The first is ${k} cm thick (conductivity 1 W/m K) and touches a 120 °C reservoir. The second is 8 cm thick (2 W/m K) and touches 20 °C. The sides are insulated.`,
      'Thermal resistances L/(κA) add. Heat current = 100/Rtotal. The temperature drop in each layer equals heat current times its resistance.',
      {'heat current (W)':Q,'junction temperature (°C)':20+.4*Q,'first layer drop (K)':Q*R,'energy in 1 min (kJ)':.06*Q,'total resistance (K/W)':R+.4}];
  });
  P(3,'Thermodynamics','Isobaric expansion',k=>{
    const d=10*k,W=16*d;
    return [`Two moles of an ideal monatomic gas at 300 K expand at 100 kPa until heated by ${d} K. Use R = 8 J/(mol K).`,
      'At fixed pressure W = nRΔT = PΔV. Monatomic ΔU = 3W/2. Heat added is W + ΔU. Use PV = nRT for the final volume.',
      {'work by gas (J)':W,'heat absorbed (J)':2.5*W,'increase in internal energy (J)':1.5*W,'volume increase (L)':W/100,'final volume (L)':16*(300+d)/100}];
  });
  P(3,'Thermodynamics','Rectangular cycle',k=>{
    const a=2*k,b=k+1;
    return [`A clockwise rectangular ideal-gas cycle on a P–V diagram has pressures 100 and ${100*a} kPa and volumes 1 and ${b} L. There are two isobars and two isochores. Treat the gas as monatomic.`,
      '1 kPa L = 1 J. Expansion occurs at the higher pressure. Net work is the enclosed area. Heat enters during heating at minimum volume and expansion at maximum pressure. ΔU = 3Δ(PV)/2.',
      {'net work (J)':100*(a-1)*(b-1),'expansion work (J)':100*a*(b-1),'compression work magnitude (J)':100*(b-1),'total heat input (J)':150*(a-1)+250*a*(b-1),'efficiency (%)':10000*(a-1)*(b-1)/(150*(a-1)+250*a*(b-1))}];
  });
  P(3,'Kinetic theory','Molecular motion',k=>{
    const T=200+10*k,v=r(3*8*T/.032);
    return [`One mole of ideal oxygen (32 g/mol) in a rigid 8 L container is at ${T} K. Use R = 8 J/(mol K) and five active degrees of freedom. Its temperature is then doubled.`,
      'Use vᵣₘₛ = √(3RT/M) with M in kg/mol. For a mole, translational energy = 3RT/2, total = 5RT/2. At fixed V the pressure doubles with T.',
      {'initial rms speed (m/s)':v,'initial translational energy (J)':12*T,'initial internal energy (J)':20*T,'final rms speed (m/s)':r(2)*v,'final pressure (kPa)':2*T}];
  });
  P(3,'Thermal properties','Linear expansion',k=>{
    const L=k/2,d=30+k,x=12e-6*d;
    return [`A steel rail of length ${L} m and area 4 cm² is heated by ${d} K. Its expansion coefficient is 12 × 10⁻⁶ K⁻¹ and Y = 200 GPa. Compare free expansion with complete longitudinal restraint, without buckling.`,
      'Free strain is αΔT. Under restraint the compressive stress magnitude is YαΔT and force = stress × area. Elastic energy density = Y(αΔT)²/2.',
      {'free extension (mm)':1000*L*x,'free strain (ppm)':x*1e6,'restrained stress (MPa)':2e5*x,'restraining force (kN)':8e4*x,'elastic energy density (J/m³)':1e11*x*x}];
  });
  P(3,'Oscillations','Simple harmonic motion',k=>{
    const A=k/100,w=k+3;
    return [`A 2 kg oscillator has displacement x = ${k} cos(${w}t) cm with t in seconds. Consider its first passage through half its positive amplitude.`,
      'At x = A/2, phase = π/3. Speed = ω√(A² − x²), restoring force magnitude = mω²x and total energy = mω²A²/2.',
      {'passage time (s)':p/3/w,'speed there (m/s)':w*A*r(3)/2,'force magnitude there (N)':w*w*A,'total energy (J)':w*w*A*A,'period (s)':2*p/w}];
  });
  P(3,'Oscillations','Vertical spring',k=>{
    const x=k/100,w=r(10/x);
    return [`A 500 g mass stretches a light vertical spring ${k} cm at equilibrium. It is released from rest at the natural length. Use g = 10 m/s² and ignore dissipation.`,
      'Equilibrium extension x = mg/K equals the amplitude about equilibrium. The first passage takes T/4. Maximum speed = ωx and the lowest point is 2x below release.',
      {'spring constant (N/m)':5/x,'angular frequency (rad/s)':w,'maximum speed (m/s)':w*x,'time to equilibrium (s)':p/2/w,'maximum extension (cm)':2*k}];
  });
  P(3,'Waves','String harmonics',k=>{
    const L=k/10,v=10*(k+2),f=v/(2*L);
    return [`A string fixed at both ends is ${k*10} cm long, has linear density 0.010 kg/m and is under ${(k+2)**2} N tension. Its standing wave has three loops.`,
      'Wave speed = √(T/μ), and three loops mean L = 3λ/2. Frequencies are integer multiples of v/(2L). Adjacent nodes are half a wavelength apart.',
      {'speed (m/s)':v,'fundamental (Hz)':f,'excited frequency (Hz)':3*f,'node spacing (cm)':100*L/3,'wavelength (m)':2*L/3}];
  });
  P(3,'Waves','Air columns',k=>{
    const L=(k+5)/10,f=340/(4*L);
    return [`One end of a ${10*(k+5)} cm pipe is closed. The sound speed is 340 m/s. Compare this pipe with the same pipe after both ends are opened. Ignore end correction.`,
      'The closed pipe has odd multiples of v/(4L). The open pipe has all multiples of v/(2L). The first overtone is the second allowed frequency.',
      {'closed fundamental (Hz)':f,'first closed overtone (Hz)':3*f,'first open overtone (Hz)':4*f,'open fundamental wavelength (m)':2*L,'third closed harmonic wavelength (m)':4*L/3}];
  });
  P(3,'Waves','Travelling wave',k=>{
    const f=10*k,L=(k+1)/10,A=.003;
    return [`A transverse wave has y = 0.003 sin[2π(${f}t − 10x/${k+1})] in SI units. Observe two points 1 cm apart at the same instant.`,
      'Read f and 1/λ from the phase. Wave speed is fλ. Particle speed and acceleration amplitudes are Aω and Aω². Phase difference is 2πΔx/λ.',
      {'wavelength (m)':L,'wave speed (m/s)':L*f,'maximum particle speed (m/s)':2*p*f*A,'peak acceleration (m/s²)':A*(2*p*f)**2,'phase difference (rad)':2*p*.01/L}];
  });
  P(3,'Oscillations','Pendulum in a lift',k=>{
    const L=k/5,g=10+k,T=2*p*r(L/g);
    return [`A pendulum of length ${20*k} cm swings through small angles in a lift accelerating upward at ${k} m/s². Outside the lift g = 10 m/s². Bob mass is 50 g.`,
      'Effective gravity in the lift is g + a. The small-angle period is 2π√(L/g_eff). For apparent weight use the equilibrium value with the bob at rest relative to the lift.',
      {'period in lift (s)':T,'period in stationary lift (s)':2*p*r(L/10),'frequency in lift (Hz)':1/T,'apparent weight at rest (N)':.05*g,'time for 12 oscillations in lift (s)':12*T}];
  });
  // Block 4 · Electrostatics and circuits
  P(4,'Electrostatics','Perpendicular fields',k=>{
    const R=k/10,E=9000/R**2;
    return [`Two positive point charges 3 μC and 4 μC are on the positive x and y axes respectively, each ${k*10} cm from the origin. Use Coulomb constant 9 × 10⁹ SI and V(∞) = 0.`,
      'Field components at O point along negative axes and are in ratio 3:4. Add potentials as scalars. The charge separation is √2 times the common radius.',
      {'field magnitude at O (N/C)':5*E,'potential at O (V)':63000/R,'force on a 2 nC probe at O (mN)':5*E*2e-6,'pair energy (J)':.108/(r(2)*R),'intercharge force (N)':.054/R**2}];
  });
  P(4,'Electrostatics','Charged metal sphere',k=>{
    const R=k/100,Q=(k+3)*1e-9,V=9e9*Q/R;
    return [`An isolated conducting sphere of radius ${k} cm in vacuum carries ${k+3} nC. Use kₑ = 9 × 10⁹ SI. Take potential at infinity as zero.`,
      'The conductor is equipotential. V = kₑQ/R, C = R/kₑ and U = QV/2. Outside, the field equals that of a point charge at the centre.',
      {'central potential (V)':V,'field just outside (N/C)':V/R,'capacitance (pF)':R/9e9*1e12,'stored energy (μJ)':Q*V*5e5,'field at 3R (N/C)':V/R/9}];
  });
  P(4,'Electrostatics','Dipole in a field',k=>{
    const P=2*k*1e-8,E=(k+1)*1e4,U=P*E;
    return [`An electric dipole has charges ±${k} μC separated by 2 cm. It is rotated slowly from 60° to 120° relative to a uniform field of ${k+1} × 10⁴ N/C. Use zero energy at 90°.`,
      'Dipole moment p = qd, torque = pE sin θ and U = −pE cos θ. External work in a slow rotation equals the increase in potential energy.',
      {'moment (nC m)':P*1e9,'initial torque (mN m)':U*r(3)*500,'external work (mJ)':U*1000,'final energy (mJ)':U*500,'force on either end (N)':k*1e-6*E}];
  });
  P(4,'Capacitance','Charge redistribution',k=>{
    const a=k,b=k+2,V=12,f=a*V/(a+b);
    return [`A ${a} μF capacitor charged to 12 V is disconnected and joined in parallel to an uncharged ${b} μF capacitor. Consider the settled state.`,
      'Charge aV is conserved. Divide it by a + b for the shared voltage. Each charge equals CVf. Energy lost = aV²/2 − (a + b)Vf²/2.',
      {'final voltage (V)':f,'first final charge (μC)':a*f,'charge transferred (μC)':b*f,'energy lost (μJ)':.5*(a*V*V-(a+b)*f*f),'final energy (μJ)':.5*(a+b)*f*f}];
  });
  P(4,'Capacitance','Isolated dielectric insertion',k=>{
    const c=k+2,V=3*k;
    return [`A ${c} μF parallel-plate capacitor is charged to ${V} V, isolated and completely filled with a dielectric of relative permittivity 4. The plate separation is 2 mm.`,
      'Free charge stays constant. Capacitance quadruples, so voltage and Q²/(2C) fall to one quarter. The field is the new voltage divided by separation.',
      {'final capacitance (μF)':4*c,'free charge magnitude (μC)':c*V,'final field (V/m)':V/.008,'final energy (μJ)':c*V**2/8,'energy decrease (μJ)':3*c*V**2/8}];
  });
  P(4,'Capacitance','Mixed capacitor network',k=>{
    const c=k,b=k+1,V=18,C=2*c/3+b;
    return [`Capacitors of ${c} and ${2*c} μF in series form one branch. A ${b} μF capacitor in parallel with this branch completes a network across 18 V.`,
      'The series branch reduces to 2C/3 for smaller capacitance C. Add the parallel capacitance. Each series capacitor stores equal charge. Use U = CV²/2.',
      {'equivalent capacitance (μF)':C,'charge supplied (μC)':C*V,'charge on smaller series capacitor (μC)':12*c,'network energy (μJ)':C*V**2/2,'energy on larger series capacitor (μJ)':36*c}];
  });
  P(4,'Current electricity','Cell with two loads',k=>{
    const b=k+1,R=2*b/(b+2),I=12/(1+R),V=12-I;
    return [`A 12 V source of internal resistance 1 Ω feeds 2 Ω and ${b} Ω loads in parallel. Include internal heating.`,
      'First reduce the parallel pair to R. I = 12/(R + 1). Terminal voltage = 12 − I. Delivered power = VI. Efficiency is V/12.',
      {'source current (A)':I,'terminal voltage (V)':V,'current in 2 Ω (A)':V/2,'power to loads (W)':V*I,'efficiency (%)':100*V/12}];
  });
  P(4,'Current electricity','Wire stretched at fixed volume',k=>{
    const L=k+4,f=1+k/20,R=L*.02;
    return [`A wire of length ${L} m, area 1 mm² and resistivity 2 × 10⁻⁸ Ω m is stretched by ${5*k}% without volume or resistivity change. A constant 2 V is applied after stretching.`,
      'Area shrinks by the length factor f. Thus R = ρL/A grows by f². Calculate I = V/R and P = V²/R with the new resistance.',
      {'new length (m)':L*f,'new area (mm²)':1/f,'new resistance (Ω)':R*f*f,'new current (A)':2/(R*f*f),'power (W)':4/(R*f*f)}];
  });
  P(4,'Current electricity','Balanced bridge',k=>{
    const x=k+2,L=4*x+12,I=24/L;
    return [`A bridge has two series arms across 24 V. From positive to negative the resistances are ${x} Ω and 3 Ω in one arm, X and 12 Ω in the other. A galvanometer between the midpoints reads zero.`,
      'Balance requires x/3 = X/12, so the second arm has four times the resistance of the first. They draw currents in ratio 4:1. Use the drop across 12 Ω for midpoint potential.',
      {'X (Ω)':4*x,'current in second arm (A)':I,'total current (A)':5*I,'midpoint potential relative to negative (V)':12*I,'equivalent resistance (Ω)':L/5}];
  });
  P(4,'Current electricity','Drift and current density',k=>{
    const A=(k+2)*1e-7,I=k/2,J=I/A;
    return [`A wire of area ${k+2} × 10⁻⁷ m² carries ${I} A. It contains 8 × 10²⁸ mobile electrons per m³. Resistivity is 2 × 10⁻⁸ Ω m. Use e = 1.6 × 10⁻¹⁹ C.`,
      'J = I/A = nev. Electric field = ρJ, power per metre = EI. Charge in time t = It.',
      {'current density (A/m²)':J,'drift speed (mm/s)':J/1.28e7,'field (V/m)':2e-8*J,'power per metre (W/m)':2e-8*J*I,'charge in 3 min (C)':180*I}];
  });
  P(4,'Current electricity','Power rating',k=>{
    const a=k*10,R=1e4/a+100,I=100/R;
    return [`Two constant-resistance heaters rated ${a} W and 100 W, both at 100 V, are connected in series across 100 V. Use the rated resistances.`,
      'Rated resistance = V²/P. In series both receive I = V/(R₁ + R₂). Actual power = I²R and energy = Pt.',
      {'combined resistance (Ω)':R,'series current (A)':I,'first power (W)':I*I*1e4/a,'second power (W)':I*I*100,'combined energy in 1 min (J)':6000*I}];
  });
  P(4,'Current electricity','Galvanometer conversion',k=>{
    const G=k*10,i=.001,V=k+5;
    return [`A galvanometer has resistance ${G} Ω and full-scale current 1 mA. Design separate instruments of ranges ${V} V and 1 A using this movement.`,
      'For a voltmeter add V/I_g − G in series. For an ammeter the shunt carries 0.999 A at I_gG volts. Coil power = I_g²G.',
      {'series resistance (Ω)':V/i-G,'shunt (Ω)':i*G/.999,'movement drop at full scale (mV)':G,'coil power at full scale (μW)':G,'ammeter resistance (Ω)':G*i}];
  });
  // Block 5 · Magnetism, induction and electromagnetic waves
  P(5,'Magnetism','Uniform magnetic field',k=>{
    const B=.1*k,v=2*k*1e5;
    return [`An ion of charge-to-mass ratio 10⁸ C/kg enters a ${k}/10 T field normally at ${2*k} × 10⁵ m/s. Neglect gravity.`,
      'Magnetic force supplies centripetal force. ω = qB/m, r = v/ω and a = vω. A half-turn takes π/ω. A perpendicular balancing electric field must have magnitude vB.',
      {'angular speed (Mrad/s)':100*B,'half-turn time (ns)':10*p/B,'acceleration (m/s²)':v*1e8*B,'balancing electric field (V/m)':v*B,'kinetic energy per unit mass (J/kg)':v*v/2}];
  });
  P(5,'Magnetism','Helical trajectory',k=>{
    const v=k*1e4,w=2e6;
    return [`An ion with q/m = 10⁷ C/kg enters a 0.20 T field. Its velocity is ${3*k} × 10⁴ m/s along the field and ${4*k} × 10⁴ m/s perpendicular to it.`,
      'With ω = qB/m the radius is v⊥/ω, pitch = 2πv∥/ω, acceleration = v⊥ω and path per turn = 2πv/ω.',
      {'radius (cm)':4*v/w*100,'pitch (m)':6*p*v/w,'path per turn (m)':10*p*v/w,'speed (m/s)':5*v,'acceleration (m/s²)':4*v*w}];
  });
  P(5,'Magnetism','Parallel conductors',k=>{
    const d=k/100,I=k+2;
    return [`Very long parallel wires ${k} cm apart carry ${I} A and ${2*I} A in the same direction. Use μ₀/(2π) = 2 × 10⁻⁷ SI. Consider the transverse line joining them.`,
      'Fields oppose between wires. Apply B = μ₀I/(2πr) and F/L = BI. The zero-field point divides the gap in the current ratio 1:2.',
      {'midpoint field (μT)':.4*I/d,'force per metre (μN/m)':.4*I**2/d,'null distance from weaker wire (cm)':k/3,'field of weaker wire at stronger (μT)':.2*I/d,'force on 4 m (μN)':1.6*I**2/d}];
  });
  P(5,'Magnetism','Current loop',k=>{
    const m=20*k*.005,B=.4;
    return [`A 20-turn coil of area 50 cm² carries ${k} A. Its normal makes 60° with a 0.4 T uniform field. Take potential energy zero at 90°.`,
      'Magnetic moment = NIA. Use τ = mB sin θ and U = −mB cos θ. Reversing the normal reverses the energy. Rotating into alignment releases potential energy.',
      {'moment (A m²)':m,'initial torque (N m)':m*B*r(3)/2,'work to turn slowly to 120° (J)':m*B,'energy released on alignment (J)':m*B/2,'maximum torque (N m)':m*B}];
  });
  P(5,'Induction','Sliding conductor',k=>{
    const v=k+3,E=.3*v,I=E/2;
    return [`A 0.5 m conducting bar slides at ${v} m/s across ideal rails in a perpendicular 0.6 T field. The total resistance is 2 Ω. Ignore inductance. The motion lasts 4 s.`,
      'Motional emf = BLv and current = emf/R. The driving force balances BIL. Mechanical power equals Joule heating. Charge = It.',
      {'emf (V)':E,'current (A)':I,'driving force (N)':.3*I,'heat in 4 s (J)':4*I*E,'charge (C)':4*I}];
  });
  P(5,'Induction','Time-dependent flux',k=>{
    const N=k*10,t=2,E=N*.012*t;
    return [`Flux through each of ${N} turns is (6t² + 3) mWb, with time in seconds. Circuit resistance is 3 Ω and self-inductance is negligible. Consider 0 to 2 s. Use magnitudes.`,
      'Differentiate NΦ for instantaneous emf. Mean emf = NΔΦ/Δt. Divide by resistance for current. Total charge = NΔΦ/R.',
      {'final emf (V)':E,'mean emf (V)':E/2,'total charge (C)':N*.024/3,'final power (W)':E**2/3,'final flux linkage (Wb turns)':N*.027}];
  });
  P(5,'Induction','Magnetic energy',k=>{
    const L=k/100,I=k+1;
    return [`Current through an ideal ${10*k} mH inductor rises uniformly from zero to ${I} A in 20 ms. Use magnitudes.`,
      'Induced emf = LΔI/Δt, flux linkage = LI and stored energy = LI²/2. Mean input power = energy divided by time.',
      {'induced emf (V)':L*I/.02,'stored energy (J)':L*I*I/2,'final flux linkage (Wb turns)':L*I,'mean power (W)':L*I*I/.04,'charge passed (mC)':10*I}];
  });
  P(5,'Alternating current','Series resonance',k=>{
    const R=k+4,L=.1,w=1000,V=60,I=V/R;
    return [`A series LCR circuit (R = ${R} Ω, L = 0.1 H, C = 10 μF) runs at resonance from a 60 V rms source. Treat the components as ideal.`,
      'At ω = 1/√(LC) = 1000 rad/s, Z = R. Inductor and capacitor rms voltages cancel as phasors. Peak current is √2 times rms.',
      {'rms current (A)':I,'inductor rms voltage (V)':I*w*L,'mean real power (W)':I*V,'peak current (A)':I*r(2),'quality factor ωL/R':100/R}];
  });
  P(5,'Alternating current','Impedance',k=>{
    const V=20*k,I=V/50;
    return [`At the supply frequency a series circuit has R = 30 Ω, X_L = 60 Ω and X_C = 20 Ω. The rms supply is ${V} V.`,
      'Z = √(30² + 40²) = 50 Ω. Only R dissipates energy. Each rms component voltage is the current times the respective resistance or reactance.',
      {'rms current (A)':I,'real power (W)':I*I*30,'capacitor rms voltage (V)':I*20,'inductor rms voltage (V)':I*60,'peak resistor voltage (V)':I*30*r(2)}];
  });
  P(5,'Alternating current','Ideal transformer',k=>{
    const f=k/10,V=120*f,I=V/60;
    return [`An ideal transformer has 1000 primary turns and ${100*k} secondary turns. The primary receives 120 V rms. A 60 Ω resistor loads the secondary.`,
      'The voltage ratio equals the turns ratio. Use Vₛ/R for load current and power conservation for primary current. Input resistance = Vₚ/Iₚ.',
      {'secondary rms voltage (V)':V,'secondary rms current (A)':I,'primary rms current (A)':I*f,'power drawn (W)':V*I,'input resistance (Ω)':60/f**2}];
  });
  P(5,'Electromagnetic waves','Plane waves',k=>{
    const f=10*k,E=30*(k+2);
    return [`A plane wave in vacuum has frequency ${f} MHz and peak electric field ${E} V/m. Use c = 3 × 10⁸ m/s. Consider points 0.20 m apart along propagation.`,
      'Use λ = c/f, B₀ = E₀/c, phase difference = 2πΔx/λ and T = 1/f. The electric field is sinusoidal.',
      {'wavelength (m)':300/f,'period (ns)':1000/f,'peak magnetic field (μT)':E/300,'phase difference (rad)':2*p*.2*f/300,'electric rms field (V/m)':E/r(2)}];
  });
  P(5,'Magnetism','Circular coil',k=>{
    const R=(k+1)/100,N=k,I=3,B=2*p*1e-7*N*I/R;
    return [`A thin circular coil has ${N} turns of radius ${k+1} cm carrying 3 A. Ignore leads. Use μ₀ = 4π × 10⁻⁷ SI.`,
      'Centre field is μ₀NI/(2R). The field on the axis at x = R is smaller by 2√2. Magnetic moment = NIπR² and wire length = 2πRN.',
      {'centre field (μT)':B*1e6,'axial field one radius away (μT)':B*1e6/Math.sqrt(8),'magnetic moment (A m²)':N*I*p*R**2,'wire length (m)':2*p*R*N,'maximum torque in an external 0.2 T field (N m)':.2*N*I*p*R**2}];
  });
  // Block 6 · Optics, modern physics and electronic devices
  P(6,'Ray optics','Real lens image',k=>{
    const u=20+k,f=15,v=u*f/(u-f);
    return [`A 3 cm object is placed ${u} cm in front of a thin converging lens of focal length 15 cm. The real image is caught on a screen. All distances requested are magnitudes.`,
      'Using positive distance magnitudes, 1/v = 1/f − 1/u. The magnitude of magnification is v/u. The object and screen lie on opposite sides.',
      {'lens to screen (cm)':v,'image height (cm)':3*v/u,'object to screen (cm)':u+v,'magnification magnitude':v/u,'image beyond rear focus (cm)':v-f}];
  });
  P(6,'Ray optics','Thin lenses in contact',k=>{
    const P=k+4;
    return [`Two thin lenses in contact have powers +${P+3} D and −3 D. An object starts 2 m away from the pair and moves to 1 m away. The surrounding medium is air.`,
      'Powers add. For a real object at distance d, real image distance is 1/(P − 1/d). Divide that by d for the magnification magnitude.',
      {'combined focal length (cm)':100/P,'first image distance (cm)':100/(P-.5),'final image distance (cm)':100/(P-1),'screen displacement (cm)':100/(P-1)-100/(P-.5),'initial magnification magnitude':.5/(P-.5)}];
  });
  P(6,'Ray optics','Refraction and depth',k=>{
    const t=k*3,n=1.5;
    return [`A normal observer views a mark through a ${t} cm glass slab (index 1.5) and an adjacent ${k} cm layer of water (index 4/3), stacked along the line of sight. Air index is 1. Use c = 3 × 10⁸ m/s.`,
      'Add t/n for apparent depth in air and nt for optical path. The shift is real minus apparent depth. Travel time = optical path divided by c.',
      {'apparent glass thickness (cm)':t/n,'total apparent depth (cm)':t/n+.75*k,'shift (cm)':4*k-t/n-.75*k,'optical path (cm)':t*n+4*k/3,'transit time (ns)':(t*n+4*k/3)/30}];
  });
  P(6,'Wave optics','Interference in a liquid',k=>{
    const D=k/5,b=.6*D/.3;
    return [`In a double-slit experiment, λ in air is 600 nm, slit spacing is 0.30 mm and screen distance is ${20*k} cm. The entire setup is then immersed in an index 1.5 liquid. Count from the central maximum.`,
      'Fringe width β = λD/d. Immersion reduces it by the index. The third bright fringe is at 3β and the second dark fringe at 1.5β.',
      {'initial fringe width (mm)':b,'immersed width (mm)':b/1.5,'third bright distance in air (mm)':3*b,'second dark distance in liquid (mm)':b,'shift of fourth bright fringe (mm)':4*b/3}];
  });
  P(6,'Wave optics','Single slit diffraction',k=>{
    const w=(k+4)/100*1e-3,b=5e-7*2/w;
    return [`A slit of width ${10*(k+4)} μm is illuminated normally by 500 nm light. A screen lies 2 m away. Use the small-angle approximation.`,
      'Minima occur at θₘ ≈ mλ/a. Multiply by D for the screen coordinate. The central width is twice that to the first minimum. Halving the slit width doubles the pattern scale.',
      {'first minimum angle (mrad)':500*b,'central width (mm)':2000*b,'third minimum distance (mm)':3000*b,'central width after halving slit width (mm)':4000*b,'central angular width (mrad)':1000*b}];
  });
  P(6,'Dual nature','Photoelectric threshold',k=>{
    const E=4+k/5,W=2+k/20;
    return [`Photons of energy ${E} eV strike a metal of work function ${W} eV. Use hc = 1240 eV nm. Compare with illumination at twice the incident frequency.`,
      'Einstein equation gives Kmax = E − W. Stopping voltage in volts equals the numeric value of Kmax in eV. Threshold wavelength = hc/W.',
      {'incident wavelength (nm)':1240/E,'threshold wavelength (nm)':1240/W,'initial stopping voltage (V)':E-W,'new stopping voltage (V)':2*E-W,'increase in stopping voltage (V)':E}];
  });
  P(6,'Dual nature','Matter waves',k=>{
    const V=k*k*10,w=12.27/r(V);
    return [`An electron initially at rest crosses ${V} V in vacuum. Use λ (Å) = 12.27/√V, e = 1.6 × 10⁻¹⁹ C and h = 6.63 × 10⁻³⁴ J s. Neglect relativistic effects.`,
      'K = eV and p = h/λ. At four times the voltage the wavelength halves. The given formula uses angstroms (10⁻¹⁰ m).',
      {'wavelength (Å)':w,'momentum in units of 10⁻²⁴ kg m/s':6.63/w,'kinetic energy (aJ)':.16*V,'wavelength at fourfold voltage (Å)':w/2,'voltage for one third the wavelength (V)':9*V}];
  });
  P(6,'Atoms','Hydrogen spectrum',k=>{
    const n=k+1,E=13.6*(.25-1/n**2);
    return [`Hydrogen in level n = ${n} emits a photon and reaches n = 2. Use Eₙ = −13.6/n² eV, r₁ = 0.053 nm and hc = 1240 eV nm.`,
      'Subtract the final energy from the initial energy to get the photon energy. Use λ = hc/E and Bohr radius rₙ = n²r₁. Ionisation raises the electron to zero energy.',
      {'photon energy (eV)':E,'wavelength (nm)':1240/E,'initial radius (nm)':.053*n*n,'initial ionisation energy (eV)':13.6/n**2,'initial to final radius ratio':n*n/4}];
  });
  P(6,'Nuclei','Binding energy',k=>{
    const A=4*k,d=.008*k*4+.001;
    return [`A hypothetical nucleus of mass number ${A} has a mass defect of ${(d).toFixed(3)} u relative to its free nucleons. Use 1 u c² = 931.5 MeV and 1 MeV = 1.60 × 10⁻¹³ J.`,
      'B = Δmc² is the energy required for complete separation. Divide B by mass number to obtain the mean per nucleon. Convert MeV to joules before multiplying by the number of nuclei.',
      {'total binding (MeV)':931.5*d,'mean per nucleon (MeV)':931.5*d/A,'binding per nucleus (pJ)':.16*931.5*d,'energy to separate 10⁹ such nuclei (J)':.00016*931.5*d,'mass defect per nucleon (u)':d/A}];
  });
  P(6,'Electronic devices','Diode and resistor',k=>{
    const V=k+2,I=(V-.7)/2;
    return [`A forward-biased silicon diode with constant 0.70 V drop is in series with 2 kΩ across ${V} V. Assume steady current for 5 s.`,
      'Subtract diode drop before applying Ohm’s law. Each component dissipates its voltage times the series current. Multiply current by time for charge.',
      {'current (mA)':I,'resistor power (mW)':2*I*I,'diode power (mW)':.7*I,'charge (mC)':5*I,'energy drawn (mJ)':5*V*I}];
  });
  P(6,'Electronic devices','Zener regulation',k=>{
    const V=7+k,I=2*(V-5),z=I-5;
    return [`An ideal 5 V Zener regulates a 1 kΩ load. The input is ${V} V through a 500 Ω series resistance. Assume breakdown and neglect the knee current.`,
      'The load draws 5 mA. Input current = (Vin − 5)/500 A. The remainder passes through the Zener. At the minimum sustainable load resistance all current goes to the load.',
      {'source current (mA)':I,'Zener current (mA)':z,'Zener dissipation (mW)':5*z,'series resistor power (mW)':I*(V-5),'minimum regulated load (Ω)':5000/I}];
  });
  P(6,'Ray optics','Spherical mirror',k=>{
    const u=k+5,f=30,v=u*f/(f-u);
    return [`A 2 cm object is ${u} cm in front of a concave mirror of radius 60 cm. It then moves 1 cm towards the mirror. Use image distance magnitudes.`,
      'The object stays inside the focus (30 cm). The virtual image distance is uf/(f − u). Magnification = v/u. Subtract the two virtual image distances to obtain the shift.',
      {'initial virtual distance (cm)':v,'initial image height (cm)':2*v/u,'initial object-image separation (cm)':u+v,'new image distance (cm)':(u-1)*f/(f-u+1),'image shift (cm)':v-(u-1)*f/(f-u+1)}];
  });
  // Physical chemistry
  C(1,'Stoichiometry','Hydrated salts',k=>{
    const n=k/100;
    return [`A sample of an ideal hydrate X·5H₂O contains ${(9*n*10).toFixed(2)} g of water. The anhydrous salt X has molar mass 160 g/mol. The entire sample dissolves to give 250 mL of solution. Take M(H₂O) = 18 g/mol.`,
      'Each mole of hydrate has 90 g of water. The anhydrous mass is 160n and molarity of X is n/0.25. Count five waters per formula unit.',
      {'amount of X (mol)':n,'anhydrous mass (g)':160*n,'hydrate mass (g)':250*n,'molarity of X (mol/L)':4*n,'amount of water (mol)':5*n}];
  });
  C(1,'Stoichiometry','Limiting reagent',k=>{
    const n=k/10,b=n+.2;
    return [`For the ideal reaction 2A + 3B → 2C, ${(2*n).toFixed(1)} mol A and ${(3*b).toFixed(1)} mol B are supplied. The actual amount of C obtained is 80% of the theoretical yield. M(C) = 50 g/mol.`,
      'Divide each initial amount by its stoichiometric coefficient. A limits the reaction, so the theoretical yield is the initial amount of A. Multiply by 0.80 for recovered C.',
      {'maximum extent (mol)':n,'theoretical C (mol)':2*n,'actual mass of C (g)':80*n,'B required for complete reaction of A (mol)':3*n,'yield shortfall (g)':20*n}];
  });
  C(1,'Stoichiometry','Composition of a mixture',k=>{
    const a=k/25,b=1-a;
    return [`A 1 mol mixture of He and Ne has mass ${(4*a+20*b).toFixed(1)} g. Use molar masses 4 and 20 g/mol. The total pressure is 2 bar. Assume ideal behaviour.`,
      'If x is the He mole fraction, 4x + 20(1 − x) is the mixture mass. Each partial pressure equals its mole fraction times the total.',
      {'He mole fraction':a,'Ne mole fraction':b,'partial pressure of Ne (bar)':2*b,'mass of helium (g)':4*a,'helium mass (%)':400*a/(4*a+20*b)}];
  });
  C(1,'Atomic structure','Hydrogen-like orbitals',k=>{
    const n=k+1,l=k%3+1;
    return [`A one-electron ion He⁺ is in a state with principal quantum number ${n} and azimuthal quantum number ${l}. Use E = −13.6Z²/n² eV. For capacity, count all spin states in the specified shell or subshell.`,
      'Radial nodes = n − ℓ − 1, total nodes = n − 1. A shell holds 2n² electrons and the subshell holds 2(2ℓ + 1). The ion has Z = 2.',
      {'radial nodes':n-l-1,'total nodes':n-1,'shell capacity':2*n*n,'subshell capacity':4*l+2,'ionisation energy (eV)':54.4/n**2}];
  });
  C(1,'Atomic structure','Photon accounting',k=>{
    const w=200+20*k,E=1.988e-16/w;
    return [`A pulse of light of wavelength ${w} nm carries ${k} mJ. Use hc = 1.988 × 10⁻²⁵ J m, c = 3 × 10⁸ m/s and Nₐ = 6.02 × 10²³ mol⁻¹.`,
      'Photon energy = hc/λ. Divide pulse energy by photon energy for the photon count. Multiply single photon energy by Nₐ for the molar value. Wavenumber uses λ in cm.',
      {'frequency (THz)':3e5/w,'energy per photon (aJ)':E*1e18,'photon count in units of 10¹⁵':k*1e-18/E,'molar energy (kJ/mol)':E*6.02e20,'wavenumber (cm⁻¹)':1e7/w}];
  });
  C(1,'Stoichiometry','Carbonate purity',k=>{
    const m=k+5,n=.008*m;
    return [`A ${m} g limestone specimen is 80% CaCO₃ by mass. In the theoretical change CaCO₃ → CaO + CO₂, assume complete conversion and inert residue. Use molar masses 100, 56 and 44 g/mol and gas molar volume 22.4 L/mol.`,
      'Carbonate moles = 0.80m/100. Equal moles of oxide and gas result. Residue is oxide plus the nonvolatile impurity.',
      {'amount of CO₂ (mol)':n,'mass of oxide (g)':56*n,'gas volume (L)':22.4*n,'mass remaining (g)':m-44*n,'inert mass (g)':.2*m}];
  });
  C(2,'Chemical thermodynamics','Internal energy',k=>{
    const n=k/5,H=-80*n,T=300;
    return [`At 300 K the hypothetical reaction A(g) + 2B(g) → C(g) has ΔH = −80 kJ per mole of C. It forms ${n} mol C at constant pressure. Use R = 8.314 J/(mol K) and ideal gases. Assume only pressure-volume work.`,
      'Δn(gas) = −2n. At fixed temperature ΔU = ΔH − ΔnRT. Heat at fixed pressure equals ΔH. Work on the gas = −ΔnRT.',
      {'heat released (kJ)':-H,'work on gas (kJ)':2*n*8.314*T/1000,'magnitude of ΔU (kJ)':-H-2*n*8.314*T/1000,'decrease in gas amount (mol)':2*n,'amount of B consumed (mol)':2*n}];
  });
  C(2,'Chemical thermodynamics','Gibbs energy',k=>{
    const H=40+k,T=300;
    return [`A reaction has standard enthalpy +${H} kJ/mol and standard entropy +100 J/(mol K), both temperature independent. Compare 300 K and 700 K. Use R = 8.314 J/(mol K).`,
      'Convert ΔS to 0.1 kJ/(mol K) in ΔG° = ΔH° − TΔS°. The sign changes at ΔH°/ΔS°. The maximum non-expansion work delivered at fixed T and P is −ΔG° for standard conditions. Use ln K = −ΔG°/(RT) and subtract the two logarithms for the log of a ratio.',
      {'crossover temperature (K)':H*10,'ΔG° at 300 K (kJ/mol)':H-30,'maximum non-expansion work delivered per mole under standard conditions at 700 K (kJ/mol)':70-H,'ln K at 300 K':-(H-30)*1000/(8.314*T),'ln(K at 700 K / K at 300 K)':H*1000/8.314*(1/T-1/700)}];
  });
  C(2,'Chemical thermodynamics','Calorimetry',k=>{
    const d=k/5,Q=4.2*d;
    return [`A rigid bomb calorimeter with total heat capacity 4.20 kJ/K warms by ${d} K after 0.050 mol of a model substance reacts. The gas amount decreases by 1 mol per mole reacted. Use 300 K and R = 8.314 J/(mol K) for the enthalpy correction. Neglect heat loss.`,
      'At constant volume the sample loses CΔT. Divide by 0.050 for molar ΔU, then use ΔH = ΔU + ΔnRT. The enthalpy change is more negative by 2.4942 kJ/mol.',
      {'heat absorbed by apparatus (kJ)':Q,'reaction ΔU (kJ/mol)':-20*Q,'reaction ΔH (kJ/mol)':-20*Q-2.4942,'heat released by 2 mol at fixed volume (kJ)':40*Q,'rise for 0.1 mol (K)':2*d}];
  });
  C(2,'Equilibrium','Gas dissociation',k=>{
    const a=k/25,P=2;
    return [`One mole of A₂(g) dissociates by ${4*k}% into A(g) at a final pressure of 2 bar. The standard pressure is 1 bar. Treat both gases as ideal.`,
      'For extent α, A₂ remaining is 1 − α, A formed is 2α, and total is 1 + α. Compute partial pressures as xP. The dimensionless Kp is (pA/p°)²/(pA₂/p°).',
      {'total amount (mol)':1+a,'mole fraction of A':2*a/(1+a),'A₂ partial pressure (bar)':P*(1-a)/(1+a),'A partial pressure (bar)':4*a/(1+a),'Kp':8*a*a/(1-a*a)}];
  });
  C(2,'Equilibrium','Buffer response',k=>{
    const a=k+4,b=24-k;
    return [`A buffer contains ${a} mmol HA and ${b} mmol A⁻, with pKₐ = 5.00. A strong acid supplies 2.00 mmol H⁺. Treat concentrations as ideal and neglect dilution. Use the buffer approximation.`,
      'The added acid converts 2 mmol A⁻ into HA. Use pH = pKₐ + log₁₀(base/acid) with the two sets of amounts.',
      {'initial pH':5+log10(b/a),'final pH':5+log10((b-2)/(a+2)),'final A⁻ amount (mmol)':b-2,'final base to acid ratio':(b-2)/(a+2),'pH decrease':log10(b/a*(a+2)/(b-2))}];
  });
  C(2,'Equilibrium','Solubility product',k=>{
    const s=k*1e-5,K=4*s**3;
    return [`The solubility of ionic MX₂ in pure water is ${k} × 10⁻⁵ mol/L. Its molar mass is 120 g/mol. Compare with dissolution in 0.10 M NaX using the common-ion approximation. Ignore hydrolysis.`,
      'MX₂ gives s of M²⁺ and 2s of X⁻, hence Ksp = 4s³. With excess X⁻, solubility ≈ Ksp/(0.1)². Convert mol/L to mg/L by multiplying by 120000.',
      {'pure-water X⁻ concentration (μM)':2*s*1e6,'Ksp in units of 10⁻¹⁵':K*1e15,'solubility in NaX (nM)':K*1e11,'pure-water solubility (mg/L)':120000*s,'mass soluble in 250 mL pure water (mg)':30000*s}];
  });
  C(2,'Equilibrium','Acid-base balance',k=>{
    const b=k+2,a=25,n=a-b,H=n/150;
    return [`Ideal aqueous solutions with 25 mmol of a strong monoprotic acid and ${b} mmol of a strong monobasic alkali are mixed to 150 mL at 25 °C. Use pK(w) = 14 for water.`,
      'Subtract base equivalents from acid equivalents. Residual mmol divided by mL gives molarity. Apply pH = −log₁₀[H⁺] and pOH = 14 − pH. Tenfold dilution raises pH by one.',
      {'excess acid (mmol)':n,'hydrogen ion concentration (M)':H,'pH':-log10(H),'pOH':14+log10(H),'pH after tenfold dilution':1-log10(H)}];
  });
  C(2,'Equilibrium','Reaction quotient',k=>{
    const a=k/10,x=a/2;
    return [`For A + B ⇌ C in a 1 L vessel, initial amounts are ${a} mol A, ${(2*a).toFixed(1)} mol B and no C. Half the initial A reacts before equilibrium. Use concentrations in mol/L.`,
      'For initial amount a of A, equilibrium amounts are a/2, 3a/2 and a/2. Thus Kc = [C]/([A][B]). Reversing a reaction inverts Kc.',
      {'equilibrium B (mol/L)':3*x,'total amount (mol)':5*x,'forward Kc (L/mol)':1/(3*x),'reverse Kc (mol/L)':3*x,'C formed (mol)':x}];
  });
  C(3,'Solutions','Colligative properties',k=>{
    const n=k/100,m=n/.2;
    return [`A nonvolatile solute of molar mass 120 g/mol has mass ${(k*1.2).toFixed(1)} g in 200 g water. It dissociates into two ions to the extent of 50%. Use Kf = 1.86 and Kb = 0.52 K kg/mol. Assume ideal dilution.`,
      'Molality m = (mass/120)/0.200. The van ’t Hoff factor is 1 + 0.5 = 1.5. Multiply m by i and the respective constant to find each change.',
      {'formula molality (mol/kg)':m,'particle molality (mol/kg)':1.5*m,'freezing depression (K)':1.86*1.5*m,'boiling elevation (K)':.52*1.5*m,'undissociated amount (mol)':n/2}];
  });
  C(3,'Solutions','Vapour composition',k=>{
    const x=k/25,P=60*x+20;
    return [`An ideal liquid contains ${4*k} mol% A and the balance B. Pure vapour pressures are 80 and 20 kPa respectively. The vapour is at equilibrium with the liquid.`,
      'Raoult’s law gives pA = 80xA and pB = 20(1 − xA). Dalton’s law gives vapour fraction yA = pA/(pA + pB).',
      {'partial pressure of A (kPa)':80*x,'partial pressure of B (kPa)':20*(1-x),'total pressure (kPa)':P,'vapour mole fraction of A':80*x/P,'enrichment yA/xA':80/P}];
  });
  C(3,'Solutions','Osmosis',k=>{
    const n=k/1000,T=300,P=n*8.314*T/.5;
    return [`A dilute solution of a non-electrolyte contains ${k} mmol in 500 mL at 300 K. Its molar mass is 180 g/mol. R = 8.314 L kPa/(mol K). Compare with dilution to 2 L at 330 K.`,
      'Use πV = nRT. Pressure scales as T/V on dilution. Mass = nM.',
      {'initial concentration (M)':2*n,'solute mass (g)':180*n,'initial osmotic pressure (kPa)':P,'final pressure (kPa)':P*1.1/4,'pressure decrease (kPa)':P*(1-1.1/4)}];
  });
  C(3,'Electrochemistry','Nernst equation',k=>{
    const Q=k*k,E=1.10-.0592/2*log10(Q);
    return [`A galvanic cell with E° = 1.10 V transfers two electrons per reaction. At 298 K its reaction quotient is ${Q}. Use F = 96500 C/mol and 2.303RT/F = 0.0592 V.`,
      'E = E° − (0.0592/n) log₁₀Q. ΔG = −nFE. The reverse reaction changes the sign of E. Positive work delivered equals −ΔG.',
      {'cell potential (V)':E,'fall from standard (mV)':1000*(1.1-E),'ΔG (kJ/mol)':-193*E,'work delivered for 0.1 mol (kJ)':19.3*E,'reverse potential (V)':-E}];
  });
  C(3,'Electrochemistry','Faraday balance',k=>{
    const Q=k*965,n=Q/96500;
    return [`A current of ${k} A flows for 965 s through two ideal electrolytic cells in series. M²⁺ and X³⁺ are reduced to neutral metals of molar masses 64 and 27 g/mol. Use F = 96500 C/mol and 100% current efficiency.`,
      'Both cells pass It coulombs, or It/F moles of electrons. Divide by 2 or 3 for moles deposited, then multiply by molar mass.',
      {'charge through one cell (C)':Q,'electron amount per cell (mol)':n,'mass of M (g)':32*n,'mass of X (g)':9*n,'combined mass (g)':41*n}];
  });
  C(3,'Electrochemistry','Conductance',k=>{
    const R=k*25,G=1/R,K=1.5*G;
    return [`A conductivity cell with constant 1.5 cm⁻¹ measures ${R} Ω for a 0.050 M weak electrolyte. The limiting molar conductivity is 1000 S cm²/mol. Assume α = Λ/Λ°.`,
      'G = 1/R, κ = G × cell constant and Λ = 1000κ/c for c in mol/L. Divide Λ by its limiting value to estimate dissociation.',
      {'conductance (mS)':1000*G,'conductivity (mS/cm)':1000*K,'molar conductivity (S cm²/mol)':20000*K,'dissociation (%)':2000*K,'resistivity (Ω cm)':1/K}];
  });
  C(3,'Kinetics','First-order decay',k=>{
    const h=k+2,t=30,x=log(2)/h,a=.8*Math.exp(-x*t);
    return [`A first-order process starts at 0.800 mol/L and has half-life ${h} min. Consider the first 30 min.`,
      'k = ln 2/t½. The remaining concentration is 0.8 exp(−30k). Rate = k[A]. Reaching 12.5% remaining takes exactly three half-lives.',
      {'rate constant (min⁻¹)':x,'remaining concentration (mol/L)':a,'conversion (%)':100*(1-a/.8),'final rate (mol/L/min)':x*a,'time to 87.5% conversion (min)':3*h}];
  });
  C(3,'Kinetics','Zero-order kinetics',k=>{
    const a=k/10,x=.005;
    return [`A zero-order reaction has initial concentration ${a} M and a disappearance rate of 0.005 M/s. Assume this law holds to exhaustion. Consider a 2 L vessel.`,
      'For zero order [A] = a − kt. Half-life is a/(2k), and 90% conversion requires 0.9a/k. Multiply concentration by volume to get amount.',
      {'half-life (s)':a/(2*x),'time for 90% conversion (s)':.9*a/x,'concentration at 20 s (M)':a-.1,'initial moles':2*a,'time to exhaustion (s)':a/x}];
  });
  C(3,'Kinetics','Arrhenius analysis',k=>{
    const ratio=k+1,E=8.314*3300*log(ratio);
    return [`A first-order rate constant at 300 K is 0.020 s⁻¹. At 330 K it is ${ratio} times larger. Assume constant activation energy and frequency factor. Use R = 8.314 J/(mol K).`,
      'ln(k₂/k₁) = (Eₐ/R)(1/300 − 1/330). The reciprocal temperature difference is 1/3300. At 330 K use t½ = ln 2/k₂ and t₉₀ = ln 10/k₂.',
      {'activation energy (kJ/mol)':E/1000,'Eₐ/R (K)':E/8.314,'new rate constant (s⁻¹)':.02*ratio,'new half-life (s)':log(2)/(.02*ratio),'new time to 90% conversion (s)':log(10)/(.02*ratio)}];
  });
  C(4,'Coordination compounds','Ions and ligand counts',k=>{
    const n=k/100;
    return [`A solution contains ${k*10} mmol of [Co(NH₃)₅Cl]Cl₂ in 500 mL. Assume complete dissociation of the salt without displacement of coordinated ligands. A free chloride ion gives one formula unit of AgCl (143.5 g/mol).`,
      'One formula unit yields a complex dication and two free chlorides. Five ammines and one chloride remain bound. Divide the amount by 0.5 L for molarity.',
      {'free chloride concentration (M)':4*n,'amount of complex ions (mol)':n,'total ion concentration (M)':6*n,'expected AgCl mass (g)':287*n,'amount of bound ammonia (mol)':5*n}];
  });
  C(4,'d and f block','Magnetic moment',k=>{
    const n=k%4+1,f=k+3;
    return [`A sample contains ${f} mmol of identical octahedral complexes. Each ion has a d${n} configuration with all spins parallel in the high-spin state. Use spin-only moments and Nₐ = 6.02 × 10²³ mol⁻¹.`,
      'For high-spin d¹ through d⁴ each d electron is unpaired. μ = √[n(n+2)] BM. Each full spin-parallel set has S = n/2. Multiply by the number of ions for the electron count.',
      {'spin-only moment per ion (BM)':r(n*(n+2)),'spin quantum number per ion':n/2,'number of ions in units of 10²⁰':6.02*f,'unpaired electrons in units of 10²⁰':6.02*f*n,'squared moment in BM²':n*(n+2)}];
  });
  C(5,'Hydrocarbons','Unsaturation and composition',k=>{
    const n=k+2,m=14*n-2;
    return [`A straight-chain hydrocarbon containing ${n} carbon atoms has exactly one triple bond and no other multiple bond. Consider complete combustion of one mole. Use atomic masses C = 12 and H = 1.`,
      'An acyclic monoalkyne is CₙH₂ₙ₋₂. Each C–C link contributes one σ bond. Add all C–H bonds for total σ bonds. Oxygen requirement is n + (2n−2)/4 moles.',
      {'molar mass (g/mol)':m,'total σ bonds per molecule':3*n-3,'water formed (mol)':n-1,'oxygen consumed (mol)':1.5*n-.5,'carbon mass (%)':1200*n/m}];
  });
  C(5,'Organic principles','Elemental analysis',k=>{
    const x=k/100,y=(k+5)/100,m=12*x+2*y;
    return [`A hydrocarbon mixture gives ${(44*x).toFixed(2)} g CO₂ and ${(18*y).toFixed(2)} g H₂O on complete combustion. These are the only products. Use atomic masses C = 12, H = 1 and O = 16.`,
      'n(C) = mass of CO₂/44. n(H) = twice the amount of water. The original hydrocarbon mass equals the sum of carbon and hydrogen masses. Balance oxygen atoms to obtain O₂.',
      {'sample mass (g)':m,'carbon content (%)':1200*x/m,'hydrogen amount in mol of atoms':2*y,'oxygen consumed (mol)':x+y/2,'atomic H to C ratio':2*y/x}];
  });
  C(6,'Biomolecules','Peptide bonds',k=>{
    const n=k+3;
    return [`A neutral linear peptide consists of ${n} glycine residues. One free glycine has molar mass 75 g/mol and contains two C, five H, two O and one N. Assume only backbone peptide bonds and no terminal modifications.`,
      'Forming a chain of n units eliminates n − 1 waters. Its molar mass is 75n − 18(n − 1). Subtract two H and one O per link.',
      {'molar mass (g/mol)':57*n+18,'number of hydrogen atoms':3*n+2,'number of oxygen atoms':n+1,'number of peptide bonds':n-1,'nitrogen mass (%)':1400*n/(57*n+18)}];
  });
  C(6,'Oxygen compounds','Ester accounting',k=>{
    const n=k/20,f=.6*n;
    return [`Equimolar ethanoic acid and ethanol, ${n} mol each, reach equilibrium with 60% of the acid converted to ethyl ethanoate. Initially no water or ester is present. Use molar masses 60, 46, 88 and 18 g/mol for acid, alcohol, ester and water.`,
      'The reaction consumes one mole each of acid and alcohol per mole of ester and water formed. The unreacted share of each initial amount is 40%. Multiply by the corresponding molar mass.',
      {'ester mass (g)':88*f,'water mass (g)':18*f,'remaining acid mass (g)':24*n,'remaining alcohol mass (g)':18.4*n,'total product amount (mol)':2*f}];
  });
  const B=(...a)=>add(2,...a), Z=(...a)=>add(3,...a);
  B(3,'Cell division','Meiotic accounting',k=>{
    const n=k+3;
    return [`A diploid plant has 2n = ${2*n}. A pollen mother cell completes normal meiosis. Count chromosomes by centromeres and count double-stranded DNA molecules after replication but before any chromatid separation in the indicated metaphases.`,
      'S phase doubles DNA content, not chromosome count. Paired homologues give n bivalents. After meiosis I each cell has n chromosomes with two chromatids each. Four haploid cells result.',
      {'bivalents at metaphase I':n,'DNA molecules at metaphase I':4*n,'chromosomes per metaphase II cell':n,'chromatids per metaphase II cell':2*n,'chromosomes across all four microspores':4*n}];
  });
  B(4,'Photosynthesis','Calvin cycle budget',k=>[
    `A C₃ leaf makes the equivalent of ${k} hexose molecules by the Calvin cycle. Ignore photorespiration and use the standard cycle stoichiometry. Count total molecular events including repeated use of regenerated acceptor.`,
    'Six carboxylations produce twelve 3-carbon acids per hexose. Reduction consumes 12 ATP and 12 NADPH, and regeneration costs a further 6 ATP. Two net triose phosphates provide a hexose.',
    {'CO₂ molecules fixed':6*k,'total ATP consumed':18*k,'NADPH consumed':12*k,'net triose phosphates':2*k,'ATP used in regeneration':6*k}]);
  B(5,'Molecular inheritance','DNA composition',k=>{
    const N=100*k,A=2*k*k;
    return [`A linear DNA duplex has ${N} base pairs. Adenine comprises ${k}% of all nucleotides across both strands. Assume canonical pairing, no nicks and 0.34 nm per base pair.`,
      'There are 2N nucleotides. Each A marks one AT pair and all other pairs are GC. Sum two hydrogen bonds per AT and three per GC. Each strand contains N − 1 backbone links.',
      {'AT pairs':A,'guanine bases':N-A,'hydrogen bonds':3*N-A,'phosphodiester bonds':2*N-2,'length (nm)':.34*N}];
  });
  B(5,'Inheritance','Independent assortment',k=>{
    const N=16*k;
    return [`In AaBb × AaBb, both genes show complete dominance and assort independently. Among ${N} offspring, calculate expected counts. Assume equal survival and no epistasis.`,
      'Each locus has a 1:2:1 genotype ratio. Multiply independent probabilities. The dominant phenotype at each locus has probability 3/4. Exactly one heterozygous locus has probability 1/2.',
      {'both dominant phenotypes':9*k,'double homozygous recessives':k,'double heterozygotes':4*k,'exactly one heterozygous locus':8*k,'dominant A phenotype and bb':3*k}];
  });
  B(6,'Ecosystem','Energy budget',k=>{
    const G=k*1000,N=G*.6;
    return [`A grassland fixes ${G} kJ/m²/year in gross production and producers respire 40% of that amount. Model successive transfers as exactly 10% of net production at the preceding level.`,
      'Net primary production equals gross fixation minus producer respiration. Multiply by 0.1 once per transfer. For an area total multiply the per-square-metre value by the area.',
      {'producer respiration per m² per year (kJ)':.4*G,'primary consumer production per m² per year (kJ)':.1*N,'secondary consumer production per m² per year (kJ)':.01*N,'tertiary consumer production per m² per year (kJ)':.001*N,'net primary production on 2 m² per year (kJ)':2*N}];
  });
  B(6,'Organisms and populations','Population balance',k=>{
    const N=500+10*k,b=5*k,d=k+3,i=2*k,e=k,gain=b+i-d-e;
    return [`A reserve starts with ${N} deer on 10 km². In one year it records ${b} births, ${d} deaths, ${i} immigrants and ${e} emigrants. Assume a complete census.`,
      'Natural increase = births − deaths. Add net immigration to get the change in size. Divide by initial size for proportional growth and by area for density.',
      {'natural increase':b-d,'net immigration':i-e,'final population':N+gain,'annual increase (%)':100*gain/N,'final density (per km²)':(N+gain)/10}];
  });
  Z(2,'Circulation','Cardiac output',k=>{
    const hr=60+k,v=70+k;
    return [`In a physiology model the end-diastolic volume is ${v+50} mL and end-systolic volume is 50 mL. Heart rate stays at ${hr} beats/min. Use a single ventricle for output.`,
      'Stroke volume is EDV minus ESV. Ejection fraction is stroke volume divided by EDV. Output per minute = heart rate times stroke volume. One cycle takes 60/heart rate seconds.',
      {'stroke volume (mL)':v,'cardiac output (L/min)':v*hr/1000,'cycle time (s)':60/hr,'ejection fraction (%)':100*v/(v+50),'volume pumped in 10 min (L)':v*hr/100}];
  });
  Z(2,'Breathing','Ventilation',k=>{
    const v=400+10*k,f=10+k;
    return [`A respiratory model has tidal volume ${v} mL, anatomical dead space 150 mL and rate ${f} breaths per minute. Inspiratory and expiratory reserves are 2500 mL and 1000 mL.`,
      'Minute ventilation = tidal volume × rate. For the alveolar component subtract dead space before multiplying. Vital capacity = IRV + TV + ERV.',
      {'minute ventilation (L/min)':v*f/1000,'alveolar ventilation (L/min)':(v-150)*f/1000,'dead space ventilation (L/min)':.15*f,'inspiratory capacity (mL)':v+2500,'vital capacity (mL)':v+3500}];
  });
  Z(5,'Evolution','Allele frequency',k=>{
    const q=k/25,a=1-q;
    return [`A population of 2500 diploid animals is in Hardy–Weinberg equilibrium. Exactly ${4*k*k} show an autosomal recessive phenotype with complete penetrance. Assume only two alleles.`,
      'Recessive phenotype frequency = q². Take its positive square root and set p = 1 − q. Expected genotype frequencies are p², 2pq and q². There are 5000 allele copies.',
      {'recessive allele frequency':q,'heterozygote count':5000*q*a,'homozygous dominant count':2500*a*a,'dominant phenotype count':2500*(1-q*q),'recessive allele copies':5000*q}];
  });
};
