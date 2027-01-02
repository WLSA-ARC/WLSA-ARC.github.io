# AP Physics C: Electricity and Magnetism — Complete Review

## 常用常数与单位（Constants & Units）

| 物理量 | 数值与单位 |
| --- | --- |
| 基本电荷（elementary charge） | $e=1.60\times10^{-19}\,\mathrm C$ |
| 库仑常数（Coulomb constant） | $k=\dfrac{1}{4\pi\varepsilon_0}=8.99\times10^9\,\mathrm{N\,m^2/C^2}$ |
| 真空介电常数（permittivity） | $\varepsilon_0=8.85\times10^{-12}\,\mathrm{C^2/(N\,m^2)}$ |
| 真空磁导率（permeability） | $\mu_0\approx4\pi\times10^{-7}\,\mathrm{T\,m/A}$ |
| 电子质量 / 质子质量 | $m_e=9.11\times10^{-31}\,\mathrm{kg}$，$m_p=1.67\times10^{-27}\,\mathrm{kg}$ |
| 真空光速 | $c=3.00\times10^8\,\mathrm{m/s}$ |
| 电子伏特 | $1\,\mathrm{eV}=1.60\times10^{-19}\,\mathrm J$ |

## 第一章 静电学（Electrostatics）

### 1.1 电荷与库仑定律（Charge & Coulomb's Law）

- 电荷分正、负两种。同种相斥，异种相吸。
- **电荷守恒**（conservation of charge）：孤立系统总电荷不变。
- **电荷量子化**（quantization）：物体所带净电荷量是基本电荷 $e$ 的整数倍。
- **库仑定律**：两点电荷间的静电力沿连线方向，大小为

$$
F=k\frac{|q_1q_2|}{r^2}
 =\frac{1}{4\pi\varepsilon_0}\frac{|q_1q_2|}{r^2}.
$$

方向由电荷符号判断。多个电荷的作用遵循矢量叠加原理（superposition principle）。在比较基本带电粒子间的相互作用时，静电力通常远大于万有引力。

### 1.2 电场（Electric Field）

- 定义：$\vec E=\vec F/q$，即单位正试探电荷在该点受的电场力。单位为 $\mathrm{N/C}$ 或 $\mathrm{V/m}$。
- 点电荷：$\vec E=kq\hat r/r^2$。正电荷沿径向向外，负电荷沿径向向内。
- 叠加：$\vec E=\sum_i\vec E_i$。连续电荷分布则用 $\vec E=\int d\vec E$。
- 线密度 $\lambda=dQ/d\ell$，面密度 $\sigma=dQ/dA$，体密度 $\rho=dQ/dV$。利用对称性抵消分量，常见模型有均匀带电圆环和圆盘的轴线、球、无限长直线和无限大平面。
- 电场线（field lines）从正电荷出发，终止于负电荷或延伸至无穷远。线的疏密表示场强，电场线不相交。
- 均匀电场中，$\vec F=q\vec E$，$\vec a=q\vec E/m$。垂直电场入射时可按类抛体运动分解。

### 1.3 电势与电势能（Potential & Potential Energy）

- 电势能 $U=qV$，两点间 $\Delta U=q\Delta V=-W_{\text{电场力}}$。
- 电势 $V=U/q$，单位为 $\mathrm{J/C}=\mathrm V$。电势是标量，叠加时直接取代数和。
- 点电荷电势 $V=kq/r$，以无穷远为零势点。
- 电势与电场的关系：

$$
V_B-V_A=-\int_A^B \vec E\cdot d\vec\ell,\qquad E_s=-\frac{dV}{ds}.
$$

电场沿电势下降最快的方向。沿均匀电场方向移动距离 $d$ 时，$\Delta V=-Ed$。

- 等势面（equipotential surfaces）与电场线垂直。电荷沿等势面移动时，电场力不做功。
- 电子伏特是能量单位，$1\,\mathrm{eV}=1.60\times10^{-19}\,\mathrm J$。

### 1.4 高斯定律（Gauss's Law）

电通量（electric flux）为 $\Phi_E=\int\vec E\cdot d\vec A$。匀强电场穿过平面时，$\Phi_E=EA\cos\theta$，其中 $\theta$ 为电场与面积法线的夹角。

通过任意闭合曲面的净电通量为

$$
\Phi_E=\oint\vec E\cdot d\vec A=\frac{Q_{\mathrm{enc}}}{\varepsilon_0}.
$$

利用高斯定律直接求场强时，选择与球对称、轴对称或平面对称相匹配的高斯面。

| 电荷分布 | 电场大小（电荷量和密度取绝对值） |
| --- | --- |
| 点电荷、球对称分布的外部 | $E=kQ/r^2$ |
| 均匀带电球壳 | 内部 $E=0$，外部与点电荷相同 |
| 半径为 $R$ 的均匀带电实心球 | 内部 $E=kQr/R^3$，随 $r$ 线性增大；外部 $E=kQ/r^2$ |
| 无限长带电直线 | $E=2k\lambda/r=\lambda/(2\pi\varepsilon_0r)$ |
| 无限大均匀带电平面 | $E=\sigma/(2\varepsilon_0)$，与距离无关 |
| 两块等量异号的平行大板之间 | 忽略边缘效应时 $E=\sigma/\varepsilon_0$ |

### 1.5 导体静电平衡（Electrostatic Equilibrium of Conductors）

- 导体材料内部 $E=0$，多余的净电荷分布在表面。导体是等势体，其表面是等势面。
- 紧邻导体外表面的电场垂直于表面，法向分量 $E_n=\sigma/\varepsilon_0$。
- 尖端处电荷密度较大、电场较强，可能发生尖端放电。
- 静电屏蔽：封闭导体的空腔内若没有电荷，外部静电场不会在腔内产生电场。

### 1.6 电容与电介质（Capacitance & Dielectrics）

电容 $C=Q/V$，单位为法拉（F）。$V$ 为两极间的电势差。

| 几何形状 | 真空中的电容 |
| --- | --- |
| 平行板 | $C=\varepsilon_0 A/d$ |
| 同心球壳，内外半径为 $a,b$ | $C=4\pi\varepsilon_0 ab/(b-a)$ |
| 长度为 $L$ 的同轴圆柱 | $C=2\pi\varepsilon_0 L/\ln(b/a)$ |

- 串联：$1/C_{\mathrm{eq}}=\sum_i 1/C_i$，总电容变小。
- 并联：$C_{\mathrm{eq}}=\sum_i C_i$，总电容变大。
- 电介质（dielectric）完全填充极板间隙后，$C=\kappa C_0$。自由电荷量固定时，$E=E_0/\kappa$。

**储能（stored energy）**

$$
U=\frac12 CV^2=\frac12 QV=\frac{Q^2}{2C}.
$$

真空中的能量密度 $u=\frac12\varepsilon_0 E^2$，在线性电介质中 $u=\frac12\kappa\varepsilon_0 E^2$。

**易错点**：切断电源后 $Q$ 固定，增大板距 $d$ 会使 $C$ 减小、$V$ 增大、$U$ 增大。连接恒压电源时，固定的是 $V$。

## 第二章 电路（Electric Circuits）

### 2.1 电流、电阻与功率（Current, Resistance & Power）

- 电流 $I=dQ/dt$，单位为安培（A）。约定正电荷移动方向为电流方向。
- 微观表达式 $I=nqAv_d$，其中 $n$ 为载流子数密度，$v_d$ 为漂移速度。
- 均匀电流密度 $J=I/A=nqv_d$，欧姆材料还满足 $\vec J=\sigma\vec E$。此处 $\sigma$ 表示电导率。
- 均匀导体的电阻 $R=\rho L/A$，电阻率 $\rho$ 的单位为 $\mathrm{\Omega\,m}$，在一定温度范围内随温度近似线性变化。
- 欧姆定律（Ohm's Law）：$V=IR$。欧姆电阻消耗的电功率为

$$
P=IV=I^2R=\frac{V^2}{R}.
$$

功率单位为瓦特（W）。千瓦时是能量单位，$1\,\mathrm{kWh}=3.6\times10^6\,\mathrm J$。

### 2.2 直流电路（DC Circuits）

- 串联：$R_{\mathrm{eq}}=\sum_i R_i$，电流相同，电压按电阻分配。
- 并联：$1/R_{\mathrm{eq}}=\sum_i1/R_i$，电压相同，电流按电阻反比分配。
- 电动势（emf）$\mathcal E$ 是电源将单位正电荷从负极搬到正极所做的功。电池放电时，内阻为 $r$，端电压 $V_{\mathrm{terminal}}=\mathcal E-Ir$。
- 基尔霍夫节点定律（KCL）：流入节点的电流之和等于流出的电流之和，体现电荷守恒。
- 基尔霍夫回路定律（KVL）：沿任意闭合回路，电势升降的代数和为零，体现能量守恒。
- 解题顺序：标电流方向 → 列节点方程 → 列回路方程 → 解方程组。
- 理想电流表内阻为零，串联使用。理想电压表内阻无穷大，并联使用。

### 2.3 RC 电路（RC Circuits）

时间常数 $\tau=RC$ 表征充放电快慢。

**充电**（初始未充电，$Q=C\mathcal E$）

$$
q(t)=Q(1-e^{-t/RC}),\qquad i(t)=\frac{\mathcal E}{R}e^{-t/RC}.
$$

**放电**（以充电电流方向为正）

$$
q(t)=Q_0 e^{-t/RC},\qquad i(t)=-\frac{Q_0}{RC}e^{-t/RC}.
$$

- $t=\tau$ 时，充电达到最终值的 63.2%，放电剩下初始值的 36.8%。约 $5\tau$ 时过程基本完成。
- 刚接通的瞬间，未充电电容相当于短路。直流稳态下，电容相当于断路。

## 第三章 磁场（Magnetism）

### 3.1 磁场对运动电荷的作用（Magnetic Force on Moving Charges）

洛伦兹力的磁场部分为

$$
\vec F=q\vec v\times\vec B,\qquad F=|q|vB\sin\theta.
$$

正电荷用右手定则，负电荷方向相反。磁力始终垂直于速度，不做功，只改变速度方向。

在匀强磁场中垂直入射时，

$$
r=\frac{mv}{|q|B},\qquad T=\frac{2\pi m}{|q|B},\qquad f=\frac{|q|B}{2\pi m}.
$$

- 非相对论情况下，周期与速度无关，这是回旋加速器的原理基础。
- 同时存在平行和垂直于磁场的速度分量时，粒子做螺旋线运动。计算半径用 $v_\perp$。
- 速度选择器：电力和磁力平衡时，$|q|vB=|q|E$，所以 $v=E/B$。
- 质谱仪：由运动半径测量荷质比。

### 3.2 磁场对载流导线的作用（Force & Torque on Current-Carrying Wire）

安培力为

$$
\vec F=I\vec L\times\vec B,\qquad F=ILB\sin\theta.
$$

- 两根平行长直导线，同向电流相吸，反向电流相斥。相距 $d$ 时，单位长度受力为 $F/L=\mu_0I_1I_2/(2\pi d)$。
- 磁矩（magnetic dipole moment）：$\mu=NIA$，方向由右手定则沿线圈法线确定。
- 力矩（torque）：$\vec\tau=\vec\mu\times\vec B$，大小 $\tau=\mu B\sin\theta=NIAB\sin\theta$。
- 势能：$U=-\vec\mu\cdot\vec B=-\mu B\cos\theta$。

### 3.3 电流产生的磁场（Magnetic Fields from Currents）

**毕奥–萨伐尔定律（Biot–Savart Law）**

$$
d\vec B=\frac{\mu_0}{4\pi}\frac{I\,d\vec\ell\times\hat r}{r^2}.
$$

| 情形 | 磁场 |
| --- | --- |
| 长直导线 | $B=\mu_0I/(2\pi r)$。右手拇指指向电流，四指环绕的方向为磁场方向。 |
| 单匝圆形线圈圆心 | $B=\mu_0I/(2R)$，轴上远处近似磁偶极子。 |
| 长螺线管（solenoid） | 内部 $B\approx\mu_0 n I$，$n=N/L$ 为单位长度匝数。内部近似均匀，外部接近零。 |
| 理想环形螺线管（toroid） | 环内 $B=\mu_0NI/(2\pi r)$。 |

**安培环路定律（Ampere's Law）**

$$
\oint\vec B\cdot d\vec\ell=\mu_0 I_{\mathrm{enc}}.
$$

稳恒电流下，长直导线、长螺线管、环形管等具有高度对称性的情形便于选取安培回路。

## 第四章 电磁感应（Electromagnetic Induction）

### 4.1 磁通量（Magnetic Flux）

$$
\Phi_B=\int\vec B\cdot d\vec A.
$$

匀强磁场穿过平面时 $\Phi_B=BA\cos\theta$，$\theta$ 是磁场与面积法线的夹角。单位为韦伯，$\mathrm{Wb}=\mathrm{T\,m^2}$。

### 4.2 法拉第定律（Faraday's Law）

$$
\mathcal E=-\frac{d\Phi_B}{dt},\qquad
\mathcal E_N=-N\frac{d\Phi_B}{dt}.
$$

$N$ 匝线圈中每匝磁通量相同。决定感应电动势的是磁通量的变化率。

### 4.3 楞次定律（Lenz's Law）

感应电流产生的磁场总是阻碍引起它的磁通量变化。负号体现能量守恒。

判断顺序：确定磁通量如何变化 → 判断感应磁场方向 → 用右手定则确定感应电流方向。

### 4.4 动生电动势（Motional EMF）

导线长度方向、速度和磁场两两垂直时，$\mathcal E=BLv$。导体中的电荷在磁力作用下发生分离。闭合回路总电阻为 $R$ 时，$I=BLv/R$。

### 4.5 感生电场（Induced Electric Field）

变化的磁场在周围产生非保守电场，静止的电荷也会受力。

$$
\oint\vec E\cdot d\vec\ell=-\frac{d\Phi_B}{dt}.
$$

## 第五章 麦克斯韦方程组（Maxwell's Equations）

### 5.1 积分形式

| 定律 | 积分形式 |
| --- | --- |
| 电场的高斯定律 | $\displaystyle\oint\vec E\cdot d\vec A=Q_{\mathrm{enc}}/\varepsilon_0$ |
| 磁场的高斯定律（无磁单极） | $\displaystyle\oint\vec B\cdot d\vec A=0$ |
| 法拉第定律 | $\displaystyle\oint\vec E\cdot d\vec\ell=-d\Phi_B/dt$ |
| 安培–麦克斯韦定律 | $\displaystyle\oint\vec B\cdot d\vec\ell=\mu_0 I+\mu_0\varepsilon_0\,d\Phi_E/dt$ |

**位移电流（displacement current）** $I_d=\varepsilon_0\,d\Phi_E/dt$ 修正了安培定律，说明变化的电场也能产生磁场。

## 核心公式速查表（Formula Sheet）

| 知识点 | 公式 |
| --- | --- |
| 库仑定律 | $F=k\lvert q_1 q_2\rvert/r^2,\ k=1/(4\pi\varepsilon_0)$ |
| 点电荷电场 / 电势 | $E_r=kq/r^2,\ V=kq/r$ |
| 电场与电势 | $\Delta V=-\int\vec E\cdot d\vec\ell,\ E_s=-dV/ds$ |
| 高斯定律 | $\oint\vec E\cdot d\vec A=Q_{\mathrm{enc}}/\varepsilon_0$ |
| 无限大平面电场 | $E=\lvert\sigma\rvert/(2\varepsilon_0)$ |
| 平行板电容 | $C=\varepsilon_0A/d$；填满介质时 $C=\kappa\varepsilon_0A/d$ |
| 电容储能 / 能量密度 | $U=CV^2/2,\ u=\varepsilon_0E^2/2$ |
| 欧姆定律 / 功率 | $V=IR,\ P=IV=I^2R=V^2/R$ |
| 电阻 | $R=\rho L/A$ |
| RC 时间常数 | $\tau=RC,\ q=Q(1-e^{-t/RC})$ |
| 洛伦兹力（磁场部分） | $\vec F=q\vec v\times\vec B,\ F=\lvert q\rvert vB\sin\theta$ |
| 圆周运动半径 / 周期 | $r=mv/(\lvert q\rvert B),\ T=2\pi m/(\lvert q\rvert B)$ |
| 安培力 | $\vec F=I\vec L\times\vec B,\ F=ILB\sin\theta$ |
| 磁矩 / 力矩 | $\mu=NIA,\ \vec\tau=\vec\mu\times\vec B$ |
| 毕奥–萨伐尔定律 | $d\vec B=\frac{\mu_0}{4\pi}\frac{I\,d\vec\ell\times\hat r}{r^2}$ |
| 长直导线磁场 | $B=\mu_0I/(2\pi r)$ |
| 长螺线管磁场 | $B=\mu_0nI$ |
| 安培环路定律 | $\oint\vec B\cdot d\vec\ell=\mu_0I_{\mathrm{enc}}$ |
| 磁通量 | $\Phi_B=BA\cos\theta$（匀强磁场、平面） |
| 法拉第定律 | $\mathcal E=-d\Phi_B/dt$ |
