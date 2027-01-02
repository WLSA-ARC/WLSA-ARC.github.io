# G11 Statistics Semester 1 Final Notes

## Statistic、parameter 与抽样分布

**Statistic（统计量）**是从样本数据计算出来的量，用来估计 **parameter（参数）**。参数描述总体（population）的特征。

| Sample statistic | Population parameter |
| --- | --- |
| 样本均值 $\bar x$ | 总体均值 $\mu$ |
| 样本比例 $\hat p$ | 总体比例 $p$ |
| 样本标准差 $s_x$ | 总体标准差 $\sigma$ |

### 三种分布的区别

**Sampling distribution（抽样分布）**：设想从同一总体中按相同方法抽取所有可能的、容量相同的样本。每份样本都计算一次统计量，这些统计量的取值及其概率形成抽样分布。

以全校学生的身高为例：

| 分布 | 直方图中记录的是什么？ |
| --- | --- |
| Population distribution | 全校每个学生的身高。 |
| Distribution of sample data | 抽取 100 个学生，记录这 100 个人各自的身高。 |
| Sampling distribution of $\bar x$ | 反复抽取许多组学生，每组 100 人。每组只计算一个平均身高 $\bar x$，再把各组的 $\bar x$ 画成直方图。 |

### Point estimator 与 point estimate

点估计量（point estimator）是用样本估计总体参数的统计量。点估计值（point estimate）是用某一份样本算出的具体数值。例如 $\bar x=62$ 中，$\bar x$ 是点估计量，$62$ 是这次的点估计值。

- **Unbiased estimator（无偏估计量）**：抽样分布的均值等于真实总体参数。
- **Biased estimator（有偏估计量）**：抽样分布的均值偏离真实总体参数，可能系统性地低估（underestimate）或高估（overestimate）。

## Sampling distribution of a sample proportion

样本比例 $\hat p$ 是 $p$ 的无偏估计量。若抽样满足独立性条件：

$$
\mu_{\hat p}=p,\qquad
\sigma_{\hat p}=\sqrt{\frac{p(1-p)}{n}}.
$$

用正态分布近似、在计算器上使用 **normalcdf** 之前，检查：

1. **Randomization condition**：随机抽样或随机分配。
2. **10% condition**：从有限总体中不放回抽样时，样本量不超过总体大小的 $10\%$。
3. **Large counts condition**：$np\ge 10$ 且 $n(1-p)\ge 10$，样本比例的抽样分布可近似为正态分布。

## Confidence intervals

置信区间的一般形式是点估计值加减误差范围（margin of error，$ME$）：

$$
\text{point estimate}\pm ME
=\text{sample statistic}\pm\text{critical value}\times SE.
$$

### Confidence level 与 confidence interval

**Confidence level（置信水平）**由研究者选定，描述构造区间的方法在反复抽样时的长期覆盖率。

> If we were to choose many random samples from a population and construct a $C\%$ confidence interval using each sample, about $C\%$ of the intervals would capture the true population parameter.

**Confidence interval（置信区间）**是从一份样本算出的具体区间。解释时要给出上下限，并在题目情境中说明估计的参数。

> We are $C\%$ confident that the interval from $a$ to $b$ captures the true population parameter.

### One-sample z interval for a proportion

$$
\hat p\pm z^*\sqrt{\frac{\hat p(1-\hat p)}{n}}.
$$

这里 $\hat p$ 是点估计值，$z^*$ 是临界值，根号项是标准误（standard error）。

| Confidence level | $z^*$ | 计算器 |
| --- | ---: | --- |
| $95\%$ | $1.96$ | invNorm(0.975, 0, 1) |
| $90\%$ | $1.645$ | invNorm(0.95, 0, 1) |

检查随机化、10% 条件和大计数条件。构造区间时用样本比例：

$$
n\hat p\ge10,\qquad n(1-\hat p)\ge10.
$$

### 怎样减小 margin of error？

$$
ME=z^*\sqrt{\frac{\hat p(1-\hat p)}{n}}.
$$

其他条件相同时：

1. 增大样本量 $n$，标准误减小，$ME$ 随之减小。
2. 降低置信水平，$z^*$ 变小，$ME$ 也变小。

### Determine sample size

设目标误差上限为 $ME$，用预估比例 $p^*$ 求满足下式的最小整数 $n$：

$$
z^*\sqrt{\frac{p^*(1-p^*)}{n}}\le ME,
\qquad
n\ge \frac{(z^*)^2p^*(1-p^*)}{ME^2}.
$$

没有可靠的预估比例时，取 $p^*=0.5$，此时 $p^*(1-p^*)$ 取得最大值 $0.25$。样本量要向上取整，例如 $n\ge1067.11$ 时，至少要取 $1068$ 个样本单位。

## Significance tests

### 写出假设和参数

先说明 $p$ 在题目中代表什么，即 **the true proportion of …**。

- 原假设 $H_0:p=p_0$。先假定它成立，考察样本是否提供了足够证据推翻它。
- 备择假设 $H_a$ 根据题意写成 $p>p_0$、$p<p_0$ 或 $p\ne p_0$。

结论只有 **reject $H_0$**（拒绝原假设）或 **fail to reject $H_0$**（无法拒绝原假设）。证据不足时，不能据此断言原假设成立。

### P-value

> Assuming $H_0$ is true, the P-value is the probability of obtaining a result at least as extreme as the observed result, in the direction or directions specified by $H_a$.

这是一个条件概率。假定 $H_0$ 为真，求得到与当前样本统计量一样极端或更极端的结果的概率。

**罚球例题。** 设 $p$ 表示这名球员真实的罚球命中率。

$$
H_0:p=0.80,\qquad H_a:p<0.80,\qquad \hat p=0.64.
$$

已知 P-value 为 $0.0023$。如果球员真实的罚球命中率为 $0.80$，在相同抽样条件下，得到样本命中率 $0.64$ 或更低的概率为 $0.0023$。因为 $0.0023<0.05$，在显著性水平 $\alpha=0.05$ 下拒绝 $H_0$。有充分证据表明球员真实的命中率低于 $0.80$。

### One-sample z test for a proportion

标准化检验统计量表示在 $H_0$ 成立时，样本统计量距离假设参数值有多少个标准差：

$$
z=\frac{\text{statistic}-\text{null value}}{\text{SD of the statistic under }H_0}
=\frac{\hat p-p_0}{\sqrt{p_0(1-p_0)/n}}.
$$

检验时按原假设中的 $p_0$ 检查大计数条件。计算器可用 **1-PropZTest**，也可以先算出 $z$，再用标准正态分布的 **normalcdf**，其中 $\mu=0$、$\sigma=1$。

![三种比例 z 检验的 P 值区域。右尾取 z 右边，左尾取 z 左边，双尾取绝对值至少为所观测绝对值的两侧。](markdown-assets/proportion-test-tails.svg)

| 备择假设 | P-value | normalcdf 的积分范围 |
| --- | --- | --- |
| $H_a:p>p_0$ | $P(Z\ge z)$ | 下限 $z$，上限 $+\infty$ |
| $H_a:p<p_0$ | $P(Z\le z)$ | 下限 $-\infty$，上限 $z$ |
| $H_a:p\ne p_0$ | $2P(Z\ge \lvert z\rvert)$ | 从 $\lvert z\rvert$ 到 $+\infty$ 的面积乘 2 |

### 显著性、两类错误与功效

- 若 P-value $\le\alpha$，拒绝 $H_0$。结果具有统计显著性，有充分证据支持 $H_a$。
- 若 P-value $>\alpha$，无法拒绝 $H_0$。尚无充分证据支持 $H_a$。

| 错误 | 实际情况和检验决定 | 概率 |
| --- | --- | --- |
| Type I error | $H_0$ 为真，却拒绝了 $H_0$ | $\alpha$（显著性水平） |
| Type II error | $H_a$ 为真，却未能拒绝 $H_0$ | $\beta$ |

检验功效（power）指备择假设为真时正确拒绝原假设的概率：

$$
\text{Power}=1-\beta.
$$

其他条件相同时，下列变化能减小第二类错误的概率，从而提高功效：

1. 样本量增大。
2. 显著性水平 $\alpha$ 提高。
3. 标准误减小。
4. 真实参数值离原假设中的值更远。

## Comparing two proportions

### Sampling distribution of $\hat p_1-\hat p_2$

先在题目情境中分别定义 $p_1$ 和 $p_2$。对两个独立样本：

$$
\mu_{\hat p_1-\hat p_2}=p_1-p_2,
\qquad
\sigma_{\hat p_1-\hat p_2}
=\sqrt{\frac{p_1(1-p_1)}{n_1}+\frac{p_2(1-p_2)}{n_2}}.
$$

条件包括随机化、两组各自的 10% 条件、大计数条件，以及 **independent groups assumption**（两组相互独立）。两组的大计数条件都满足时，抽样分布近似正态。

### Two-sample z interval for the difference of two proportions

$$
(\hat p_1-\hat p_2)\pm z^*
\sqrt{\frac{\hat p_1(1-\hat p_1)}{n_1}
+\frac{\hat p_2(1-\hat p_2)}{n_2}}.
$$

计算器使用 **2-PropZInt**，记录置信水平、区间下限和上限。结论要说明差的方向：

> We are $C\%$ confident that the interval from $a$ to $b$ captures the true difference in population proportions, $p_1-p_2$.

如果区间包含 $0$，在对应显著性水平的双侧判断中，没有充分证据说明两总体比例不同。

### Two-sample z test for the difference between two proportions

在 $H_0:p_1=p_2$ 下，用合并比例（pooled proportion）检查两组的大计数条件，并计算标准误：

$$
\hat p_c=\frac{n_1\hat p_1+n_2\hat p_2}{n_1+n_2}.
$$

$$
z=\frac{\hat p_1-\hat p_2}
{\sqrt{\dfrac{\hat p_c(1-\hat p_c)}{n_1}+
\dfrac{\hat p_c(1-\hat p_c)}{n_2}}}.
$$

根据 $H_a$ 选择左尾、右尾或双尾，求出 P-value 并与 $\alpha$ 比较。

## Chi-square tests（卡方检验）

比较的组数超过两组时，卡方检验可以处理多组分类数据。计算器中将观测频数输入矩阵（matrix），运行 $\chi^2$ two-way table test，并检查期望频数矩阵（expected matrix）中的每个值是否都至少为 $5$。

### Observed counts 与 expected counts

| 组别 | N | F | I | Total |
| --- | ---: | ---: | ---: | ---: |
| F | 30 | 39 | 30 | 99 |
| I | 11 | 1 | 19 | 31 |
| O | 43 | 35 | 35 | 113 |
| Total | 84 | 75 | 84 | 243 |

在原假设下，每个单元格的期望频数为

$$
E=\frac{\text{row total}\times\text{column total}}{\text{table total}}.
$$

例如第一行、第一列的观测频数是 $30$，期望频数为

$$
E=\frac{84\times99}{243}\approx34.22.
$$

将每个单元格的观测频数 $O$ 和期望频数 $E$ 代入：

$$
\chi^2=\sum\frac{(O-E)^2}{E}.
$$

由 $\chi^2$ 检验求 P-value。若 P-value $\le\alpha$，拒绝 $H_0$；若 P-value $>\alpha$，无法拒绝 $H_0$。

### Chi-square test for homogeneity（同质性检验）

有多组人时，比较各组中同一个分类变量的分布是否相同。

- $H_0$：There is no difference in the distribution across the populations.
- $H_a$：There is a difference in the distribution for at least two of the populations.

### Chi-square test for independence（独立性检验）

从一个总体中抽样，给同一个个体同时记录两个分类变量，考察它们是否有关联。

- $H_0$：The variables are independent. There is no association.
- $H_a$：The variables are dependent. There is an association.

## Unit 4 · Inference for means

### z test 与 t test 的区别

估计或检验总体均值 $\mu$ 时，若已知总体标准差 $\sigma$，可使用 $z$ 方法。若 $\sigma$ 未知，用样本标准差 $s_x$ 估计它，使用 $t$ 方法。

### Sampling distribution of $\bar x$

$$
\mu_{\bar x}=\mu,\qquad \sigma_{\bar x}=\frac{\sigma}{\sqrt n}.
$$

样本量会改变抽样分布的标准差，不会改变其均值。使用 $\sigma/\sqrt n$ 时，要说明抽样是否满足独立性条件；不放回抽样时检查 10% 条件。

1. 若总体服从正态分布，样本均值的抽样分布也服从正态分布。
2. 若总体不服从正态分布，样本量较小时，样本均值的抽样分布可能保留总体分布的某些特征，例如偏度（skewness）。
3. **Central Limit Theorem（中心极限定理）**：在适用条件下，$n$ 足够大时，样本均值的抽样分布近似正态。常以 $n\ge30$ 作为大样本的经验判断标准。

检查条件：随机化（randomization）、10% 条件，以及总体正态或样本量足够大（large sample size）。

### Sampling distribution of $\bar x_1-\bar x_2$

$$
\mu_{\bar x_1-\bar x_2}=\mu_1-\mu_2,
\qquad
\sigma_{\bar x_1-\bar x_2}=
\sqrt{\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}}.
$$

两组分别检查随机化、10% 条件和正态或大样本条件，还要确认两组相互独立（independent groups assumption）。两组的样本均值都近似正态时，它们的差也近似正态。

## t distribution 与均值的置信区间

$t$ 分布以 $0$ 为中心，对称。与标准正态分布相比，$t$ 分布的尾部面积更大。单样本均值推断中，自由度 $df=n-1$。随着自由度增加，曲线中央的峰变高，尾部面积减小，分布逐渐接近标准正态分布。

临界值 $t^*$ 表示为达到指定的置信水平，区间需要从点估计值向两侧各延伸多少个标准误。

### One-sample t interval for a population mean

$$
\bar x\pm t^*\frac{s_x}{\sqrt n},
\qquad ME=t^*\frac{s_x}{\sqrt n}.
$$

用 **invT(area, df)** 求 $t^*$。例如置信水平为 $95\%$，$n=12$ 时，$df=11$，左侧累积面积为 $0.975$，输入 **invT(0.975, 11)**。

条件：

1. Random：随机抽样或随机分配。
2. 10% condition：不放回抽样时，检查样本占总体的比例。
3. Normal / large sample：总体正态或样本量足够大。小样本时可画图检查有无明显偏斜（strong skewness）和离群值（outliers）。

### 简答题：如何写出置信区间

1. **State**：We will construct a $C\%$ confidence interval for $\mu$. 在题目情境中定义 $\mu$。
2. **Plan**：说明使用 one-sample $t$ interval for a population mean。
3. **Conditions**：逐条检查条件。
4. **Calculate**：给出区间的计算过程和上下限。
5. **Conclude**：We are $C\%$ confident that the interval from $a$ to $b$ captures the true population mean.

若双侧检验的原假设为 $H_0:\mu=14$，而 $14$ 落在对应置信区间之外，则拒绝 $H_0$，有充分证据支持 $\mu\ne14$。

### Margin of error 与样本量

为了把误差控制在目标上限 $ME$ 内，先看给出的是 $\sigma$ 还是 $s_x$：

- 已知总体标准差 $\sigma$：$z^*\dfrac{\sigma}{\sqrt n}\le ME$。
- 使用样本标准差 $s_x$：$t^*\dfrac{s_x}{\sqrt n}\le ME$。

## One-sample t test for a mean

对 $H_0:\mu=\mu_0$，检查随机化、10% 条件及正态或大样本条件，计算

$$
t=\frac{\bar x-\mu_0}{s_x/\sqrt n},\qquad df=n-1.
$$

![单样本 t 检验。备择假设为大于或小于时分别取右尾或左尾，不等于时取两尾。](markdown-assets/mean-test-tails.svg)

| 备择假设 | P-value 对应的区域 |
| --- | --- |
| $H_a:\mu>\mu_0$ | $t$ 右侧的面积 |
| $H_a:\mu<\mu_0$ | $t$ 左侧的面积 |
| $H_a:\mu\ne\mu_0$ | $-\lvert t\rvert$ 左侧与 $\lvert t\rvert$ 右侧的面积之和 |

### 简答题：如何写出假设检验

- 写出 $H_0$、$H_a$，用 “where $\mu$ is …” 说明总体均值的含义，再写出显著性水平 $\alpha$。
- 在 **Calculate** 中给出 $\bar x$、$s_x$、$df$、$t$ 和 P-value。
- 若 P-value $\le\alpha$，拒绝 $H_0$。结果具有统计显著性（statistically significant），有充分证据支持 $H_a$。
- 若 P-value $>\alpha$，无法拒绝 $H_0$，证据不足以支持 $H_a$。

题目若问某个因素是否 **causes** 某种结果，应判断研究是否为随机比较实验（randomized comparative experiment）。随机分配处理的比较实验可以支持因果推断。

## Two-sample t procedures for the difference between two means

### Two-sample t interval

$$
(\bar x_1-\bar x_2)\pm t^*
\sqrt{\frac{s_1^2}{n_1}+\frac{s_2^2}{n_2}}.
$$

两组样本分别检查随机化、10% 条件及正态或大样本条件，并确认两组相互独立。

### Two-sample t test

在 $H_0:\mu_1-\mu_2=0$ 下，

$$
t=\frac{(\bar x_1-\bar x_2)-0}
{\sqrt{\dfrac{s_1^2}{n_1}+\dfrac{s_2^2}{n_2}}}.
$$

根据备择假设确定尾部，计算 P-value，和显著性水平比较后结合题意作出结论。

## Paired data（配对数据）

Paired data result from recording two values of the same quantitative variable for each individual or for each pair of similar individuals.

配对数据与独立双样本的区别在于，同一对中的两个测量值彼此相关。先按统一的顺序计算每一对的差值，再对这些差值做单样本 $t$ 推断。

### Conditions

1. **Random**：随机抽样或随机分配。
2. **10% condition**：若不放回抽取配对，检查 $n_{\mathrm{diff}} \le 0.1N_{\mathrm{diff}}$。这里 $n_{\mathrm{diff}}$ 是配对数。
3. **Normal / large sample**：检查差值的分布。配对数 $n_{\mathrm{diff}}\ge30$ 时通常可以使用大样本近似；样本较小时画图检查差值有无强偏斜和离群值。
4. **Paired data assumption**：确认两次测量能一一配对，各对之间独立。

### One-sample t interval for a mean difference

$$
\bar x_{\mathrm{diff}}\pm t^*
\frac{s_{\mathrm{diff}}}{\sqrt{n_{\mathrm{diff}}}}.
$$

### One-sample t test for a mean difference

若 $H_0:\mu_{\mathrm{diff}}=0$，则

$$
t=\frac{\bar x_{\mathrm{diff}}-0}
{s_{\mathrm{diff}}/\sqrt{n_{\mathrm{diff}}}}.
$$
