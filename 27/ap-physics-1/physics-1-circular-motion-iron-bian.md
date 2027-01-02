# AP Physics 1 — Circular Motion, Energy, Torque and Momentum

## Circular motion

### Constant speed

For an object moving around a circle of radius $r$, let $\theta$ be the angular position in radians, $\omega$ the angular velocity and $v$ the speed. Taking the direction of motion as positive,

$$
\omega=\frac{d\theta}{dt},\qquad v=\omega r.
$$

The centripetal acceleration points toward the center:

$$
a_c=\frac{v^2}{r}=\omega^2r,\qquad
\vec F_c=m\vec a_c.
$$

For $n$ complete rotations in total time $t$, the period $T$ is the time per rotation and the frequency $f$ is the number of rotations per unit time:

$$
T=\frac{2\pi r}{v}=\frac{2\pi}{\omega}=\frac{t}{n},
\qquad f=\frac{n}{t}=\frac1T.
$$

### Nonuniform speed

The average acceleration between points $A$ and $B$ is

$$
\vec a_{\mathrm{avg}}=\frac{\Delta\vec v}{\Delta t}
=\frac{\vec v_B-\vec v_A}{\Delta t}.
$$

As the time interval shrinks, resolve the change in velocity into a radial component and a tangential component:

$$
\vec a=\vec a_c+\vec a_t,\qquad
a_c=\frac{v^2}{r},\qquad
a_t=\frac{dv}{dt}=r\frac{d\omega}{dt}=r\alpha.
$$

The centripetal component changes the direction of the velocity. The tangential component changes the speed.

![Angular position θ and perpendicular centripetal and tangential components of acceleration](markdown-assets/angular-motion.svg)

### Gravitational force

Two masses $m_1$ and $m_2$, separated by a center-to-center distance $r$, attract each other with force of magnitude

$$
F_g=\frac{Gm_1m_2}{r^2}.
$$

For a circular orbit around a much more massive central body of mass $M_s$,

$$
\frac{T^2}{r^3}=\frac{4\pi^2}{GM_s}.
$$

## Work and kinetic energy（功与动能）

### Work done by a force

Work is a scalar. For a constant force $\vec F$ and displacement $\vec s$, let $\theta$ be the angle between them:

$$
W=\vec F\cdot\vec s=Fs\cos\theta,
\qquad 0^\circ\le\theta\le180^\circ.
$$

| Angle | Work done by the force |
| --- | --- |
| $0^\circ\le\theta<90^\circ$ | $W>0$, positive work |
| $\theta=90^\circ$ | $W=0$, zero work |
| $90^\circ<\theta\le180^\circ$ | $W<0$, negative work |

![Cosine decreases from positive to negative and crosses zero at 90 degrees](markdown-assets/work-cosine.svg)

Distinguish **work done by** a resisting force from **work done against** that force. For example, as an object falls through a height $h$, gravity does work $+mgh$. Lifting it through the same height at constant speed requires work $+mgh$ against gravity, while gravity does work $-mgh$.

### Work–energy theorem（动能定理）

For motion along one axis with constant net force, $F_{\mathrm{net}}=ma$ and $v_f^2-v_i^2=2as$. Therefore

$$
\begin{aligned}
W_{\mathrm{net}}
&=F_{\mathrm{net}}s=mas\\
&=\frac{m(v_f^2-v_i^2)}{2}\\
&=\frac12mv_f^2-\frac12mv_i^2\\
&=\Delta K.
\end{aligned}
$$

For a drop of height $h$ with gravity alone doing work, $W_{\mathrm{net}}=mgh$. The unit of work and energy is the joule, $1\,\mathrm{N\,m}=1\,\mathrm J$.

## Impulse and momentum

For constant mass, $\vec p=m\vec v$. Multiplying the average net force by the time interval gives the impulse:

$$
\vec F_{\mathrm{net,avg}}=m\frac{\Delta\vec v}{\Delta t},
\qquad
\vec I=\vec F_{\mathrm{net,avg}}\Delta t
=m\vec v_f-m\vec v_i=\Delta\vec p.
$$

The unit of impulse is $\mathrm{N\,s}=\mathrm{kg\,m\,s^{-1}}$.

## Centre of mass（质心）

Let masses $m_1$ and $m_2$ be at positions $x_1$ and $x_2$ measured from the same origin $O$. The centre of mass $P$ lies at coordinate $X$.

![Two masses and their centre of mass P, with x₁, x₂ and X measured from O](markdown-assets/center-of-mass.svg)

$$
m_1x_1+m_2x_2=(m_1+m_2)X,
\qquad X=\frac{m_1x_1+m_2x_2}{m_1+m_2}.
$$

For constant masses, differentiate with respect to time. If the two velocities are $u_1$ and $u_2$ and the centre-of-mass velocity is $v$,

$$
m_1u_1+m_2u_2=(m_1+m_2)v,
\qquad v=\frac{m_1u_1+m_2u_2}{m_1+m_2}.
$$

The centre of mass is stationary when the total momentum is zero.

## Rigid-body rotation

### Torque, moment of inertia and angular acceleration

For a point mass in translation, $F_{\mathrm{net}}=ma$. For rotation about a fixed axis, the corresponding relationship is $\tau_{\mathrm{net}}=I\alpha$.

$$
\alpha=\frac{d\omega}{dt},\qquad
a_t=\frac{dv}{dt}=\frac{d(\omega r)}{dt}=r\alpha
$$

for fixed $r$. The torque (moment) due to the tangential force on particle $i$ is

$$
\tau_i=r_iF_{t,i}=r_im_i a_{t,i}=m_ir_i^2\alpha.
$$

Summing over the particles gives

$$
I=\sum_i m_i r_i^2,\qquad \tau_{\mathrm{net}}=I\alpha.
$$

### Uniform disk

For a continuous mass distribution, $I=\int r^2\,dm$. In a uniform disk of radius $R$ and mass $M$, let $\rho$ be the mass per unit area. A narrow ring at radius $r$ has mass $dm=\rho\,2\pi r\,dr$. For the axis through the center perpendicular to the disk,

$$
\begin{aligned}
I&=\int_0^R r^2\,\rho\,2\pi r\,dr\\
&=\frac12\pi\rho R^4=\frac12 MR^2.
\end{aligned}
$$

![A thin ring in a uniform disk and an Atwood machine with a massive disk pulley](markdown-assets/disk-pulley.svg)

### Massive pulley

For $m_2>m_1$, take downward as positive for $m_2$ and upward as positive for $m_1$. Let $T_1$ and $T_2$ be the tensions on the two sides of the pulley. For a fixed, frictionless axle and a string that does not slip,

$$
\begin{aligned}
m_2g-T_2&=m_2a,\\
T_1-m_1g&=m_1a,\\
(T_2-T_1)R&=I\alpha=\frac12 MR^2\alpha,\\
\alpha&=\frac aR.
\end{aligned}
$$

### Translational and rotational kinetic energy

The translational work–energy theorem is

$$
W_{\mathrm{net}}=\Delta K=\frac12mv^2-\frac12mu^2.
$$

For fixed-axis rotation, rotational kinetic energy is

$$
K_{\mathrm{rot}}=\frac12 I\omega^2.
$$
