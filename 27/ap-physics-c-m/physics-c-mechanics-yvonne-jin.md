# AP Physics C: Mechanics — Units 1–3 Revision

## Three Core Models Across Units 1–3

### First identify what the problem asks

| Model | Common clues | Main relationship |
| --- | --- | --- |
| **Kinematics** | Position, velocity, acceleration, or motion graphs are given. The cause of motion is not requested. | $v=dx/dt$, $a=dv/dt$. Integrate to find changes. |
| **Dynamics** | Forces, contact, strings, or friction are given. Acceleration or a force is requested. | Draw a free-body diagram (FBD), then use $\sum\vec F=m\vec a$. |
| **Energy** | Initial and final states are compared. Force may vary with position. The full acceleration history is unnecessary. | $W_{\mathrm{net}}=\Delta K$ or $K_i+U_i+W_{\mathrm{nc}}=K_f+U_f$. |

### State these four things before calculating

1. The object or system.
2. The positive direction.
3. The initial and final states.
4. Whether the requested quantity is a vector or a magnitude.

Signs in kinematics follow the coordinate choice. Energy is a scalar. Forces need directions.

### Where calculus appears in AP C mechanics

$$
v_x=\frac{dx}{dt},\qquad
a_x=\frac{dv_x}{dt}=\frac{d^2x}{dt^2}.
$$

$$
\Delta x=\int_{t_i}^{t_f}v_x\,dt,\qquad
\Delta v_x=\int_{t_i}^{t_f}a_x\,dt.
$$

Work follows the same pattern: $W=\int\vec F\cdot d\vec r$. Derivatives give graph slopes. Integrals give signed area or accumulated change.

## Unit 1 · Kinematics

### 1.1 Scalars, Vectors, Position, and Displacement

Scalars have magnitude only, such as mass, time, distance, speed, and energy. Vectors have magnitude and direction, such as position, displacement, velocity, acceleration, and force. Equal magnitudes do not make two vectors equal if their directions differ.

After choosing $+x$ in one-dimensional motion, quantities to the right or upward may be positive and those in the opposite direction negative. Displacement is the change in position, $\Delta x=x_f-x_i$. Distance is path length and is never negative. Average velocity uses displacement. Average speed uses distance.

Two-dimensional vectors are added and subtracted by components:

$$
\vec A=A_x\hat\imath+A_y\hat\jmath,\qquad
A_x=A\cos\theta,\qquad A_y=A\sin\theta,
$$

$$
\lvert\vec A\rvert=\sqrt{A_x^2+A_y^2}.
$$

Be explicit about the axis from which angle $\theta$ is measured. The component formulas above measure $\theta$ from $+x$. Vector subtraction is $\vec A-\vec B=\vec A+(-\vec B)$, or component-by-component subtraction.

**Two easily confused terms.** Speed is $\lvert\vec v\rvert$ and has no direction. Velocity is a vector. An object can have constant speed and changing velocity, as in uniform circular motion. An object can also have positive position while moving in the negative direction.

### 1.2 Velocity, Acceleration, and Calculus

- **Average velocity:** $\vec v_{\mathrm{avg}}=\Delta\vec r/\Delta t$.
- **Instantaneous velocity:** $\displaystyle\vec v=\lim_{\Delta t\to0}\frac{\Delta\vec r}{\Delta t}=\frac{d\vec r}{dt}$.
- **Acceleration:** $\vec a=d\vec v/dt$.

The relationship between acceleration and velocity determines whether speed increases or decreases. An acceleration component in the same direction as velocity increases speed. An opposite component decreases speed. Acceleration can result from a change in speed, direction, or both.

For a position function $x(t)$, differentiate to find velocity and acceleration. If acceleration is known, integrate to find the change in velocity, then integrate again to find displacement. Initial conditions determine the integration constants.

#### Example 1 · Read velocity and acceleration from position

A particle has position $x(t)=2t^3-9t^2+12t$ in SI units. Find $v(t)$ and $a(t)$, and determine when the velocity is zero.

$$
\begin{aligned}
v(t)&=6t^2-18t+12=6(t-1)(t-2),\\
a(t)&=12t-18.
\end{aligned}
$$

Thus $v=0$ at $t=1\,\mathrm{s}$ and $t=2\,\mathrm{s}$. To determine whether the particle reverses direction, check the sign of $v$ on both sides of each zero. Zero instantaneous velocity alone does not establish a reversal.

### 1.3 Three Motion Graphs

| Graph | Slope | Signed area |
| --- | --- | --- |
| $x$ vs. $t$ | $v=dx/dt$ | Area is not normally used directly. Curvature reflects changing slope. |
| $v$ vs. $t$ | $a=dv/dt$ | $\Delta x=\int v\,dt$ |
| $a$ vs. $t$ | $da/dt$ (jerk, usually not required here) | $\Delta v=\int a\,dt$ |

![Position versus time and velocity versus time, with the area representing displacement shaded](markdown-assets/kinematics-graphs.svg)

Read the vertical quantity first, then the slope, then the area. A $v$–$t$ graph indicates a reversal only if velocity changes sign at $v=0$. Area above the axis is positive and area below is negative. Maximum speed is the largest $\lvert v\rvert$, which need not be the highest positive point.

#### Example 2 · Use graph slope and area

A $v$–$t$ graph rises linearly from $1$ to $5\,\mathrm{m/s}$ between $0$ and $2\,\mathrm{s}$. The acceleration is its slope, $(5-1)/2=2\,\mathrm{m/s^2}$. The displacement is the trapezoid area, $[(1+5)/2]\times2=6\,\mathrm m$.

If it then falls linearly from $5$ to $-1\,\mathrm{m/s}$ between $2$ and $4\,\mathrm s$, the second displacement is $4\,\mathrm m$ and total displacement is $10\,\mathrm m$. Split the integral at $v=0$ to find total distance.

### 1.4 Constant-Acceleration Motion

For constant $a$, integrate $a=dv/dt$:

$$
v=v_0+at.
$$

Integrating again using $v=dx/dt$ gives

$$
x-x_0=v_0t+\frac12at^2.
$$

Eliminating $t$ gives

$$
v^2=v_0^2+2a(x-x_0).
$$

These three equations apply directly only when acceleration is constant over the interval. Choose the positive direction first. A result $v<0$ means velocity points in the negative direction. Do not substitute speed where signed velocity is required.

#### Example 3 · Vertical launch

A ball is launched upward from the ground at $v_0=20\,\mathrm{m/s}$. Take upward as positive and $g=10\,\mathrm{m/s^2}$. At the highest point $v=0$, so $v^2=v_0^2-2g\Delta y$ gives $\Delta y=20\,\mathrm m$. The time to the top is $t=v_0/g=2\,\mathrm s$. Acceleration at the top is still $-g$.

### 1.5 Projectile Motion

Ignoring air resistance, horizontal and vertical motion are independent but share the same time $t$. Choose horizontal $+x$ to the right and vertical $+y$ upward:

$$
\begin{aligned}
a_x&=0,& x&=x_0+(v_0\cos\theta)t,\\
a_y&=-g,& y&=y_0+(v_0\sin\theta)t-\frac12gt^2.
\end{aligned}
$$

1. Resolve the initial velocity: $v_{0x}=v_0\cos\theta$, $v_{0y}=v_0\sin\theta$.
2. Use vertical motion to find time, for example by solving the height equation $y(t)$.
3. Substitute the same time into the horizontal equation to find horizontal displacement.
4. For the landing velocity, find $v_x=v_{0x}$ and $v_y=v_{0y}-gt$, then combine components.

The formulas $T=2v_0\sin\theta/g$ and $R=v_0^2\sin(2\theta)/g$ require launch and landing at the same height. For different heights, return to the component equations.

### 1.6 Drag and Differential Equations

Drag points opposite the object's velocity relative to the air. Choose a positive direction before writing signed forces. With downward positive and linear drag of magnitude $bv$ for downward motion,

$$
m\frac{dv}{dt}=mg-bv.
$$

At terminal speed, $dv/dt=0$, so $v_T=mg/b$. For an object released from rest, the solution is

$$
v(t)=v_T(1-e^{-t/\tau}),\qquad \tau=m/b.
$$

For initial velocity $v_0$, $v(t)=v_T+(v_0-v_T)e^{-t/\tau}$. Terminal speed is independent of initial velocity, though the time to approach terminal speed depends on the initial state. With quadratic drag $cv^2$, downward terminal speed is $v_T=\sqrt{mg/c}$.

An $a$–$t$ graph for release from rest shows drag progressively balancing gravity. Acceleration begins large and approaches zero while the $v$–$t$ curve flattens. If an AP FRQ asks only for a differential equation, state the positive direction and forces, then apply Newton's second law. Stop at the requested equation.

#### Unit 1 checklist

- Are units consistent?
- Does velocity include direction?
- Are graph areas signed?
- Do horizontal and vertical projectile components use the same time?
- Have you incorrectly set acceleration at the top of a trajectory to zero?
- Does the constant-acceleration equation apply?

## Unit 2 · Force and Translational Dynamics

### 2.1 A Unified Eight-Step Force-Analysis Framework

1. **Choose the object or system.** Isolate one object, several connected objects, or the whole system. The boundary determines which forces are external.
2. **Determine the acceleration direction.** Use the motion constraints. If you assume a direction, a negative result means the actual direction is opposite.
3. **Identify interactions.** Consider Earth, a surface, a string, a spring, another object, and the air.
4. **Translate each interaction into a force.** Name the agent and the object acted on.
5. **Determine each force direction.** Use contact geometry for contact forces, relative-motion tendency for friction, and velocity for drag.
6. **Draw the free-body diagram (FBD).** Include only real external forces on the chosen object. Do not draw $m\vec a$ as a force or put a third-law partner on the same diagram.
7. **Choose perpendicular axes and resolve forces.** When useful, align one axis with acceleration and the other perpendicular to it. On an incline, use axes parallel and perpendicular to the surface.
8. **Apply Newton's second law along each axis.** Along acceleration, $\sum F_{\parallel}=ma$. Perpendicular to it, if acceleration is zero, $\sum F_{\perp}=0$.

Many force errors happen before the algebra: the wrong system, missing or extra forces, incorrect directions, or inconvenient axes. Once the physical relationships are clear, the equations usually follow.

### 2.2 Newton's Laws and System Choice

- **First law.** In an inertial frame, zero net external force means rest or constant-velocity motion.
- **Second law.** $\sum\vec F_{\mathrm{ext}}=m\vec a$.
- **Third law.** The force of A on B and the force of B on A are equal in magnitude, opposite in direction, simultaneous, and act on different objects.

For a system, internal forces do not change the motion of its center of mass:

$$
M\vec a_{\mathrm{cm}}=\sum\vec F_{\mathrm{ext}}.
$$

For connected objects, the whole-system diagram is useful for finding acceleration, and an individual-object diagram is useful for finding tension or contact force.

**Third-law pairs and equilibrium.** For a book on a table, the table's upward force on the book and the book's downward force on the table are a third-law pair. The book's weight and the table's normal force act on the same book and may balance. These forces come from different interactions, so they do not form a third-law pair.

### 2.3 Force Inventory and Free-Body Diagrams

| Force | Common model | Direction rule |
| --- | --- | --- |
| Weight $F_g$ | Near Earth, $mg$ | Vertically downward, independent of direction of motion |
| Normal force $N$ | Contact force | Perpendicular to the surface and away from it. Its magnitude need not equal $mg$. |
| Tension $T$ | String or cable | Along the string. A string can only pull. |
| Spring force $F_s$ | Hooke's law $F_s=-kx$ along the spring | Restoring force toward equilibrium. Define the zero of $x$. |
| Static friction $f_s$ | $0\le f_s\le\mu_sN$ | Opposes the tendency of relative sliding between surfaces |
| Kinetic friction $f_k$ | Often $f_k=\mu_kN$ | Opposes relative sliding between surfaces |
| Air drag $F_d$ | $bv$ or $cv^2$ | Opposite the velocity relative to the air |

![Free-body diagram on an incline with the normal force, uphill friction and weight](markdown-assets/incline-free-body.svg)

In an FBD, each force starts at the dot representing the object's center of mass. Direction matters. Arrow length need not be exact. Draw real forces first, then resolve them along the axes. Do not replace a diagonal force with components on the FBD.

### 2.4 Static Friction: A Four-Step Test

The maximum possible static friction is $\mu_s N$. Equality applies only at impending slip.

1. **Temporarily ignore friction.** Determine which way the surfaces would tend to slide relative to each other.
2. **Determine the direction of static friction.** It opposes the tendency of relative motion.
3. **Use Newton's laws to find the required value.** Assume no slipping and calculate the friction needed to prevent relative motion.
4. **Compare with the maximum.** If $f_{s,\mathrm{req}}\le\mu_sN$, the object does not slip and the actual static friction equals the required value. If the required value exceeds the maximum, slipping begins. Use $f_k=\mu_kN$.

#### Example 4 · Responsive static friction

A $5\,\mathrm{kg}$ box rests on a horizontal floor. A $20\,\mathrm N$ force is applied to the right. Take $\mu_s=0.30$, $\mu_k=0.20$, and $g=10\,\mathrm{m/s^2}$.

Vertically, $N=mg=50\,\mathrm N$, so maximum static friction is $15\,\mathrm N$. Keeping the box at rest would require $20\,\mathrm N$, which exceeds the limit. The box slides. Then $f_k=10\,\mathrm N$ to the left and $a=(20-10)/5=2\,\mathrm{m/s^2}$ to the right.

### 2.5 Normal Force and Inclines

The normal force follows from Newton's second law perpendicular to the surface. On a horizontal surface with no vertical acceleration or other vertical forces, $N=mg$. On an incline of angle $\theta$, if there are no other perpendicular forces and the object remains in contact, $N=mg\cos\theta$. The component of gravity along the incline is $mg\sin\theta$.

#### Example 5 · Sliding on an incline

A block of mass $m$ slides down an incline of angle $\theta$ with coefficient of kinetic friction $\mu_k$. Take down the incline as positive:

$$
N-mg\cos\theta=0,\qquad mg\sin\theta-f_k=ma,\qquad f_k=\mu_k N.
$$

Therefore $a=g(\sin\theta-\mu_k\cos\theta)$. If $a<0$, acceleration points opposite the chosen positive direction. An object initially moving down may be slowing down. It does not instantly move upward.

### 2.6 Connected Objects, Strings, and the System Method

An ideal string is massless and inextensible. Tension is uniform along one continuous ideal string over an ideal pulley. For two objects joined by a taut string over a fixed pulley, the inextensibility constraint makes their acceleration magnitudes along the string equal, though their directions may differ. A massive string may have varying tension.

Use the **whole system** to find $a$ because internal tension cancels. Use an **individual object** to solve for $T$. Keep the system boundaries consistent.

#### Example 6 · Atwood machine

Two masses satisfy $m_2>m_1$ and are connected by an ideal string over an ideal pulley. Take $m_2$ downward and $m_1$ upward as positive. For the system,

$$
(m_2-m_1)g=(m_1+m_2)a,\qquad
a=\frac{m_2-m_1}{m_1+m_2}g.
$$

For $m_1$, $T-m_1g=m_1a$, so $T=m_1(g+a)$. The system equation eliminates internal tension. The single-object equation gives it.

### 2.7 Circular Motion and Centripetal Acceleration

For circular motion with radius $r$ and speed $v$, radial acceleration has magnitude

$$
a_r=\frac{v^2}{r}=\omega^2r,\qquad \omega=\frac vr.
$$

Centripetal acceleration points toward the center. Along the radius, use $\sum F_{\mathrm{inward}}=mv^2/r$. **Centripetal force** is the radial net force supplied by real forces such as gravity, tension, friction, or normal force. Do not add a separate force arrow for it. Nonuniform circular motion also has tangential acceleration $a_t=dv/dt$.

#### Example 7 · Tension at the top of a vertical circle

A mass $m$ moves on a vertical circle while attached to a string. At the top, speed is $v$ and inward is downward, so gravity and tension both point downward:

$$
mg+T=\frac{mv^2}{r},\qquad T=\frac{mv^2}{r}-mg.
$$

The limiting condition for a taut string is $T\ge0$, or $v^2\ge gr$. This radial condition applies at the top. Speed may vary around the circle.

### 2.8 Universal Gravitation and Circular Orbits

Two masses $M$ and $m$ separated by $r$ attract with magnitude $F_g=GMm/r^2$ along the line between them. If gravity alone supplies the centripetal force for a circular orbit of radius $r$,

$$
\frac{GMm}{r^2}=\frac{mv^2}{r}
\quad\Rightarrow\quad v=\sqrt{\frac{GM}{r}}.
$$

Orbit radius is measured from the center. If altitude is $h$, then $r=R+h$. Near a spherical planet's surface, $g\approx GM/R^2$.

### 2.9 Linear Drag and Terminal Speed

Take downward as positive. A falling object experiences weight $mg$ downward and linear drag $bv$ upward:

$$
m\frac{dv}{dt}=mg-bv.
$$

Released from rest, it begins with $a(0)=g$. As speed grows, drag increases and net force decreases. Eventually $v$ approaches $v_T=mg/b$ and $a$ approaches zero. The velocity graph approaches a horizontal asymptote.

#### Common Unit 2 errors

- Automatically setting static friction to $\mu_sN$.
- Adding a separate centripetal-force arrow.
- Putting a third-law partner on the same FBD.
- Assuming $N=mg$.
- Pointing tension along the motion instead of along the string.
- Assigning equal accelerations without identifying the string or contact constraint.

## Unit 3 · Work, Energy and Power

### 3.1 Work: The Component of Force Along Displacement

For a constant force, $W=\vec F\cdot\Delta\vec r=F\Delta r\cos\phi$. In one dimension with variable force,

$$
W=\int_{x_i}^{x_f}F_x(x)\,dx.
$$

Work is scalar and measured in joules (J). It is positive when force and displacement are aligned, negative when opposed, and zero when perpendicular. Whether the normal force does work depends on the object's displacement.

**Read work from an $F$–$x$ graph.** The signed area between an $F_x$-versus-$x$ curve and the $x$-axis is the work done by that force. For increasing $x$, area above the axis is positive and area below is negative. Add signed areas across segments. Integrate or estimate curved areas as allowed by the problem.

#### Example 8 · Work by a variable force

Along $+x$, a force is $F_x(x)=3x^2\,\mathrm N$, with $x$ in meters. Find the work as the object moves from $x=0$ to $x=2\,\mathrm m$:

$$
W=\int_0^2 3x^2\,dx=[x^3]_0^2=8\,\mathrm J.
$$

Do not multiply the endpoint force $F(2)=12\,\mathrm N$ by the full $2\,\mathrm m$ because the force varies with position.

### 3.2 Kinetic Energy and the Work-Energy Theorem

Translational kinetic energy is $K=\frac12mv^2$. It is scalar and depends on the speed measured in a reference frame. For one object, total work by all forces equals the change in kinetic energy:

$$
W_{\mathrm{net}}=\sum_i W_i=K_f-K_i=\Delta K.
$$

This follows from $F=ma$ and $a=v\,dv/dx$: $F\,dx=mv\,dv$. Integrating gives

$$
W_{\mathrm{net}}=\frac12mv_f^2-\frac12mv_i^2.
$$

The theorem also applies when force varies with position.

### 3.3 Potential Energy and Conservative Forces

A conservative force does work determined only by the initial and final positions, so a potential energy $U$ can be defined with $\Delta U=-W_{\mathrm{cons}}$. In one dimension, $F_x=-dU/dx$.

- **Near-Earth gravitational potential energy:** $U_g=mgy$, so $\Delta U_g=mg(y_f-y_i)$. The zero height is arbitrary. Changes are physically measurable.
- **Spring potential energy:** $U_s=\frac12kx^2$, where $x$ is measured from the unstretched length of a Hooke's-law spring. Account for any reference point specified in the problem.
- **Nonlinear spring:** if $F_s(x)$ is known, find potential energy from $U(x)-U(x_0)=-\int_{x_0}^x F_s(x')\,dx'$. The expression $\frac12kx^2$ assumes a linear spring.

### 3.4 Mechanical Energy and Nonconservative Forces

Mechanical energy is $E_{\mathrm{mech}}=K+U$. If only conservative forces do work, $K_i+U_i=K_f+U_f$. With nonconservative work such as friction or an applied external force,

$$
W_{\mathrm{nc}}=\Delta(K+U)=(K_f+U_f)-(K_i+U_i).
$$

Friction usually does negative work on the sliding object and reduces mechanical energy. If the ground and object internal energy are included in a larger isolated system, total energy is still conserved. State the system boundary before writing an energy equation.

#### Example 9 · Final speed down a rough incline

A block starts from rest and slides distance $d$ down a rough incline of angle $\theta$ with kinetic-friction coefficient $\mu_k$. Assume $N=mg\cos\theta$:

$$
\begin{aligned}
W_g&=mgd\sin\theta,\\
W_f&=-\mu_kmgd\cos\theta,\\
W_{\mathrm{net}}&=\Delta K=\frac12mv^2.
\end{aligned}
$$

Then $v=\sqrt{2gd(\sin\theta-\mu_k\cos\theta)}$. The mass cancels, as expected. A negative quantity inside the square root means the stated motion from rest is inconsistent with the given parameters.

### 3.5 Energy Bar Charts and LOL Diagrams

An LOL diagram shows the initial state L, energy transfer during the process O, and the final state L.

1. Choose a system and define the gravitational-potential reference height and spring displacement sign.
2. List the relevant energy stores: $K$, $U_g$, $U_s$.
3. Draw initial and final bar heights and check that the total change matches energy transferred to or from the surroundings.
4. With friction, show mechanical energy becoming internal energy, or include the internal-energy store if the system boundary includes it.

At maximum compression, if the object is momentarily at rest, $K=0$. Energy is commonly stored as spring or gravitational potential energy at that point.

![Energy bar chart comparing initial and final kinetic, gravitational, spring and internal energies](markdown-assets/energy-bars.svg)

### 3.6 Choosing a Conservation Equation and System Boundary

- **Object and Earth:** gravitational potential energy is internal to the system.
- **Object alone:** gravity is external, and its work must be counted.
- **Object, spring, and Earth:** ideal spring and gravitational interactions can be represented by potential energy.

Kinetic friction transfers mechanical energy to internal energy. For sliding distance $d$ against constant kinetic friction, $W_f=-f_kd$ represents the mechanical-energy loss.

#### Example · A spring launches a block against friction

A block of mass $m$ starts from rest with a spring compressed by $x$ on a rough horizontal surface. It travels distance $d$ until the spring reaches its natural length. The kinetic-friction coefficient is $\mu_k$ and the final speed is $v$:

$$
\frac12kx^2-\mu_kmgd=\frac12mv^2.
$$

If the equation gives $v^2<0$, the spring energy is insufficient for the block to reach the specified final state.

### 3.7 Power

Average power is $P_{\mathrm{avg}}=\Delta E/\Delta t$. Instantaneous power is

$$
P=\frac{dW}{dt}=\vec F\cdot\vec v=Fv\cos\phi.
$$

A watt (W) is a joule per second. Greater power means faster energy transfer. The total energy transferred also depends on the time. For constant force parallel to velocity, $P=Fv$. Force opposite velocity gives negative power.

#### Choosing a method

- Given force versus position or asked for work by a variable force: integrate or use signed area.
- Asked how net work changes speed: use the work-energy theorem.
- With only conservative forces: conserve mechanical energy.
- With friction: include $W_{\mathrm{nc}}$ or track the energy transfer.

## 4 · Selected Course Questions

### 4.1 Kinematics

1. **Projectile on a plateau** (Unit 1 – Step-by-Step Solution Guide, Q4). A projectile is launched at $40\,\mathrm{m/s}$ at $30^\circ$ above the horizontal and lands on a plateau $3.0\,\mathrm s$ later. Take $g=10\,\mathrm{m/s^2}$ and find its vertical displacement. Choices: (A) $15\,\mathrm m$, (B) $30\,\mathrm m$, (C) $45\,\mathrm m$, (D) $60\,\mathrm m$, (E) $75\,\mathrm m$.
2. **Does it return to its starting position?** (Unit 1 – Step-by-Step Solution Guide, Q5). An object starts at $x_0=0$. Its $v$–$t$ graph is a straight line from $(0\,\mathrm s,2\,\mathrm{m/s})$ to $(3\,\mathrm s,0)$. Does it return to $x=0$ by $t=3\,\mathrm s$? Explain using signed area.
3. **Compare two projectile launches** (Unit 1 – Step-by-Step Solution Guide, Q8). Two projectiles are launched with the same initial speed at $30^\circ$ and $60^\circ$ above horizontal. They land at their launch height. Air resistance is negligible. Compare their maximum heights $H_{30},H_{60}$ and flight times $T_{30},T_{60}$.

### 4.2 Forces and Motion

4. **Static friction test** (Forces in Mechanics Student Handout – Part 1, p. 15). A $5.0\,\mathrm{kg}$ box rests on a rough horizontal floor. A horizontal $20\,\mathrm N$ force is applied. The coefficients are $\mu_s=0.30$ and $\mu_k=0.20$. Take $g=10\,\mathrm{m/s^2}$. Determine whether the box remains at rest. If it moves, find the kinetic-friction force and acceleration. Use the four-step static-friction method.
5. **Linear drag** (Extra Practice Units 1–3 Review, Q18). A mass $m$ moves horizontally under a resistive force $F_R=-kv$, where $k>0$ and gravity is negligible. If $v(0)=v_0$, determine $v(t)$.
6. **Car at the top of a hill** (Extra Practice Units 1–3 Review, Q20). A $1600\,\mathrm{kg}$ car moves over a hill of radius $25\,\mathrm m$. It slows at a constant tangential rate from $25\,\mathrm{m/s}$ to $10\,\mathrm{m/s}$ over a distance of $50\,\mathrm m$, ending at the top. Find the magnitude of its net acceleration at the top.

### 4.3 Work, Energy, and Power

7. **Work and kinetic energy** (Extra Practice Units 1–3 Review, Q22). A student pushes a box across a rough horizontal floor. The work done by the student is $100\,\mathrm J$, and friction dissipates $40\,\mathrm J$. Find the change in the box's kinetic energy.
8. **Compare work over two speed intervals** (Extra Practice Units 1–3 Review, Q23). Compare the work required to increase a particle's speed from $10$ to $20\,\mathrm{m/s}$ with the work required to increase it from $20$ to $30\,\mathrm{m/s}$. Which is greater? Justify your answer.
9. **Block sliding to a stop** (Extra Practice Units 1–3 Review, Q32). A block starts from rest and slides down a frictionless track through a vertical drop of $5.0\,\mathrm m$. It then moves across a horizontal surface with $\mu_k=0.20$ until it stops. Find the horizontal distance traveled. Use $g=10\,\mathrm{m/s^2}$.
10. **Instantaneous power** (Extra Practice Units 1–3 Review, Q35). The work done on an object varies with time as $W(t)=-4\sin(4\pi t)\,\mathrm J$. Find the instantaneous power at $t=0.25\,\mathrm s$.

### 4.4 Answers and Key Reasoning

1. $v_{0y}=40\sin30^\circ=20\,\mathrm{m/s}$. Thus $\Delta y=v_{0y}t-\frac12gt^2=(20)(3)-\frac12(10)(3^2)=15\,\mathrm m$, choice **(A)**.
2. **No.** The signed area under the graph is a positive triangle: $\Delta x=\frac12(3)(2)=3\,\mathrm m$. The object ends at $x=3\,\mathrm m$.
3. $H_{30}<H_{60}$ and $T_{30}<T_{60}$. In fact, $H_{60}/H_{30}=3$ and $T_{60}/T_{30}=\sqrt3$, since $H=v_{0y}^2/(2g)$ and $T=2v_{0y}/g$.
4. $N=mg=50\,\mathrm N$, so $f_{s,\max}=\mu_sN=15\,\mathrm N$. Since $20\,\mathrm N>15\,\mathrm N$, the box slides. Then $f_k=\mu_kN=10\,\mathrm N$ opposite the motion, and $a=(20-10)/5.0=2.0\,\mathrm{m/s^2}$ in the applied-force direction.
5. Newton's second law gives $m\,dv/dt=-kv$. Separating and integrating with $v(0)=v_0$ gives $v(t)=v_0e^{-kt/m}$.
6. From $v_f^2-v_i^2=2a_t\Delta s$, $\lvert a_t\rvert=(25^2-10^2)/(2\cdot50)=5.25\,\mathrm{m/s^2}$. At the top, $a_r=v^2/r=10^2/25=4.0\,\mathrm{m/s^2}$. These perpendicular components give $a_{\mathrm{net}}=\sqrt{5.25^2+4.0^2}\approx6.6\,\mathrm{m/s^2}$.
7. $\Delta K=W_{\mathrm{net}}=100\,\mathrm J-40\,\mathrm J=60\,\mathrm J$.
8. **The second interval requires more work.** The changes in $v^2$ are $20^2-10^2=300$ and $30^2-20^2=500$. Since $W=\Delta K=\frac12m\Delta(v^2)$, the second work is larger.
9. At the bottom, $K=mgh$. On the horizontal, friction removes energy: $\mu_kmgd=mgh$. Thus $d=h/\mu_k=5.0/0.20=25\,\mathrm m$.
10. $P=dW/dt=-16\pi\cos(4\pi t)\,\mathrm W$. At $t=0.25\,\mathrm s$, $\cos\pi=-1$, so $P=16\pi\,\mathrm W$.

## References

- WLSA Shanghai Academy, *AP Physics C: Forces in Mechanics Student Handout – Part 1 and Part 2*.
- WLSA Shanghai Academy, *Unit 1 – Step-by-Step Solution Guide*.
- WLSA Shanghai Academy, *Extra Practice Units 1–3 Review – Teacher*.
- OpenStax, [*University Physics, Volume 1*](https://openstax.org/details/books/university-physics-volume-1), chapters on kinematics, Newton's laws, friction, circular motion, work, energy, and power.
- College Board, [*AP Physics C: Mechanics Course and Exam Description*](https://apcentral.collegeboard.org/courses/ap-physics-c-mechanics).
