# AP Physics 1 — Linear Motion and Force

## Definitions

Acceleration: the rate of change in velocity. $a=\Delta v/\Delta t$.

Displacement: change in position.

Distance: length of route.

Velocity: the rate of change in displacement.

Speed: the rate at which distance is traveled.

Position–Time graph: secant slope $v_{\rm avg}$; tangent slope $v_{\text{瞬}}$。一个 $s$–$t$ 图只能表示直线运动。

## Average acceleration and constant-acceleration formulas

$$\text{average acceleration}=\frac{\text{change in velocity}}{\text{time required for change}}.$$
$$v_{\rm avg}=\frac{v_i+v_f}{2},\qquad x=v_{\rm avg}t=\frac{v_i+v_f}{2}t,\qquad v_f=v_i+at.$$

For constant acceleration, the signed area under the velocity–time graph gives displacement.

- 匀速直线: $v$–$t$ graph is horizontal; shaded area $S_{\rm dark}=vt=x=\text{displacement}$.
- 匀变速直线: $v$–$t$ graph is a rising line, from $v_i$ to $v_f$, with $v_{\rm avg}$ at the midpoint; $S_{\rm dark}=\frac{v_i+v_f}{2}t=\text{displacement}$.

$$v_{\rm avg}=\frac{v_i+v_f}{2},\quad v_f=v_i+at,\quad x=\frac{v_i+v_f}{2}t.$$

| Cancel | Formula |
|---|---|
| $v_f$ | $x=v_it+\frac12at^2$ |
| $v_i$ | $x=v_ft-\frac12at^2$ |
| $t$ | $x=\frac{v_f^2-v_i^2}{2a}$ |

用微积分求位移：把时间区间分成许多小段，对每个小矩形的有向面积求和，取极限得到 $\Delta x=\int v(t)\,dt$。

Example sketch: initial velocity $83.9\ \mathrm{m/s}$, stopping distance $195\ \mathrm m$.
$$195=-\frac{83.9^2}{2a}\Rightarrow390a=-83.9^2,\qquad a=-\frac{83.9^2}{390}\approx-18.0\ \mathrm{m/s^2}.$$

![Position, velocity, and shaded-area diagrams](../../markdown-assets/physics-kinematics-review-notes/p1-graphs.svg)

## Free fall

$$a=g=9.8\ \mathrm{m/s^2}.$$
Assume no air resistance.
$$v_i=0,\quad v_f=at=gt,$$
$$x=h=\frac12at^2=\frac12gt^2,$$
$$x=h=\frac{v_f^2}{2a}=\frac{v_f^2}{2g},\qquad v_f^2=2gh.$$
均根据匀变速直线运动公式推导。

## Projectile motion

### 上抛

$$a=-g=-9.8\ \mathrm{m/s^2}.$$

$$v_f=v_i-gt,$$
$$x=h=v_it-\frac12gt^2,$$
$$x=h=\frac{v_i^2-v_f^2}{2g}.$$

Highest point (when $v_f=0$): $t=v_i/g$, $H=v_i^2/(2g)$.

Origin point ($H=0$): $t=2v_i/g$, $v_f=-v_i$.

Why $2t_h=t_0$? In the $v$–$t$ graph, the shaded triangles above and below the time axis are congruent; the line crosses at the highest point.

![Upward projection and congruent areas](../../markdown-assets/physics-kinematics-review-notes/p2-graphs.svg)

### 下抛

$$a=g,\qquad v_f=v_i+gt,$$
$$h=v_it+\frac12gt^2,\qquad h=\frac{v_f^2-v_i^2}{2g}.$$
The diagram takes downward $v$ as positive.

### 方向与相对运动

Bearing: N 85.92° E, equivalent to 4.08° north of east.

相对运动：向量减法。

和速度：向量加法。

### 平抛运动

Simultaneous landing（同时落地）diagram: one object falls vertically, one travels horizontally; $x$ points right, $y$ points down.

$$y:\begin{cases}v_y=gt\\y=\frac12gt^2\end{cases}\qquad
x:\begin{cases}v_x=v_i\\x=v_it\end{cases}.$$

### 斜抛

$$\begin{cases}v_x=v_i\cos\theta\\x=v_i\cos\theta\,t\end{cases}\qquad
\begin{cases}v_y=v_i\sin\theta-gt\\y=v_i\sin\theta\,t-\frac12gt^2\end{cases}.$$

水平分速度保持不变，竖直分速度随时间线性减小。

![Horizontal and angled projection diagrams](../../markdown-assets/physics-kinematics-review-notes/p3-graphs.svg)

### Range

$$\begin{cases}
t=\frac{2v_i\sin\theta}{g},\\
x=v_i\cos\theta\frac{2v_i\sin\theta}{g},\\
x=\frac{v_i^2\sin(2\theta)}g.
\end{cases}$$
$$\sin2\theta=2\cos\theta\sin\theta.$$

## Forces and dynamics

1. Contact force; Field forces.
2. Newton's law.

### 1 Newton's first law: inertia

Tendency of an object not to accelerate.

Mass is the only measure of inertia.

### 2 Newton's second law

$$F_{\rm net}=\sum F=ma.$$
An object’s acceleration is directly proportional to the net force and inversely proportional to its mass.

Inclined plane: gravity $mg$, perpendicular component $mg\cos\theta$, parallel component $F=mg\sin\theta$.
$$a=\frac Fm=g\sin\theta.$$

![Inclined-plane force diagram](../../markdown-assets/physics-kinematics-review-notes/p4-incline.svg)

### 3 Newton's third law

If two objects interact, they exert simultaneous forces of equal magnitude in opposite directions on each other: $\vec F_{12}=-\vec F_{21}$.

Action and reaction: 作用力；反作用力。

a. 大小相等，方向相反，同一直线。Equal and opposite.

b. 不同物体。Exerted on different objects.

c. 同类型。

d. 同时存在，同时消失。

1. 弹力。

The contact diagrams draw the force normals at a wall, a floor, an inclined surface, and the contact between two spheres.

2. Hooke's law.
$$F=k\Delta x,\qquad k\ (\mathrm{N/m}).$$

Two spring sketches: each has $5\ \mathrm N$ outward at both ends. 受力相同。

![Contact forces and springs](../../markdown-assets/physics-kinematics-review-notes/p5-diagrams.svg)

## 连接体与受力分析

先整体，后隔离。

First sketch: $m_1=1\ \mathrm{kg}$ above $m_2=1\ \mathrm{kg}$, joined by a spring; upward $F=40\ \mathrm N$.
$$\begin{cases}F-(m_1+m_2)g=(m_1+m_2)a,\\m_2:\ kx-m_2g=m_2a,\\a=10\ \mathrm{m/s^2},\\x=20\ \mathrm{cm}.
\end{cases}$$
$$40-2g=2a,\qquad kx=m_2(g+a)=20\,\mathrm N.$$

Second sketch: two $1\ \mathrm{kg}$ blocks joined by a spring, a marked $0.5\ \mathrm N$ by the spring, and $1\ \mathrm N$ to the right of the right block.
$$\begin{cases}F=(m_1+m_2)a,\\m_2:\ N=m_2a.\end{cases}$$

Static friction $F_s$; kinetic friction $F_k$.

Sketches: horizontal push with $f=F$; vertical wall with $G=f$; inclined plane with the friction force balancing the component of gravity along the slope; wheeled cart labeled 无力。
$$0\le f_s\le\mu_s N,\qquad f_k=\mu_k N\quad(\text{typically }\mu_s>\mu_k).$$

### Free fall

$g=?$ Compare plots of $h$ versus $t$ and $h$ versus $t^2$. The $h$–$t^2$ plot is a line with slope $\frac12g$ (tick); the $h$–$t$ plot curves upward (cross).

| | 1 | 2 | 3 |
|---|---|---|---|
| $h$ | $h_1$ | $h_2$ | $h_3$ |
| $t$ | $t_1$ | $t_2$ | $t_3$ |
| $t^2$ | $t_1^2$ | $t_2^2$ | $t_3^2$ |

![Connected bodies and friction examples](../../markdown-assets/physics-kinematics-review-notes/p6-forces.svg)
![Free fall graphs and data table](../../markdown-assets/physics-kinematics-review-notes/p6-freefall.svg)

$u=v_i$, $v=v_f$.

Lever sketch: $2\ \mathrm{kg}$ on the left, $1\ \mathrm{kg}$ on the right, upward $20\ \mathrm N$ and $10\ \mathrm N$ respectively, distances $0.1$ and $0.2$ from the marked center.
$$0.1\times20=0.2\times10.$$

Triangle diagram: $100\ \mathrm T$ at the top, $50\ \mathrm T$ at each bottom corner, $100\ \mathrm T$ along the base; 重心 marked on vertical centerline.

Stacked-body sketch: downward $F'$ on stack; isolated $B$ has upward $N$, downward $mg$ and $F$.
$$F\ne F'.$$

Three objects: $A$ drops vertically; $B$ moves down an incline at angle $\theta$; $C$ travels horizontally from the same height.
$$t_B>t_A=t_C,\qquad |v_{Ay}|=|v_{Cy}|,\qquad v_A=v_B.$$
平抛物体 $C$ 保留水平分速度，落地总速率为 $\sqrt{v_{0x}^2+2gh}$。

$$mg\sin\theta=ma,\qquad s=v_it+\frac12at^2,$$
$$\frac h{\sin\theta}=\frac12g\sin\theta\,t_B^2.$$
$$v_A=gt=g\sqrt{\frac{2h}g}=\sqrt{2gh},$$
$$v_B=at_B=g\sin\theta\sqrt{\frac{2h}{g\sin^2\theta}}=\sqrt{2gh}.$$

![Lever, center of mass, stack, and descent diagrams](../../markdown-assets/physics-kinematics-review-notes/p7-diagrams.svg)

Projectile trajectory: initial $v_0\sin\theta$ vertically, $v_0\cos\theta$ horizontally, vector $v$; the two halves of flight are each $\frac12t$.

$t$: total time.
$$v_0\sin\theta=g\cdot\frac12t.$$

For a block moving up a smooth slope, the acceleration points down the slope and has magnitude
$$a=g\sin\theta.$$

Pulley sketch, with mass 1 moving up and masses 2 and 3 down:
$$m_2+m_3>m_1,\qquad m_2<m_1,$$
$$m_3g-T_1=m_3a,$$
$$m_2g+T_1-T_2=m_2a,$$
$$T_2-m_1g=m_1a.$$

![Projectile, incline, and connected pulley](../../markdown-assets/physics-kinematics-review-notes/p8-diagrams.svg)

## Frictional force

Graph: friction rises to a peak, drops, then is constant.
$$f_s\le f_{s\max},\qquad f_{s\max}=\mu_sF_n.$$

Three blocks $A,B,C$ in a vertical stack: $B$ pulled right by $F$; leftward $F=f_s$ on $B$; rightward $f_c$ on $C$; leftward $f_g=f_c$ at the ground.
$$F-3\mu_3mg=3ma,$$
$$\mu_3=\frac{F-3ma}{3mg},$$
$$\mu_2=\frac{F-2ma}{2mg}.$$

![Friction graph and stacked-block diagrams](../../markdown-assets/physics-kinematics-review-notes/p9-diagrams.svg)
