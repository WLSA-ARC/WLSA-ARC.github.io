# AP Calculus BC Notes

## Unit 1 · Limits & Continuity

### Average and instantaneous rates of change

The **average rate of change** is the slope of a secant line. With $x_2=x_1+h$,

$$
\frac{\Delta y}{\Delta x}
=\frac{f(x_2)-f(x_1)}{x_2-x_1}
=\frac{f(x_1+h)-f(x_1)}h.
$$

The **instantaneous rate of change** is the slope of a tangent line. 用点斜式写直线方程：$y-y_1=k(x-x_1)$。

### Limits and one-sided limits

$\lim_{x\to c}f(x)=L$ means that the limit of $f(x)$ as $x$ approaches $c$ equals $L$.

If $\lim_{x\to c}f(x)=L$ and $\lim_{x\to c}g(x)=M$, then

$$
\begin{aligned}
\lim_{x\to c}(f(x)\pm g(x))&=L\pm M,\\
\lim_{x\to c}f(x)g(x)&=LM,\\
\lim_{x\to c}\frac{f(x)}{g(x)}&=\frac LM \quad(M\ne0).
\end{aligned}
$$

- Right-hand limit: $\lim_{x\to c^+} f(x)$.
- Left-hand limit: $\lim_{x\to c^-} f(x)$.

$$
\lim_{x\to c}f(x)=L
\iff
\lim_{x\to c^-}f(x)=\lim_{x\to c^+}f(x)=L.
$$

左右极限不相等时，双侧极限不存在（DNE）。趋向 $+\infty$ 或 $-\infty$ 表示没有有限极限。

### Squeeze theorem (sandwich theorem)

If $g(x)\le f(x)\le h(x)$ for all $x\ne c$ in some interval about $c$, and

$$
\lim_{x\to c}g(x)=\lim_{x\to c}h(x)=L,
$$

then $\lim_{x\to c} f(x)=L$.

**Example.** Show that $\lim_{x\to0}x^2\sin(1/x)=0$.

Since $-1\le\sin(1/x)\le1$,

$$
-x^2\le x^2\sin(1/x)\le x^2.
$$

Both bounds approach $0$, so the limit is $0$.

### Trigonometric limits

Use radians.

$$
\lim_{\theta\to0}\frac{\sin\theta}{\theta}=1,\qquad
\lim_{f(x)\to0}\frac{\sin f(x)}{f(x)}=1,\qquad
\lim_{x\to0}\frac{\cos x-1}{x}=0.
$$

### Limits involving infinity

A **horizontal asymptote** is a line $y=b$ if $\lim_{x\to\infty}f(x)=b$ or $\lim_{x\to-\infty}f(x)=b$.

**Example 1.** Use graphs and tables to identify the horizontal asymptotes of $f(x)=x/\sqrt{x^2+1}$.

![The graph of x divided by the square root of x squared plus one approaches y = −1 on the left and y = 1 on the right.](markdown-assets/end-behavior.svg)

Since $\sqrt{x^2}=|x|$,

$$
\begin{aligned}
\lim_{x\to\infty}\frac{x}{\sqrt{x^2+1}}
&=\lim_{x\to\infty}\frac{1}{\sqrt{1+1/x^2}}=1,\\
\lim_{x\to-\infty}\frac{x}{\sqrt{x^2+1}}
&=\lim_{x\to-\infty}\frac{-1}{\sqrt{1+1/x^2}}=-1.
\end{aligned}
$$

The two asymptotes are $y=-1$ and $y=1$.

**Example 2.** Find the horizontal asymptote of $y=(5x^2+8x-3)/(3x^2+2)$.

$$
\lim_{x\to\pm\infty}\frac{5x^2+8x-3}{3x^2+2}
=\lim_{x\to\pm\infty}\frac{5+8/x-3/x^2}{3+2/x^2}
=\frac53.
$$

分子分母同除以分母的最高次幂。分母次数更高时，极限为 $0$；次数相同时，极限是最高次项系数之比。

A **vertical asymptote** is a line $x=a$ if at least one of the one-sided limits at $a$ is $+\infty$ or $-\infty$. 先找使分母为零的点，再检查单侧极限。

**Example.** For $f(x)=1/x^2$,

$$
\lim_{x\to0^+}\frac1{x^2}
=\lim_{x\to0^-}\frac1{x^2}=+\infty.
$$

Thus $x=0$ is a vertical asymptote.

### Continuity at a point

- At an interior point $c$, continuity means $\lim_{x\to c}f(x)=f(c)$.
- At a left endpoint $a$, use $\lim_{x\to a^+}f(x)=f(a)$.
- At a right endpoint $b$, use $\lim_{x\to b^-}f(x)=f(b)$.

A function is continuous on an interval if and only if it is continuous at every point of that interval.

### Types of discontinuity

1. **Jump.** The finite one-sided limits exist but have different values: $\lim_{x\to a^-}f(x)=L$, $\lim_{x\to a^+}f(x)=M$, $L\ne M$.
2. **Removable.** Both one-sided limits equal a finite $L$, but $f(a)$ is missing or differs from $L$.
3. **Infinite.** At least one of the one-sided limits is $+\infty$ or $-\infty$.

**Example.** For $f(x)=|x|/x$,

$$
\lim_{x\to0^+}\frac{|x|}{x}=1,\qquad
\lim_{x\to0^-}\frac{|x|}{x}=-1.
$$

The discontinuity at $0$ is a jump.

**Removing a discontinuity.** 分别写出左极限、右极限、函数值。若两个单侧极限同为 $L$，令 $f(a)=L$ 即可补上间断点：

$$
\lim_{x\to a^+}f(x)=\lim_{x\to a^-}f(x)=f(a).
$$

### Intermediate value theorem (IVT)

If $f$ is continuous on the closed interval $[a,b]$, it takes every value between $f(a)$ and $f(b)$.

**Example.** Show that $x^3-x-1=0$ has a root between $1$ and $2$.

The function $f(x)=x^3-x-1$ is continuous on $[1,2]$. Since $f(1)=-1<0$ and $f(2)=5>0$, the IVT guarantees at least one $c\in(1,2)$ with $f(1)<f(c)<f(2)$ and $f(c)=0$.

## Unit 2 · Derivatives

### Definition of the derivative

求导：differentiate. At $P=(a,f(a))$,

$$
f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h
=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}.
$$

For the right-hand and left-hand derivatives, take $h\to0^+$ and $h\to0^-$, respectively. The limits must agree and be finite for $f$ to be differentiable at $a$.

**Example.** Is this function differentiable at $x=1$?

$$
f(x)=\begin{cases}
\frac23x^3,&x\le1,\\
x^2,&x>1.
\end{cases}
$$

From the right,

$$
\lim_{h\to0^+}\frac{(1+h)^2-\tfrac23}{h}
=\lim_{h\to0^+}\left(h+2+\frac1{3h}\right)=+\infty.
$$

From the left,

$$
\lim_{h\to0^-}\frac{\tfrac23(1+h)^3-\tfrac23}{h}
=\lim_{h\to0^-}\frac23(h^2+3h+3)=2.
$$

The limits differ, so the function is not differentiable at $1$.

### Derivative function and notation

$$
f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h.
$$

$$
f'(x)=y'=\frac{dy}{dx}=\frac{df}{dx}=\frac{d}{dx}f(x)=D(f)(x)=D_xf(x).
$$

$$
f'(a)=\left.\frac{dy}{dx}\right|_{x=a}
=\left.\frac{df}{dx}\right|_{x=a}
=\left.\frac{d}{dx}f(x)\right|_{x=a}.
$$

**Example.** For $V=\tfrac13\pi r^2 h$, $dV/dr$ is the rate of change of volume with radius for fixed height, while $dV/dh$ is the rate with height for fixed radius.

### Differentiability implies continuity

If $f$ has a derivative at $x=c$, then $f$ is continuous at $x=c$. If $f$ is discontinuous there, it cannot have a derivative there.

图像在断点或折角处不可导。图像看起来连续、平滑，仍需根据导数定义或其他条件判断。

### Rules for derivatives

For a constant $c$ and differentiable functions $u,v$:

| Rule | Derivative |
| --- | --- |
| Constant | $\dfrac{d}{dx}c=0$ |
| Power | $\dfrac{d}{dx}x^n=nx^{n-1}$ |
| Constant multiple | $(cu)'=cu'$ |
| Sum and difference | $(u\pm v)'=u'\pm v'$ |
| Product | $(uv)'=uv'+vu'$ |
| Quotient | $\displaystyle\left(\frac uv\right)'=\frac{vu'-uv'}{v^2}$, $v\ne0$ |

**Example.** Does $y=x^4-2x^2+2$ have any horizontal tangents?

$$
\frac{dy}{dx}=4x^3-4x=4x(x^2-1)=0.
$$

Horizontal tangents occur at $x=0,1,-1$.

### Higher-order derivatives

$$
f''(x)=\frac{d^2y}{dx^2}=\frac{d}{dx}\left(\frac{dy}{dx}\right)
=\frac{dy'}{dx}=y'',\quad
y'''=\frac{dy''}{dx}=\frac{d^3y}{dx^3}.
$$

In general, $y^{(n)}=\dfrac{d}{dx}y^{(n-1)}=\dfrac{d^ny}{dx^n}$.

**Example.** For $y=x^{-1}+x^2$,

$$
y'=-x^{-2}+2x,\quad y''=2x^{-3}+2,\quad
y'''=-6x^{-4},\quad y^{(4)}=24x^{-5}.
$$

**Derivative practice.** 把题中的 $x$ 看作增量 $h$，认出 $f(t)=t^3$ 在 $t=2$ 处的导数：

$$
\lim_{x\to0}\frac{(2+x)^3-8}{x}
=\left.\frac{d}{dt}(t^3)\right|_{t=2}=12.
$$

### Motion along a line

Position is $s=f(t)$. Velocity is $v(t)=ds/dt$, and speed is $|v(t)|=|ds/dt|$.

- Speeding up: velocity and acceleration have the same sign（同号）.
- Slowing down: velocity and acceleration have opposite signs（异号）.

Acceleration is $a=dv/dt=d^2s/dt^2$.

### Trigonometric derivatives

| $f(x)$ | $f'(x)$ |
| --- | --- |
| $\sin x$ | $\cos x$ |
| $\cos x$ | $-\sin x$ |
| $\tan x$ | $\sec^2x$ |
| $\cot x$ | $-\csc^2x$ |
| $\sec x$ | $\tan x\sec x$ |
| $\csc x$ | $-\cot x\csc x$ |

**Example.** Find the derivative of $y=\csc(-x)$.

![Two branches of the cosecant function, symmetric about the origin.](markdown-assets/cosecant.svg)

图像关于原点对称，故 $\csc(-x)=-\csc x$。因此 $y'=\cot x\csc x$。

## Unit 3 · More Derivatives

### Chain rule

$$
(f\circ g)'(x)=f'(g(x))g'(x).
$$

In Leibniz notation, if $y=f(u)$ and $u=g(x)$, then

$$
\frac{dy}{dx}=\frac{dy}{du}\frac{du}{dx},
$$

where $dy/du$ is evaluated at $u=g(x)$.

1. $y=(3x^2+1)^2$ gives $y'=2(3x^2+1)\cdot6x$.
2. $g(t)=\tan(5-\sin 2t)$ gives $g'(t)=\sec^2(5-\sin 2t)(-\cos 2t)\cdot2$.
3. $y=(1+\cos^2 7x)^3$ gives $y'=3(1+\cos^2 7x)^2\cdot2\cos 7x\cdot(-\sin 7x)\cdot7$.

注意复合函数逐层求导，尤其是 $\cos^2 7x$ 的中间因子 $2\cos 7x$。

### Implicit differentiation

Differentiate both sides, collect the terms involving $dy/dx$, and solve for $dy/dx$.

**Example 1.** If $y^2=x$, then $2y\,dy/dx=1$, so $dy/dx=1/(2y)$ for $y\ne0$.

**Example 2.** For $2x^3-3y^2=8$, find the second derivative.

$$
6x^2-6y\frac{dy}{dx}=0
\quad\Longrightarrow\quad \frac{dy}{dx}=\frac{x^2}y,
$$

$$
\frac{d^2y}{dx^2}
=\frac{2xy-x^2(dy/dx)}{y^2}
=\frac{2xy-x^2(x^2/y)}{y^2}.
$$

### Inverse-function differentiation

反函数交换 $x$ 与 $y$。若 $f(b)=a$ 且 $f'(b)\ne0$，在对应点的切线斜率互为倒数：

$$
(f^{-1})'(a)=\frac{1}{f'(b)}.
$$

**Example.** Let $f(x)=\frac14x^3+x-1$. Find $f^{-1}(3)$ and $(f^{-1})'(3)$.

To find the input for which $f$ gives $3$, solve $\frac14y^3+y-1=3$. Since $y=2$, $f^{-1}(3)=2$. Also $f'(x)=\frac34x^2+1$, so

$$
(f^{-1})'(3)=\frac1{f'(2)}=\frac14.
$$

![The function and its inverse reflect the points (2, 3) and (3, 2) across the line y = x.](markdown-assets/inverse-function.svg)

### Exponential and logarithmic derivatives

$$
\frac{d}{dx}e^x=e^x,\qquad
\frac{d}{dx}a^x=a^x\ln a
\quad(a>0,\ a\ne1).
$$

区分指数函数 $a^x$ 与幂函数 $x^a$。

$$
\frac{d}{dx}\ln x=\frac1x,\qquad
\frac{d}{dx}\log_a x=\frac1{x\ln a}
\quad(x>0,\ a>0,\ a\ne1).
$$

**Example 1.** A line with slope $m$ passes through the origin and is tangent to $y=\ln x$. Find $m$.

![The line through the origin tangent to y = ln x at (e, 1).](markdown-assets/log-tangent.svg)

At the point of tangency $(a,\ln a)$, the two slope calculations give

$$
\frac{\ln a-0}{a-0}=\frac1a
\quad\Longrightarrow\quad \ln a=1,\quad a=e,\quad m=\frac1e.
$$

**Example 2.** For $y=x^x$ with $x>0$, logarithmic differentiation gives

$$
\begin{aligned}
\ln y&=x\ln x,\\
\frac1y\frac{dy}{dx}&=\ln x+x\cdot\frac1x,\\
\frac{dy}{dx}&=y(\ln x+1)=x^x(\ln x+1).
\end{aligned}
$$

### Inverse trigonometric derivatives

| Function | Derivative | Function | Derivative |
| --- | --- | --- | --- |
| $\sin^{-1}x$ | $\dfrac{1}{\sqrt{1-x^2}}$ | $\cos^{-1}x$ | $-\dfrac{1}{\sqrt{1-x^2}}$ |
| $\tan^{-1}x$ | $\dfrac{1}{1+x^2}$ | $\cot^{-1}x$ | $-\dfrac{1}{1+x^2}$ |
| $\sec^{-1}x$ | $\dfrac{1}{\lvert x\rvert\sqrt{x^2-1}}$ | $\csc^{-1}x$ | $-\dfrac{1}{\lvert x\rvert\sqrt{x^2-1}}$ |

## Units 4 & 5 · Applications of Derivatives

### L’Hôpital’s rule

Check the indeterminate form first. If $f(x),g(x)\to0$ or both grow without bound in magnitude as $x\to a$, and $f,g$ are differentiable near $a$ with $g'(x)\ne0$ away from $a$, then

$$
\lim_{x\to a}\frac{f(x)}{g(x)}
=\lim_{x\to a}\frac{f'(x)}{g'(x)}
$$

provided the limit on the right exists or is infinite. In the special case $f(a)=g(a)=0$ with both derivatives defined at $a$ and $g'(a)\ne0$, the quotient limit equals $f'(a)/g'(a)$.

**Example 1.** Estimate the limit graphically and then evaluate. The numerator and denominator both approach $0$:

$$
\lim_{x\to0}\frac{\sqrt{1+x}-1}{x}
=\lim_{x\to0}\frac{\tfrac12(1+x)^{-1/2}}1=\frac12.
$$

**Example 2.** Apply the rule repeatedly. 第一次求导后，分子和分母仍同时趋于 $0$。

$$
\begin{aligned}
\lim_{x\to0}\frac{\sqrt{1+x}-1-\tfrac x2}{x^2}
&=\lim_{x\to0}\frac{\tfrac12(1+x)^{-1/2}-\tfrac12}{2x}\\
&=\lim_{x\to0}\frac{-\tfrac14(1+x)^{-3/2}}2=-\frac18.
\end{aligned}
$$

Other indeterminate forms include $0\cdot\infty$, $\infty-\infty$, $1^\infty$, $0^0$ and $\infty^0$. Rewrite them as a suitable quotient before applying L’Hôpital’s rule.

### Absolute and local extreme values

**Extreme value theorem (EVT).** If $f$ is continuous on a closed, bounded interval $[a,b]$, it attains both an absolute maximum and an absolute minimum there.

An interior point $c$ in the domain is a **critical number** if $f'(c)=0$ or $f'(c)$ does not exist. If $f(c)$ is a local extremum at an interior point, $c$ must be a critical number.

**Candidates test** for absolute extrema on a closed interval:

1. Find all critical numbers in the interval’s interior.
2. Evaluate $f$ at the critical numbers and both endpoints.
3. Choose the largest and smallest values.

**Example 1.** Find the absolute extrema of $f(x)=x^2$ on $[-2,1]$.

The derivative $f'(x)=2x$ vanishes at $0$. Compare this critical point with the endpoints.

| $x$ | $f(x)$ | Result |
| --- | --- | --- |
| $-2$ | $4$ | Absolute maximum |
| $0$ | $0$ | Absolute minimum |
| $1$ | $1$ | |

**Example 2.** For $f(x)=1/\sqrt{4-x^2}$, 先求定义域：$4-x^2>0$，即 $-2<x<2$。

$$
f'(x)=-\frac12(4-x^2)^{-3/2}(-2x)
=\frac{x}{(4-x^2)^{3/2}}.
$$

The only critical number is $0$. Neither endpoint belongs to the domain. The minimum is $f(0)=1/2$; there is no absolute maximum, since $f(x)\to+\infty$ as $x\to\pm2$ from within the domain.

**Example 3.** Find the absolute extrema of

$$
f(x)=\begin{cases}5-2x^2,&x\le1,\\x+2,&x>1.\end{cases}
$$

For $x<1$, $f'(x)=-4x$; for $x>1$, $f'(x)=1$. At $1$ the one-sided derivatives are $-4$ and $1$, so $f'(1)$ does not exist. The critical numbers are $0$ and $1$.

Since $f(x)\to-\infty$ as $x\to-\infty$ and $f(x)\to+\infty$ as $x\to+\infty$, there is no absolute maximum or minimum.

### Mean value theorem (MVT)

If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, there is at least one $c\in(a,b)$ for which

$$
\frac{f(b)-f(a)}{b-a}=f'(c).
$$

The secant slope from $a$ to $b$ equals the tangent slope at $c$. Equivalently, the average rate of change on $[a,b]$ equals the instantaneous rate of change at $c$.

### Increasing and decreasing functions

For $x_1<x_2$ in an interval $I$:

- Increasing: $f(x_1)<f(x_2)$. A sufficient condition is $f'(x)>0$ throughout the interior.
- Decreasing: $f(x_1)>f(x_2)$. A sufficient condition is $f'(x)<0$ throughout the interior.

### First derivative test

At a critical point $c$ where $f$ is continuous, examine the sign of $f'$ on either side.

| Sign of $f'$ | Result at $c$ |
| --- | --- |
| $+\to-$ | Local maximum |
| $-\to+$ | Local minimum |
| Same nonzero sign on both sides | Neither |

注意区分局部极值与绝对极值，求绝对极值时还要检查区间内包含的端点。

### Concavity

- **Concave up** on $I$: $f'$ is increasing. In particular, $f''>0$ implies concavity up.
- **Concave down** on $I$: $f'$ is decreasing. In particular, $f''<0$ implies concavity down.

**Examples.**

1. $y=x^2$ on $(3,10)$. Since $y'=2x$ and $y''=2>0$, the graph is concave up.
2. $y=3+\sin x$ on $(0,2\pi)$. Then $y'=\cos x$ and $y''=-\sin x$. The graph is concave down on $(0,\pi)$ and concave up on $(\pi,2\pi)$.
3. For comparison, $y=3-\sin x$ gives $y'=-\cos x$ and $y''=\sin x$. At $x=\pi$, $y''=0$. The graph is concave up on $(0,\pi)$ and concave down on $(\pi,2\pi)$.

### Points of inflection

An inflection point $(c,f(c))$ is a point where the graph has a tangent line and changes concavity. Look for points where $f''$ is zero or undefined, then check for a sign change. Equivalently, $f'$ switches from increasing to decreasing or vice versa.

**Example.** Find all points of inflection of $f(x)=xe^x$.

$$
f'(x)=e^x+xe^x,\qquad
f''(x)=e^x+e^x+xe^x=e^x(x+2).
$$

The only zero of $f''$ is $-2$. Since $e^x>0$, $f''$ changes from negative to positive there. The inflection point is $(-2,-2e^{-2})$.

### Second derivative test

For $f'(c)=0$:

| $f''(c)$ | Conclusion |
| --- | --- |
| $<0$ | Local maximum |
| $>0$ | Local minimum |
| $=0$ | Inconclusive: maximum, minimum or neither |

二阶导数检验的适用范围比一阶导数检验小。

**Example.** For $f(x)=x^3-12x-5$, we have $f'(x)=3x^2-12$ and $f''(x)=6x$. The critical points occur at $x=\pm2$.

- $f''(-2)<0$: the local maximum is $f(-2)=-8+24-5=11$.
- $f''(2)>0$: the local minimum is $f(2)=8-24-5=-21$.

### Contextual applications

**Construction.** The cost of building a house of area $A$ square feet is $C=f(A)$. When the area is $A$ square feet, the cost is changing at a rate of $f'(A)$ dollars per square foot.

**Mining.** If the cost of extracting $T$ tons of ore from a copper mine is $C=f(T)$, then $f'(2000)=100$ means that when $2000$ tons have been extracted, the cost is increasing at $100$ dollars per ton.

导数的单位是因变量的单位除以自变量的单位。

### Modeling and optimization

**1. Open-top box.** Cut congruent squares of side $x$ from the corners of a $12\text{ cm}\times12\text{ cm}$ sheet of tin and fold up the sides. Find the cut that maximizes the volume.

$$
V(x)=(12-2x)^2x=4x^3-48x^2+144x,\qquad 0\le x\le6.
$$

$$
V'(x)=12x^2-96x+144=12(x-2)(x-6).
$$

Use $x=2$ as the interior critical point and compare the endpoints separately.

| $x$ (cm) | $V(x)$ (cm³) |
| --- | --- |
| $0$ | $0$ |
| $2$ | $128$ |
| $6$ | $0$ |

Cut out $2\text{ cm}\times2\text{ cm}$ squares.

**2. One-liter cylindrical can.** Find the dimensions of a closed right circular cylinder that uses the least material. Use decimeters so that one liter is $1\text{ dm}^3$.

$$
\pi r^2h=1,\qquad h=\frac1{\pi r^2},\qquad
A(r)=2\pi r^2+2\pi rh=2\pi r^2+\frac2r.
$$

For $r>0$, there are no included endpoints.

$$
A'(r)=4\pi r-2r^{-2}=0
\quad\Longrightarrow\quad r=(2\pi)^{-1/3}\approx0.542.
$$

Since $A''(r)=4\pi+4r^{-3}>0$, the minimum occurs at $r\approx0.542\text{ dm}$, $h=2r\approx1.084\text{ dm}$.

**3. Rectangle under one arch of the sine curve.** With upper vertices at $x$ and $\pi-x$, the width is $\pi-2x$, the height is $\sin x$, and

$$
A(x)=(\pi-2x)\sin x,\qquad 0\le x\le\frac\pi2.
$$

![A closed cylindrical can of diameter 2r and height h, and a rectangle inscribed under one arch of the sine curve.](markdown-assets/optimization.svg)

Solve $A'(x)=-2\sin x+(\pi-2x)\cos x=0$ numerically.

| $x$ | $A(x)$ |
| --- | --- |
| $0$ | $0$ |
| $\approx0.710$ | $\approx1.122$ |
| $\pi/2$ | $0$ |

The maximum occurs at $x\approx0.710$, giving width $\approx1.721$ and height $\approx0.652$.

### Linearization

$$
L(x)=f(a)+f'(a)(x-a).
$$

**Example.** Linearize $f(x)=\sqrt{1+x}$ at $a=0$ and estimate $\sqrt{1.02}$ without a calculator.

Since $f'(x)=\tfrac12(1+x)^{-1/2}$, $f(0)=1$ and $f'(0)=1/2$, the tangent at $(0,1)$ is $y-1=\tfrac12(x-0)$. Thus

$$
L(x)=1+\tfrac12x,\qquad
\sqrt{1.02}=f(0.02)\approx L(0.02)=1.01.
$$

由凹凸性判断切线估计的偏差：concave up 给出低估，concave down 给出高估。

### Business problems

- Profit = revenue − cost.
- Revenue = units sold × price per unit.
- Average cost = total cost / units produced.
- $dR/dx$: marginal revenue, approximately the extra revenue from selling one more unit.
- $dP/dx$: marginal profit, approximately the extra profit from selling one more unit.
- $dC/dx$: marginal cost, approximately the extra cost of producing one more unit.

### Tangent-line approximation

Find $L(x)$ at $x=a$ and use it to approximate $f(a+0.1)$.

1. $f(x)=\ln(x+1)$, $a=0$. Here $f(0)=0$, $f'(0)=1$, so $L(x)=x$ and $f(0.1)\approx L(0.1)=0.1$.
2. $f(x)=\tan x$, $a=\pi$. Here $f(\pi)=0$, $f'(\pi)=\sec^2\pi=1$, so $L(x)=x-\pi$ and $f(\pi+0.1)\approx L(\pi+0.1)=0.1$.

### Related rates

由勾股定理 $D=\sqrt{x^2+y^2}$，两边对时间求导：

$$
\frac{dD}{dt}=\frac12(x^2+y^2)^{-1/2}
\left(2x\frac{dx}{dt}+2y\frac{dy}{dt}\right).
$$

![Related-rate diagrams: filling a rectangular tank, tracking a rising balloon, and measuring separation along perpendicular roads.](markdown-assets/related-rates.svg)

**1. Fish tank.** Water flows in at $0.3\text{ m}^3/\text{min}$. The rectangular base is $2\text{ m}$ by $3\text{ m}$. How fast is the water level rising?

$$
V=3\cdot2\cdot h=6h,\qquad
\frac{dV}{dt}=\frac{dV}{dh}\frac{dh}{dt}=6\frac{dh}{dt}.
$$

Thus $0.3=6\,dh/dt$, so $dh/dt=0.05\text{ m/min}$.

**2. Hot-air balloon.** A range finder is $500$ feet from the lift-off point. The balloon rises vertically. At $\theta=\pi/4$, the elevation angle is increasing at $0.14$ radians per minute.

$$
\tan\theta=\frac h{500},\qquad
\sec^2\theta\frac{d\theta}{dt}=\frac1{500}\frac{dh}{dt}.
$$

Therefore $dh/dt=500\sec^2(\pi/4)(0.14)=140\text{ ft/min}$.

**3. Perpendicular paths.** At one instant $x=0.8$ mi, $y=0.6$ mi, $dz/dt=20$ and $dy/dt=-60$. The negative sign indicates that $y$ is decreasing.

$$
x^2+y^2=z^2\ \Rightarrow\ z=1,\qquad
2x\frac{dx}{dt}+2y\frac{dy}{dt}=2z\frac{dz}{dt}.
$$

$$
1.6\frac{dx}{dt}+1.2(-60)=2(20)
\quad\Longrightarrow\quad \frac{dx}{dt}=70.
$$

**4. Conical tank.** Water enters a cone, point down, at $9\text{ ft}^3/\text{min}$. Its height is $10$ ft and base radius is $5$ ft. Find the rate of rise when the water is $6$ ft deep.

![The water fills a smaller, similar cone inside the tank.](markdown-assets/conical-tank.svg)

由相似三角形 $\dfrac h{10}=\dfrac r5$，得 $r=h/2$。

$$
V=\frac13\pi r^2h=\frac\pi{12}h^3,\qquad
\frac{dV}{dt}=\frac\pi4h^2\frac{dh}{dt}.
$$

At $h=6$,

$$
9=\frac\pi4(6)^2\frac{dh}{dt}
\quad\Longrightarrow\quad
\frac{dh}{dt}=\frac1\pi\text{ ft/min}.
$$

## Unit 6 · Integration

### Rectangular and trapezoidal approximations

- **LRAM**: left rectangular approximation method.
- **RRAM**: right rectangular approximation method.
- **Midpoint RAM**: use the midpoint of each subinterval.
- **Trapezoidal sum**: join the endpoints of each subinterval by a line segment.

![Two left-endpoint rectangles over the decreasing curve y = 1 − x² on the interval from 0 to 1.](markdown-assets/left-sum.svg)

在同一分割下，若函数递增，右端点和大于左端点和；若函数递减，则相反。比较中点和、梯形和与实际积分的大小，要看凹凸性。

| Shape | Midpoint sum | Trapezoidal sum |
| --- | --- | --- |
| Concave up | Underestimate | Overestimate |
| Concave down | Overestimate | Underestimate |

### Sigma notation and Riemann sums

In $\sum_{k=1}^{n}a_k$, the index $k$ starts at $1$ and ends at $n$. The expression $a_k$ is the formula for the $k$th term.

$$
\sum_{k=1}^{5}k=1+2+3+4+5=15.
$$

Partition $[a,b]$ into $n$ subintervals of widths $\Delta x_k$. 在第 $k$ 个小区间内任选一点 $c_k$。The Riemann sum is

$$
S_n=f(c_1)\Delta x_1+\cdots+f(c_n)\Delta x_n
=\sum_{k=1}^{n}f(c_k)\Delta x_k.
$$

### Definite integrals

For equal widths $\Delta x=(b-a)/n$,

$$
\int_a^b f(x)\,dx=\lim_{n\to\infty}\sum_{k=1}^{n}f(c_k)\Delta x.
$$

Read this as “the integral of $f$ from $a$ to $b$ with respect to $x$.” Here $\int$ is the integration sign, $a$ and $b$ are the lower and upper limits of integration, $f(x)$ is the integrand, and $x$ is the variable of integration.

Every continuous function on $[a,b]$ is integrable. With equal-width subintervals, the **right sum** is

$$
S_n=\sum_{k=1}^{n}f\left(a+k\frac{b-a}{n}\right)\frac{b-a}{n}.
$$

### Signed integrals and geometric area

![A semicircle of radius 2, an area below the axis, and positive and negative regions of a curve.](markdown-assets/signed-area.svg)

1. If $f(x)\ge0$ on $[a,b]$, the area under $y=f(x)$ is $\int_a^b f(x)\,dx$.
2. If $f(x)\le0$, the integral is the negative of the area, so the area is $-\int_a^b f(x)\,dx$.
3. If $f$ takes both positive and negative values, the integral is the area above the $x$-axis minus the area below it. Total area is $\int_a^b |f(x)|\,dx$.

**Example.** $y=\sqrt{4-x^2}$ is the upper half of $x^2+y^2=4$. Its radius is $2$:

$$
\int_{-2}^{2}\sqrt{4-x^2}\,dx=\frac12\pi(2)^2=2\pi.
$$

### Properties of integration

For integrable functions $f,g$ and constants $c,k$:

$$
\begin{aligned}
\int_a^b c\,dx&=c(b-a),\\
\int_a^a f(x)\,dx&=0,\\
\int_a^b kf(x)\,dx&=k\int_a^b f(x)\,dx,\\
\int_a^b(f(x)+g(x))\,dx&=\int_a^b f(x)\,dx+\int_a^b g(x)\,dx,\\
\int_a^b f(x)\,dx+\int_b^c f(x)\,dx&=\int_a^c f(x)\,dx,\\
\int_b^a f(x)\,dx&=-\int_a^b f(x)\,dx.
\end{aligned}
$$

**Example.** Split at the jump $x=0$. The value at a single point does not affect the integral.

$$
\int_{-1}^{2}\frac{|x|}{x}\,dx
=\int_{-1}^{0}(-1)\,dx+\int_0^2 1\,dx=-1+2=1.
$$

**Max–min inequality.** For $a<b$ and $m\le f(x)\le M$,

$$
m(b-a)\le\int_a^b f(x)\,dx\le M(b-a).
$$

**Domination.** If $f(x)\ge g(x)$ on $[a,b]$, then $\int_a^b f(x)\,dx\ge\int_a^b g(x)\,dx$.

**Example.** Since $\cos x\le1$, we have $\sqrt{1+\cos x}\le\sqrt2$. Thus

$$
\int_0^1\sqrt{1+\cos x}\,dx\le\sqrt2(1-0)=\sqrt2.
$$

### Average (mean) value

The average value of an integrable function on $[a,b]$ is

$$
f_{\mathrm{avg}}=\frac1{b-a}\int_a^b f(x)\,dx.
$$

区分平均值和平均变化率。若 $f(t)$ 表示水位变化率，则对 $f$ 求平均值得到这段时间水位的平均变化率；若 $f(t)$ 表示水位，则用 $\dfrac{f(b)-f(a)}{b-a}$。

### Fundamental theorem of calculus: antiderivative part

If $f$ is continuous on $[a,b]$, then $F(x)=\int_a^x f(t)\,dt$ satisfies

$$
F'(x)=\frac{d}{dx}\int_a^x f(t)\,dt=f(x)
$$

in the interior, with one-sided derivatives at the endpoints.

**Example 1.**

$$
\frac{d}{dx}\int_0^x\frac{dt}{1+t^2}=\frac1{1+x^2}.
$$

**Example 2.** 变上限是复合函数时要用链式法则。For $y=\int_1^{x^2}\cos t\,dt$, put $u=x^2$. Then

$$
\frac{dy}{dx}=\frac{dy}{du}\frac{du}{dx}
=\cos u\cdot2x=2x\cos(x^2).
$$

**Example 3.** Reverse the limits:

$$
y=\int_x^5 3t\sin t\,dt=-\int_5^x3t\sin t\,dt
\quad\Longrightarrow\quad y'=-3x\sin x.
$$

**Example 4.** If both limits depend on $x$, split the integral at a fixed point:

$$
\begin{aligned}
y&=\int_{2x}^{x^2}\frac{dt}{2+e^t}\\
&=-\int_0^{2x}\frac{dt}{2+e^t}+\int_0^{x^2}\frac{dt}{2+e^t},\\
y'&=-\frac{2}{2+e^{2x}}+\frac{2x}{2+e^{x^2}}.
\end{aligned}
$$

**Example 5.** Find $y=f(x)$ with $dy/dx=\tan x$ and $f(3)=5$. Starting with $y=\int_a^x\tan t\,dt+C$, choose $a=3$ and $C=5$:

$$
y=\int_3^x\tan t\,dt+5
\qquad\left(\frac\pi2<x<\frac{3\pi}2\right).
$$

### Fundamental theorem of calculus: evaluation part

If $f$ is continuous on $[a,b]$ and $F$ is any antiderivative of $f$ there, then

$$
\int_a^b f(x)\,dx=F(b)-F(a).
$$

This is also called the **integral evaluation theorem**.

**Example.**

$$
\begin{aligned}
\int_{-1}^{3}(x^3+1)\,dx
&=\left[\frac{x^4}{4}+x\right]_{-1}^{3}\\
&=\left(\frac{3^4}4+3\right)
-\left(\frac{(-1)^4}4-1\right)=24.
\end{aligned}
$$

### Indefinite integrals

If $F'(x)=f(x)$, then $\int f(x)\,dx=F(x)+C$.

**Power formulas**

$$
\int u^n\,du=\frac{u^{n+1}}{n+1}+C\quad(n\ne-1),\qquad
\int\frac1u\,du=\ln|u|+C.
$$

**Exponential and logarithmic formulas**

$$
\begin{aligned}
\int e^u\,du&=e^u+C,\\
\int a^u\,du&=\frac{a^u}{\ln a}+C,\\
\int\ln u\,du&=u\ln u-u+C,\\
\int\log_a u\,du&=\int\frac{\ln u}{\ln a}\,du
=\frac{u\ln u-u}{\ln a}+C.
\end{aligned}
$$

For base $a$, assume $a>0$ and $a\ne1$. For the logarithms of $u$, assume $u>0$.

**Trigonometric formulas**

$$
\begin{aligned}
\int\cos u\,du&=\sin u+C,&\int\sin u\,du&=-\cos u+C,\\
\int\sec^2u\,du&=\tan u+C,&\int\csc^2u\,du&=-\cot u+C,\\
\int\sec u\tan u\,du&=\sec u+C,&\int\csc u\cot u\,du&=-\csc u+C.
\end{aligned}
$$

### $u$-substitution

用 $u$ 代换复合函数中较复杂的部分，同时代换微分。

**Example 1.** Let $u=x^3+x$, so $du=(3x^2+1)\,dx$.

$$
\int(x^3+x)^5(3x^2+1)\,dx
=\int u^5\,du=\frac{u^6}6+C=\frac{(x^3+x)^6}6+C.
$$

**Example 2.** Let $u=2x+1$, so $du=2\,dx$.

$$
\int\sqrt{2x+1}\,dx=\frac12\int u^{1/2}\,du
=\frac13(2x+1)^{3/2}+C.
$$

**Example 3.** Let $u=2x$, so $du=2\,dx$.

$$
\int\frac{dx}{\cos^2(2x)}=\int\sec^2(2x)\,dx
=\frac12\int\sec^2u\,du=\frac12\tan(2x)+C.
$$

**Example 4.** For a definite integral, change both limits. Put $u=\tan x$, $du=\sec^2x\,dx$, $u(0)=0$ and $u(\pi/3)=\sqrt3$.

$$
\int_0^{\pi/3}\tan x\sec^2x\,dx
=\int_0^{\sqrt3}u\,du
=\left[\frac{u^2}2\right]_0^{\sqrt3}=\frac32.
$$

### Integration by parts

$$
\int u\,dv=uv-\int v\,du.
$$

Equivalently,

$$
\int u(x)v'(x)\,dx=u(x)v(x)-\int v(x)u'(x)\,dx.
$$

选 $u$ 的参考顺序是反三角函数、对数函数、幂函数、三角函数、指数函数（反、对、幂、三、指）。

**Example 1.** Choose $u=x$, $du=dx$, $dv=\cos x\,dx$, $v=\sin x$.

$$
\int x\cos x\,dx=x\sin x-\int\sin x\,dx
=x\sin x+\cos x+C.
$$

**Example 2.** Choose $u=\ln x$, $du=dx/x$, $dv=dx$, $v=x$.

$$
\int\ln x\,dx=x\ln x-\int x\frac1x\,dx=x\ln x-x+C.
$$

**Example 3.** Integrate by parts twice. First choose $u=x^2$, $du=2x\,dx$, $dv=e^x\,dx$, $v=e^x$. Then choose $u=x$ and $dv=e^x\,dx$ in the remaining integral.

$$
\begin{aligned}
\int x^2e^x\,dx
&=x^2e^x-2\int xe^x\,dx\\
&=x^2e^x-2xe^x+2e^x+C.
\end{aligned}
$$

**Example 4.** To integrate $\sin^{-1}x$, choose $u=\arcsin x$, $du=dx/\sqrt{1-x^2}$, $dv=dx$, $v=x$.

$$
\int\arcsin x\,dx=x\arcsin x-\int\frac{x}{\sqrt{1-x^2}}\,dx.
$$

For the remaining integral use $w=1-x^2$, $dw=-2x\,dx$:

$$
\int\frac{x}{\sqrt{1-x^2}}\,dx
=-\frac12\int w^{-1/2}\,dw=-\sqrt{1-x^2}+C.
$$

Thus $\int\arcsin x\,dx=x\arcsin x+\sqrt{1-x^2}+C$.

### Tabular integration

For $\int x^2e^x\,dx$, differentiate $x^2$ down the first column and integrate $e^x$ repeatedly down the second. Multiply diagonally and alternate signs.

| Derivatives of $x^2$ | Successive antiderivatives | Signed diagonal product |
| --- | --- | --- |
| $x^2$ | $e^x$ | $+x^2e^x$ |
| $2x$ | $e^x$ | $-2xe^x$ |
| $2$ | $e^x$ | $+2e^x$ |
| $0$ | $e^x$ | |

This gives $\int x^2e^x\,dx=x^2e^x-2xe^x+2e^x+C$.

### Integration by parts for definite integrals

$$
\int_a^b u(x)v'(x)\,dx
=[u(x)v(x)]_a^b-\int_a^b v(x)u'(x)\,dx.
$$

In differential notation, $\int_a^b u\,dv=[uv]_a^b-\int_a^b v\,du$.

**Example.** Let $u=x$, $du=dx$, $dv=e^{-x}\,dx$, $v=-e^{-x}$.

$$
\begin{aligned}
\int_0^4 xe^{-x}\,dx
&=[-xe^{-x}]_0^4+\int_0^4e^{-x}\,dx\\
&=-4e^{-4}+[-e^{-x}]_0^4=1-5e^{-4}.
\end{aligned}
$$

### Partial fractions

**Example 1.** Write $f(x)=(x-13)/(2x^2-7x+3)$ as a sum of fractions with linear denominators, then integrate.

$$
\frac{x-13}{(2x-1)(x-3)}
=\frac A{2x-1}+\frac B{x-3}
=\frac{A(x-3)+B(2x-1)}{(2x-1)(x-3)}.
$$

Equating coefficients gives

$$
\begin{cases}A+2B=1,\\-3A-B=-13,\end{cases}
\qquad A=5,\quad B=-2.
$$

$$
\begin{aligned}
\int\frac{x-13}{2x^2-7x+3}\,dx
&=\int\frac5{2x-1}\,dx-\int\frac2{x-3}\,dx\\
&=\frac52\ln|2x-1|-2\ln|x-3|+C.
\end{aligned}
$$

当分母次数高于分子次数时，可直接尝试部分分式分解。分子次数大于或等于分母次数时，先做多项式长除法。

**Example 2.** Divide first:

$$
\frac{2x^3-4x^2-x-3}{x^2-2x-3}
=2x+\frac{5x-3}{x^2-2x-3}.
$$

For the remaining fraction,

$$
\frac{5x-3}{(x-3)(x+1)}=\frac A{x-3}+\frac B{x+1}.
$$

$$
\begin{cases}A+B=5,\\A-3B=-3,\end{cases}
\qquad A=3,\quad B=2.
$$

Consequently,

$$
\begin{aligned}
\int\frac{2x^3-4x^2-x-3}{x^2-2x-3}\,dx
&=\int\left(2x+\frac3{x-3}+\frac2{x+1}\right)\,dx\\
&=x^2+3\ln|x-3|+2\ln|x+1|+C.
\end{aligned}
$$

**Special case.** Recall $\dfrac{d}{dx}\arctan x=\dfrac1{1+x^2}$. Use $u=x/3$, $dx=3\,du$:

$$
\int\frac3{x^2+9}\,dx
=\frac13\int\frac{dx}{(x/3)^2+1}
=\int\frac{du}{u^2+1}
=\arctan(x/3)+C.
$$

### Improper integrals: infinite limits

用一个有限的变量替代无穷端点，再取极限。若所需极限均为有限值，积分收敛（converges）；否则积分发散（diverges）。

$$
\begin{aligned}
\int_a^\infty f(x)\,dx&=\lim_{b\to\infty}\int_a^b f(x)\,dx,\\
\int_{-\infty}^a f(x)\,dx&=\lim_{b\to-\infty}\int_b^a f(x)\,dx,\\
\int_{-\infty}^{\infty}f(x)\,dx
&=\lim_{a\to-\infty}\int_a^c f(x)\,dx
+\lim_{b\to\infty}\int_c^b f(x)\,dx.
\end{aligned}
$$

**Example 1.**

$$
\int_0^\infty e^{-x/2}\,dx
=\lim_{b\to\infty}[-2e^{-x/2}]_0^b
=\lim_{b\to\infty}(-2e^{-b/2}+2)=2.
$$

**Example 2.** Split at $0$.

$$
\begin{aligned}
\int_{-\infty}^\infty e^x\,dx
&=\lim_{a\to-\infty}\int_a^0e^x\,dx
+\lim_{b\to\infty}\int_0^be^x\,dx\\
&=\lim_{a\to-\infty}(1-e^a)+\lim_{b\to\infty}(e^b-1).
\end{aligned}
$$

The first limit equals $1$ and the second diverges to $+\infty$, so the integral diverges.

**Example 3.** Combine partial fractions with an improper integral:

$$
\frac2{x^2+4x+3}=\frac1{x+1}-\frac1{x+3}.
$$

Using logarithm rules,

$$
\begin{aligned}
\int_0^\infty\frac{2\,dx}{x^2+4x+3}
&=\lim_{a\to\infty}[\ln|x+1|-\ln|x+3|]_0^a\\
&=\lim_{a\to\infty}\left(\ln3+\ln\frac{a+1}{a+3}\right)=\ln3.
\end{aligned}
$$

**Example 4.** Combine integration by parts and L’Hôpital’s rule. Take $u=x$, $du=dx$, $dv=e^{-x}\,dx$, $v=-e^{-x}$.

$$
\begin{aligned}
\int_1^\infty xe^{-x}\,dx
&=\lim_{a\to\infty}\left([-xe^{-x}]_1^a+\int_1^a e^{-x}\,dx\right)\\
&=\lim_{a\to\infty}\left(2e^{-1}-e^{-a}(a+1)\right)\\
&=\frac2e-\lim_{a\to\infty}\frac{a+1}{e^a}.
\end{aligned}
$$

The remaining limit is $\lim_{a\to\infty}1/e^a=0$. The integral converges to $2/e$.

### Improper integrals: unbounded integrands

If the integrand is unbounded at the lower or upper endpoint, respectively, use

$$
\int_a^b f(x)\,dx
=\lim_{c\to a^+}\int_c^b f(x)\,dx
\quad\text{or}\quad
\int_a^b f(x)\,dx
=\lim_{c\to b^-}\int_a^c f(x)\,dx.
$$

If the singularity is inside the interval, split the integral there and evaluate the two limits independently.

**Example.** The integrand is unbounded at $x=1$, so

$$
\begin{aligned}
\int_0^3\frac{dx}{(x-1)^{2/3}}
&=\lim_{a\to1^-}\int_0^a(x-1)^{-2/3}\,dx
 +\lim_{c\to1^+}\int_c^3(x-1)^{-2/3}\,dx\\
&=\lim_{a\to1^-}\left[3\sqrt[3]{x-1}\right]_0^a
 +\lim_{c\to1^+}\left[3\sqrt[3]{x-1}\right]_c^3\\
&=3+3\sqrt[3]2.
\end{aligned}
$$

## Unit 7 · Differential Equations

### Direct integration

An ordinary differential equation has one independent variable. If $dy/dx=2x$, integrate directly with respect to $x$:

$$
y=\int2x\,dx=x^2+C.
$$

### Separable differential equations

Given $\dfrac{dy}{dx}=f(y)g(x)$, separate the variables as

$$
\frac1{f(y)}\,dy=g(x)\,dx.
$$

Antidifferentiate each side with respect to its isolated variable. Check separately for constant solutions lost when dividing by $f(y)$.

**Example.** Solve $\dfrac{dy}{dx}=(xy)^2$ with $y(1)=1$.

$$
\frac{dy}{y^2}=x^2\,dx,\qquad
\int\frac{dy}{y^2}=\int x^2\,dx,\qquad
-\frac1y=\frac{x^3}3+C.
$$

积分常数可以统一写在 $x$ 所在的一侧。Using $x=1$, $y=1$,

$$
-1=\frac13+C,\qquad C=-\frac43.
$$

Thus $-1/y=(x^3-4)/3$ and $y=3/(4-x^3)$ on the solution interval containing $1$.

### Slope fields

**Example.** Construct a slope field for $dy/dx=\cos x$. The slope is independent of $y$, so each vertical column has the same slope.

| $x$ | $-\pi$ | $-\pi/2$ | $0$ | $\pi/2$ | $\pi$ |
| --- | --- | --- | --- | --- | --- |
| $dy/dx$ | $-1$ | $0$ | $1$ | $0$ | $-1$ |

![Slope field for dy/dx = cos x. Slopes repeat along each vertical column.](markdown-assets/slope-field.svg)

### Euler’s method

Use the slope at the start of each step:

$$
y_{n+1}=y_n+f(x_n,y_n)\Delta x,\qquad
x_{n+1}=x_n+\Delta x.
$$

**Method 1: table.** Given $dy/dx=x+y$, $y(2)=0$, use $\Delta x=0.2$ to approximate $y(3)$.

| $x$ | $y$ | $dy/dx=x+y$ | $\Delta y=(dy/dx)\Delta x$ |
| --- | --- | --- | --- |
| 2 | 0 | 2 | 0.4 |
| 2.2 | 0.4 | 2.6 | 0.52 |
| 2.4 | 0.92 | 3.32 | 0.664 |
| 2.6 | 1.584 | 4.184 | 0.8368 |
| 2.8 | 2.4208 | 5.2208 | 1.04416 |
| 3 | 3.46496 | | |

Therefore $y(3)\approx3.46496$.

**Method 2: expressions.** Given $dy/dx=x-1$, $y(1)=2$, use $\Delta x=0.1$ to approximate $y(1.3)$.

$$
\begin{aligned}
y(1.1)&\approx2+(1-1)(0.1)=2,\\
y(1.2)&\approx2+(1.1-1)(0.1)=2.01,\\
y(1.3)&\approx2.01+(1.2-1)(0.1)=2.03.
\end{aligned}
$$

### Exponential growth and decay

当 $y$ 的变化率与 $y$ 成正比时，$\dfrac{dy}{dt}=ky$。Separate variables, integrate, then exponentiate:

$$
\begin{aligned}
\frac1y\,dy&=k\,dt,\\
\ln|y|&=kt+C,\\
|y|&=e^{kt+C}=e^Ce^{kt},\\
y&=\pm e^Ce^{kt}=Ae^{kt}.
\end{aligned}
$$

For $y>0$, $k>0$ gives exponential growth and $k<0$ gives exponential decay. The zero solution is included by taking $A=0$.

**Example.** During the conversion of glucono-δ-lactone to gluconic acid, the remaining mass satisfies $dy/dt=-0.6y$. Here $y$ is measured in grams and $t$ in hours. If the initial quantity is $100$ g, how much remains after one hour?

$$
y(t)=Ae^{-0.6t},\qquad y(0)=100\ \Rightarrow\ A=100.
$$

Thus $y(t)=100e^{-0.6t}$ and $y(1)=100e^{-0.6}\approx54.88$ g.

### Logistic growth

For a carrying capacity $M$ and $k>0$,

$$
\frac{dy}{dt}=ky(M-y),\qquad
y(t)=\frac M{1+Ae^{-Mkt}}.
$$

For a growing solution with $0<y(0)<M$, the horizontal asymptote is $y=M$ and the inflection occurs when $y=M/2$.

![The logistic curve approaches the carrying capacity M and changes concavity at half the carrying capacity.](markdown-assets/logistic.svg)

**Example.** A rumor spreads through a community at the rate $\dfrac{dy}{dt}=2y(1-y)$, where $y$ is the proportion of the population that has heard it.

**(a)** At time $t=0$, $10\%$ have heard the rumor. With $M=1$ and $k=2$,

$$
0.1=\frac1{1+A}\ \Rightarrow\ A=9,\qquad
y(t)=\frac1{1+9e^{-2t}}.
$$

**(b)** At what time is the rumor spreading fastest? 令 $y=1/2$：

$$
\frac12=\frac1{1+9e^{-2t}}
\quad\Longrightarrow\quad 9e^{-2t}=1
\quad\Longrightarrow\quad t=\frac{\ln9}{2}=\ln3.
$$

## Unit 8 · Applications of Integrals

### Motion

For position $s(t)$ and velocity $v(t)$ on $[a,b]$:

| Quantity | Formula |
| --- | --- |
| Displacement | $\displaystyle s(b)-s(a)=\int_a^b v(t)\,dt$ |
| Final position | $\displaystyle s(b)=s(a)+\int_a^b v(t)\,dt$ |
| Total distance | $\displaystyle\int_a^b\lvert v(t)\rvert\,dt$ |

“How far” asks for distance; “how fast” asks for speed. 当位置 $s$ 与速度 $v$ 异号时，物体向原点移动；同号时，物体远离原点。

### Accumulation in daily life

From 1970 to 1980, the rate of potato consumption in a country was $C(t)=2.2+1.1^t$ million bushels per year, with $t$ measured in years since the beginning of 1970.

The beginning of 1972 corresponds to $t=2$. For an ending time $T$ in the given period, consumption in millions of bushels is

$$
\int_2^T(2.2+1.1^t)\,dt
=2.2(T-2)+\frac{1.1^T-1.1^2}{\ln(1.1)}.
$$

### Area between curves

If $f(x)\ge g(x)$ on $[a,b]$, the area between the curves is

$$
A=\int_a^b [f(x)-g(x)]\,dx.
$$

![Area between two graphs, from the lower curve g to the upper curve f, between x = a and x = b.](markdown-assets/area-between-curves.svg)

**Example 1.** Between $y=\sec^2x$ and $y=\sin x$, from $0$ to $\pi/4$,

$$
\begin{aligned}
A&=\int_0^{\pi/4}(\sec^2x-\sin x)\,dx\\
&=[\tan x+\cos x]_0^{\pi/4}
=1+\frac{\sqrt2}{2}-(0+1)=\frac{\sqrt2}{2}.
\end{aligned}
$$

**Example 2.** Find the area enclosed by $y=2-x^2$ and $y=-x$. 先找交点，得到积分区间：

$$
2-x^2=-x\quad\Longrightarrow\quad
x^2-x-2=(x-2)(x+1)=0.
$$

The limits are $-1$ and $2$, so

$$
\begin{aligned}
A&=\int_{-1}^2[(2-x^2)-(-x)]\,dx\\
&=\left[-\frac{x^3}3+\frac{x^2}2+2x\right]_{-1}^2=\frac92.
\end{aligned}
$$

**Example 3.** In the first quadrant, $R$ is bounded above by $y=\sqrt x$ and below by the $x$-axis and $y=x-2$.

![The parabola and line in Example 2, and the first-quadrant region in Example 3 with a horizontal slice from x = y² to x = y + 2.](markdown-assets/area-examples.svg)

用水平切片表示面积可避免在 $x=2$ 处分段。左边界 $x=y^2$，右边界 $x=y+2$。取第一象限交点 $(4,2)$，有

$$
\begin{aligned}
A&=\int_0^2[(y+2)-y^2]\,dy\\
&=\left[\frac{y^2}2+2y-\frac{y^3}3\right]_0^2=\frac{10}3.
\end{aligned}
$$

### Volume of a solid

For an integrable cross-sectional area $A(x)$ from $x=a$ to $x=b$,

$$
V=\int_a^b A(x)\,dx.
$$

先判断切片的方向：垂直于 $x$ 轴取 $dx$，垂直于 $y$ 轴取 $dy$。再由边界求截面半径和积分范围。

**1. Disk method about the $x$-axis.** Rotate the area between $y=\sqrt x$, $0\le x\le4$, and the $x$-axis. Each disk has radius $R(x)=\sqrt x$.

$$
V=\int_0^4\pi(\sqrt x)^2\,dx
=\int_0^4\pi x\,dx
=\left[\frac{\pi x^2}2\right]_0^4=8\pi.
$$

**2. Cosine curve.** Rotate the area between $y=2+\cos x$ and the $x$-axis on $[-2,2]$ about the $x$-axis.

$$
V=\int_{-2}^2\pi(2+\cos x)^2\,dx.
$$

**3. Shifted axis $y=1$.** The region bounded by $y=\sqrt x$, $y=1$ and $x=4$ is rotated around $y=1$. The radius is $R(x)=\sqrt x-1$.

$$
V=\int_1^4\pi(\sqrt x-1)^2\,dx.
$$

![Three disk-method examples with the radius measured from the axis of rotation.](markdown-assets/disk-method.svg)

**4. Vertical axis $x=3$.** Rotate the region between $x=y^2+1$ and $x=3$ about the line $x=3$.

$$
y^2+1=3\quad\Longrightarrow\quad y=\pm\sqrt2.
$$

The radius of each horizontal disk is $R(y)=3-(y^2+1)=2-y^2$.

$$
V=\int_{-\sqrt2}^{\sqrt2}\pi(2-y^2)^2\,dy.
$$

**5. Washer method.** Rotate the region bounded by $y=x^2+1$ and $y=-x+3$ about the $x$-axis.

$$
x^2+1=-x+3\quad\Longrightarrow\quad x=-2,\ 1.
$$

For $-2\le x\le1$, the outer radius is $3-x$ and the inner radius is $x^2+1$.

$$
V=\pi\int_{-2}^1\left[(3-x)^2-(x^2+1)^2\right]\,dx.
$$

![A horizontal disk rotated about x = 3 and a washer rotated about the x-axis.](markdown-assets/disks-washers.svg)

**6. Square pyramid.** A pyramid $3$ m high has congruent triangular sides and a square base $3$ m on each side. Every cross section parallel to the base is a square. At a distance $x$ from the apex measured along the height, the square has side $x$.

$$
V=\int_0^3 x^2\,dx=9\text{ m}^3.
$$

### Arc length

Use a Riemann sum of short line segments. For $y=f(x)$,

$$
L=\int_a^b\sqrt{1+[f'(x)]^2}\,dx
=\int_a^b\sqrt{1+\left(\frac{dy}{dx}\right)^2}\,dx.
$$

For $x=g(y)$,

$$
L=\int_c^d\sqrt{1+\left(\frac{dx}{dy}\right)^2}\,dy
=\int_c^d\sqrt{1+[g'(y)]^2}\,dy.
$$
