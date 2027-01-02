# AP Macroeconomics Review Notes

## 1. GDP

### 1.1 Definition

Gross domestic product (GDP) is the market value of all final goods and services produced within a country in a given period of time.

### 1.2 三种计算方式

选择题可能给出五个选项，要求识别哪一种计算方法能正确得到 GDP。

1. **Expenditures approach**：Add up all the spending on final goods and services produced in a given year.
2. **Income approach**：Add up all the income earned from the production of final goods and services in a given year.
3. **Value-added approach**：Add up the dollar value added at each stage of the production process.

**支出法**

$$
\mathrm{GDP}=C+I+G+NX.
$$

给出表格时，只将符合下列定义的项目计入 GDP。

| 项目 | 含义 |
| --- | --- |
| $C$：Consumption | Total spending by households on goods and services，家庭消费支出 |
| $I$：Investment | Capital equipment（机器、工具等）、structures（厂房、办公楼、新建住房等）、inventories（已生产但尚未出售的存货） |
| $G$：Government spending | 政府对商品和服务的购买支出 |
| $NX$：Net exports | Exports − Imports，即出口减进口 |

**购买股票、债券等金融资产不计入这里的 Investment。** 今年生产、明年售出的产品计入今年的 GDP，尚未售出的部分算作存货投资（inventory investment）。

### 1.3 Real GDP、Nominal GDP 与 GDP deflator

- **Nominal GDP**：当年价格 $P$ 乘当年数量 $Q$，再对所有最终产品求和。
- **Real GDP**：基年价格 $P$ 乘当年数量 $Q$，再求和。

**例题**　下表以 2011 年为基年，价格单位为美元。

| Good | 2011 $P$ | 2011 $Q$ | 2012 $P$ | 2012 $Q$ | 2013 $P$ | 2013 $Q$ |
| --- | --- | --- | --- | --- | --- | --- |
| Good A | 30 | 900 | 31 | 1000 | 36 | 1050 |
| Good B | 100 | 192 | 102 | 200 | 100 | 205 |

**A. Compute nominal GDP in 2011.**

$$
30\times900+100\times192=46{,}200.
$$

**B. Compute real GDP in 2012.**

$$
30\times1000+100\times200=50{,}000.
$$

**GDP 平减指数**

$$
\text{GDP deflator}=100\times\frac{\text{Nominal GDP}}{\text{Real GDP}}.
$$

平减指数可以衡量物价水平，记得乘 $100$。已知名义 GDP、实际 GDP、平减指数中的任意两个，都能利用这个公式求出第三个。

用平减指数计算通胀率：

$$
\text{Inflation rate}
=\frac{\text{Deflator}_{t}-\text{Deflator}_{t-1}}{\text{Deflator}_{t-1}}\times100\%.
$$

若比较当年与基年，分母用基年指数。若比较今年与去年，则用去年的指数，不能一见到 base year 就直接除以 $100$。

### 1.4 Circular flow diagram

![家庭、企业、金融市场、政府和国外部门之间的收入、支出、漏出和注入](../../markdown-assets/ap-macroeconomics-review-notes/image5.svg)

**家庭与企业之间的资金流向**

- Firms → factor incomes（wages, rents, interest, profit）→ households。
- Households → consumer expenditure（spending on goods and services）→ firms。

| 部门 | Leakages：家庭的资金流出 | Injections：流向企业的资金 |
| --- | --- | --- |
| Financial markets | Saving | Investment |
| Government | Taxes | Government spending |
| Other countries | Spending on imports | Spending on exports |

![要素市场与产品市场中的实物流和货币流](../../markdown-assets/ap-macroeconomics-review-notes/image6.svg)

**要素市场和产品市场**

- Households → land, labour, capital, entrepreneurship → resource markets → firms。
- Firms → costs of production → resource markets → household income → households。
- Firms → goods and services → product markets → households。
- Households → household expenditure → product markets → revenues → firms。

| Factors of production | Factor payments |
| --- | --- |
| Land | Rent |
| Labor | Wages |
| Capital | Interest |
| Entrepreneurship | Profit |

## 2. CPI & Inflation

### 2.1 How the CPI Is Calculated

消费者物价指数（Consumer Price Index, CPI）用一篮子固定的消费品和服务衡量物价水平。

1. **Fix the basket.** The Bureau of Labor Statistics (BLS) surveys consumers to determine what is in the typical consumer's shopping basket.
2. **Find the prices.** The BLS collects price data for all the goods and services in the basket.
3. **Compute the basket's cost.** Use the prices to compute the total cost of the basket.
4. **Choose a base year and compute the index.** 用当年购买同一篮子商品和服务的成本除以基年成本，再乘 $100$。
5. **Compute the inflation rate.** 求 CPI 相对上一期变化的百分比。

$$
\mathrm{CPI}_t=100\times\frac{\text{Cost of basket in year }t}{\text{Cost of basket in base year}},
$$

$$
\text{Inflation rate}
=\frac{\mathrm{CPI}_t-\mathrm{CPI}_{t-1}}{\mathrm{CPI}_{t-1}}\times100\%.
$$

### 2.2 Problems with the CPI

- **Substitution bias**：产品价格变化速度不一，消费者倾向改买更便宜的产品。固定篮子没有及时反映替代行为，可能高估生活成本的上升。
- **Introduction of new goods**：新产品出现，原有篮子未及时更新，可能高估生活成本的上升。
- **Unmeasured quality change**：商品质量变化难以充分衡量。

### 2.3 Real vs. Nominal Interest Rates

常用近似公式：

$$
\text{Real interest rate}\approx\text{Nominal interest rate}-\text{Inflation rate}.
$$

### 2.4 Unemployment

**Labor force（劳动力）**

$$
\text{Labor force}=\text{Employed}+\text{Unemployed}.
$$

失业者是没有工作、能够工作并正在积极找工作的人。没有工作且不再找工作的人，通常归为 Not in the labor force（非劳动力人口）。

**Unemployment rate（失业率）**

$$
\text{Unemployment rate}=\frac{\text{Unemployed}}{\text{Labor force}}\times100\%.
$$

**Labor force participation rate（劳动参与率）**

$$
\mathrm{LFPR}=\frac{\text{Labor force}}{\text{Adult population}}\times100\%.
$$

失业率的分母是劳动力人口，劳动参与率的分母是成年人口。失业者放弃找工作，Unemployed 和 Labor force 各减少一人，只要还有就业者，失业率就会下降。全职改为兼职，仍计为 Employed。

**三种失业**

| 类型 | 例子 |
| --- | --- |
| Frictional unemployment（摩擦性失业） | 大学毕业生正在寻找第一份工作 |
| Structural unemployment（结构性失业） | 技术改变导致部分劳动者的职业技能不再符合需求 |
| Cyclical unemployment（周期性失业） | 经济衰退导致企业裁员 |

$$
\text{Natural rate of unemployment}
=\text{Structural unemployment rate}+\text{Frictional unemployment rate}.
$$

充分就业时，周期性失业率为零，自然失业率通常仍为正。

### 2.5 The Business Cycle

The national economy goes up and down like a roller coaster over time.

![实际产出随时间波动，显示高峰、谷底、衰退、复苏及正负产出缺口](markdown-assets/business-cycle.svg)

纵轴为 Real GDP，横轴为 Time。上升的趋势线代表充分就业产出，波动曲线代表实际 GDP。

- 高点为 Peak，低点为 Trough。
- 从高峰到谷底为 Recession（Contraction），从谷底到下一个高峰为 Recovery（Expansion）。
- 实际 GDP 高于充分就业产出时存在 Positive output gap；低于充分就业产出时存在 Negative output gap；两者相等时为 Full employment。

读图时，既要能从给定的点判断所处阶段、是否充分就业及缺口类型，也要能根据条件反过来找到对应的点。

### 2.6 CPI 和 GDP deflator 的区别

| 比较项目 | CPI | GDP deflator |
| --- | --- | --- |
| Imported consumer goods（进口消费品） | 计入消费篮子中的进口商品 | 不计入 |
| Capital goods（资本品） | 不计入 | 国内生产的最终资本品计入 |
| The basket（商品和服务组合） | 固定的消费篮子 | 当期国内生产的最终商品和服务 |

当不同商品的价格变化幅度不同时，两种指数的变化就可能不同。例如，进口牛仔裤涨价只直接影响 CPI；国内生产的工业机器涨价只直接影响 GDP deflator。

### 2.7 Costs of Inflation：意外通胀

在固定名义利率下，若实际通胀率高于预期：

| 受损者（Hurt by inflation） | 受益者（Helped by inflation） |
| --- | --- |
| Lenders，按固定利率借出资金的人 | Borrowers，按固定利率借入资金的人 |
| 固定收入者 | 产品价格上涨快于资源价格上涨的企业 |
| 持有固定名义金额储蓄的人 | |

若实际通胀率低于预期，借款人与贷款人的得失方向相反。例如，预期通胀率为 $5\%$，实际只有 $2\%$。虽然物价仍然上涨，贷款人（lender）相对预期受益。

## 3. Aggregate Demand & Aggregate Supply

### 3.1 Aggregate Demand (AD)

$$
AD=C+I+G+NX.
$$

**沿 AD 曲线移动**

![物价从 P₁ 升到 P₂ 时，沿 AD 曲线的需求量从 Y₁ 降至 Y₂](markdown-assets/aggregate-demand.svg)

物价水平 $P$ 上升时，商品和服务的需求量下降。三个原因分别对应 $C$、$I$ 和 $NX$：

- **Wealth effect**：实际购买力下降，消费 $C$ 减少。
- **Interest-rate effect**：利率上升，投资 $I$ 减少。
- **Exchange-rate effect**：出口减少、进口增加，净出口 $NX$ 减少。

上述变化由物价水平变化引起，表现为**沿同一条 AD 曲线移动**。

**AD shifters**

在相同的物价水平下，若某项自主支出增加，则 AD 右移；减少则左移。

| 项目 | 变化 | AD 的移动 |
| --- | --- | --- |
| $C$ | Consumer confidence 下降，或 income tax 增加，消费减少 | 左移 |
| $I$ | Real interest rate 下降，企业借钱购买设备的成本降低，投资增加 | 右移 |
| $G$ | 政府增加国防开支 | 右移 |
| $NX$ | 本币升值，出口减少、进口增加 | 左移 |

贸易伙伴陷入衰退时，对方的进口减少，也就是本国的出口减少。

### 3.2 Multipliers

**边际消费倾向与边际储蓄倾向**

$$
\mathrm{MPC}=\frac{\Delta\text{Consumption}}{\Delta\text{Disposable income}},
\qquad
\mathrm{MPS}=\frac{\Delta\text{Saving}}{\Delta\text{Disposable income}}.
$$

$$
\mathrm{MPC}+\mathrm{MPS}=1.
$$

给出数据表时，取两行的差再相除。分子与分母都使用变化量。

**三个乘数**

| 乘数 | 公式 |
| --- | --- |
| Spending multiplier | $1/\mathrm{MPS}=1/(1-\mathrm{MPC})$ |
| Tax multiplier | $-\mathrm{MPC}/\mathrm{MPS}$ |
| Transfer multiplier | $\mathrm{MPC}/\mathrm{MPS}$ |

$C$、$I$、$G$、$NX$ 的初始自主支出变化用支出乘数。注意税收乘数是负的。

**例**　$\mathrm{MPC}=0.8$，减税 100 美元。

- Initial change in consumption：消费最初增加 $100\times0.8=80$ 美元。
- Maximum change in Real GDP：实际 GDP 最多增加 $80\times5=400$ 美元。也可以直接使用税收乘数，$(-100)\times(-4)=400$。
- 若政府直接购买 100 美元的商品，实际 GDP 最多增加 $100\times5=500$ 美元。

### 3.3 Short-Run Aggregate Supply (SRAS)

**为什么 SRAS 向右上方倾斜？**

- **Sticky wages**：产品涨价了，工资合同已经签好，企业愿意多生产。
- **Sticky prices**：别的店涨价了，这家还没改价，商品相对便宜，所以卖得更多。
- **Misperceptions**：物价普遍上涨，厂商却以为只有自己产品的价格上涨。

$$
Y=Y_N+a(P-P_E),\qquad a>0.
$$

$P$ 是实际物价水平，$P_E$ 是预期物价水平，$Y_N$ 是潜在 GDP。若预期物价水平为 $100$，实际为 $110$，括号内的差为正，所以 $Y>Y_N$。

![SRAS 与预期价格：P 低于预期时产量低于潜在产量，高于预期时则反之](markdown-assets/short-run-supply.svg)

**让 SRAS 移动的三个因素：RAP**

| 记忆 | 因素 | 例子 |
| --- | --- | --- |
| R | Resource prices | 工资、油价上涨，生产成本增加，SRAS 左移 |
| A | Actions of government | 增加生产税，SRAS 左移；给生产者补贴，SRAS 右移 |
| P | Productivity | 相同时间内能生产更多产品，单位成本降低，SRAS 右移 |

政府出钱购买农产品会增加 $G$，使 AD 右移；给农民生产补贴，则使 SRAS 右移。

**区分实际物价与预期物价**

- Price level 上升，沿 SRAS 曲线移动。
- Expected price level 上升，工人要求更高的工资，SRAS 左移。

### 3.4 Long-Run Aggregate Supply (LRAS)

长期内工资和价格都能调整。即使两者都翻倍，只要生产能力不变，长期产量就不变。因此 LRAS 在潜在产量处是竖直的。

将 LRAS 与生产可能性曲线（PPC）联系起来。两者移动的原因包括：

1. Change in resource quantity or quality，资源数量或质量发生变化。
2. Change in technology，技术发生变化。

例如，机器或工人增多、技术进步，会使 LRAS 右移、PPC 外移。单纯的油价暂时上涨使 SRAS 左移，不必同时移动 LRAS。

### 3.5 Equilibrium in the AD–AS Model

![长期均衡时 AD、SRAS 和 LRAS 相交，价格等于预期价格，产量等于潜在产量](markdown-assets/long-run-equilibrium.svg)

纵轴为 Price level，横轴为 Real GDP。AD 和 SRAS 的交点决定当前的价格与产量。从交点向下投影即可读出当前产量。LRAS 位于潜在产量 $Y_N$。

| AD 与 SRAS 的交点 | 产出缺口 | 产量 | 失业率 |
| --- | --- | --- | --- |
| LRAS 左边 | Recessionary gap，负产出缺口 | $Y<Y_N$ | 高于自然失业率 |
| LRAS 右边 | Inflationary gap，正产出缺口 | $Y>Y_N$ | 低于自然失业率 |
| 三条线交于一点 | Full employment | $Y=Y_N$ | 等于自然失业率，周期性失业率为零 |

在长期均衡中，$P=P_E$，$Y=Y_N$。可以根据题目给出的失业率判断交点的位置，也可以从图上反推缺口与失业情况。

### 3.6 Changes in AD–AS in the Short Run

每次只移动一条曲线，观察新交点。短期内，实际 GDP 和失业率的变化方向通常相反。

| 曲线移动 | Price level | Real GDP | Unemployment |
| --- | --- | --- | --- |
| AD 右移 | ↑ | ↑ | ↓ |
| AD 左移 | ↓ | ↓ | ↑ |
| SRAS 右移 | ↓ | ↑ | ↓ |
| SRAS 左移 | ↑ | ↓ | ↑ |

**两种通胀**

- **Demand-pull inflation**：AD 右移，物价与产量一起上升。
- **Cost-push inflation**：SRAS 左移，物价上升，产量下降，失业率上升，出现滞胀（stagflation）。

如果原先处于充分就业，油价突然上涨，出现的是 recessionary gap。虽然物价上涨，产量却低于 $Y_N$。**判断缺口要看产量。**

### 3.7 Long-Run Self-Adjustment

题目常先问短期变化，再问没有政府干预（without government intervention）时经济将如何调整。两幅图中，A 都是原来的充分就业点，B 是短期均衡点，C 是最终的长期均衡点。

![需求减少和增加后的长期自我调整：A 为初始均衡，B 为短期均衡，C 为最终均衡](markdown-assets/self-adjustment.svg)

**左图：股市下跌，家庭减少消费**

- A → B：消费减少，AD 左移，物价和产量都下降，失业率上升。
- B → C：失业人数增多，名义工资下降，生产成本降低，SRAS 右移。

**右图：国外收入增加，对本国商品的需求增加**

- A → B：净出口增加，AD 右移，物价和产量都上升，失业率下降。
- B → C：企业难以招到工人，名义工资上升，SRAS 左移。

没有政府干预时，第二步移动 SRAS。AD 保持在冲击后的位置。

**长期变化要先明确比较起点。** 以左图为例：

- 如果题目说当前已存在 recessionary gap，就从 B 开始比较。B → C：实际 GDP 增加，物价水平下降。
- 如果题目问与消费下降前相比，就从 A 开始比较。A → C：实际 GDP 不变，物价水平下降。

**Consumption 与 investment 的长期差异**

购买衣服算 $C$，购买生产衣服的机器算 $I$。两种支出都能使 AD 在短期内右移。购买机器还会增加资本存量（capital stock），使未来的生产能力提高，推动 LRAS 右移。

短期内，如果名义工资没有变化而物价上涨，实际工资（real wage）就会下降。

### 3.8 Fiscal Policy

财政政策可通过政府购买、税收和转移支付调节总需求。若题目问政府如何让经济回到充分就业，就要考虑如何移动 AD。

| 当前缺口 | 财政政策 | 措施与方向 |
| --- | --- | --- |
| Recessionary gap | Expansionary fiscal policy | 增加 $G$、减税或增加转移支付，使 AD 右移 |
| Inflationary gap | Contractionary fiscal policy | 减少 $G$、加税或减少转移支付，使 AD 左移 |

**Minimum change in government spending / taxes**

![在物价水平为 100 的水平 AS 上，AD 右移使实际 GDP 从 1000 增加到 1400](markdown-assets/spending-multiplier.svg)

图中政府增加 100 美元的购买支出，实际 GDP 从 1000 增加到 1400。支出乘数为

$$
\frac{1400-1000}{100}=4.
$$

反过来求弥补产出缺口所需的最小政策变化量，用缺口绝对值除以相应乘数的绝对值：

$$
\lvert\Delta\text{Policy}\rvert_{\min}
=\frac{\lvert\text{Output gap}\rvert}{\lvert\text{Multiplier}\rvert}.
$$

**例**　经济距离充分就业还差 400 美元，$\mathrm{MPC}=0.75$。支出乘数为 $4$，税收乘数为 $-3$，转移支付乘数为 $3$。

- 增加政府购买：$400/4=100$ 美元。
- 减税：$400/3\approx133.33$ 美元。
- 增加转移支付：同样约为 $133.33$ 美元。

减税和政府直接购买使用的乘数不同，不能都除以 $4$。

### 3.9 Automatic Stabilizers

**Progressive income tax**（累进所得税）和 **unemployment benefits**（失业救济金）是常见的自动稳定器。经济衰退时，收入下降，缴税额也随之下降；领取失业救济金的人增多，从而缓和消费下降的幅度。

如果题目中的选项都说政府多发了失业救济金，要看多发的原因：

- 失业人数增加，按原来的规定就要多发，属于 **automatic stabilizer**。
- 国会刚刚通过法案，提高每个人能领取的金额，属于 **discretionary fiscal policy**（相机抉择的财政政策）。
