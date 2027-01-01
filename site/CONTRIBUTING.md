# 上传资料与 PDF 元数据

旧资料存放在根目录的 `26/`。27 批资料按课程存放在 `27/<课程代码>/`，例如 `27/ap-chemistry/`。学科、课程和资料类型由 PDF 元数据或目录配置决定。提交到 `main` 后，GitHub Actions 自动扫描并部署。

需要保留未经改写的原始 PDF 时，也可以在 `site/config/catalog.json` 的 `files` 映射中补充课程、标题和关键词。含有稳定 ID 的完整 ARC 内嵌记录优先；未标注 PDF 使用映射中的明确字段，并继续从 PDF 读取页数和预览能力。这样导入后的下载文件与原文件字节一致。

## View Now 的 Markdown 正文

每份资料的 **View Now** 会打开独立 Markdown 阅读页。没有正文时显示 `Content coming soon.`，不会自动改写或识别原 PDF / Word。

将同名 `.md` 放在原文件所在的目录，提交后会自动关联。例如 `g10-calculus-bc-midterm-notes.pdf` 对应 `g10-calculus-bc-midterm-notes.md`。独立上传的 `.md` 也可直接作为资料展示。

正文支持标题、列表、表格、引用、代码块、链接和图片。图片等相对路径以 `.md` 所在目录为准。无属性的 `<br>`、`<sub>`、`<sup>`、`<u>` 可用于换行、上下标和下划线；其余 HTML 标签作为文字展示，不执行脚本。

公式使用 `$...$`（行内）或 `$$...$$`（独立公式），由本地 KaTeX 显示；化学式支持 `\ce{H2O}` 等 mhchem 记号。转写应逐页核对原件，保留完整例题、表格和必要插图。署名保留在资料元数据和原文件中。无法辨认、缺页、截断和核对过程记录在维护用的核对记录中；正文省略无法完整恢复的片段，不能凭常识补写。

Markdown 正文只保留复习内容。省略笔记日期、课次流水号、扫描全能王 / CamScanner 等扫描水印、重复页眉页脚、推广语和与知识点无关的个人闲话；日期后有知识点标题时只去掉日期。题目中的日期、历史事件时间、公式数值和章节编号属于正文，不能按日期格式批量删除。转写说明、批注所在位置、辨认过程、缺段说明、页码注释和仅用于核对的截图也不放进正文。有用的批注整理为带有知识点名称的复习要点，原文件不改动。

复习插图优先用真正的 SVG 图元和文字重绘，以教学含义一致为准：保留函数关系、公式、数据、坐标、箭头方向和必要的角色信息，字体、排版与配色可以调整。装饰照片可以改为相应知识点示意，不复制水印与截图界面；不要把原位图嵌入 SVG 冒充重绘。每张重绘图都须实际渲染并对照原图核对，原图片和原文件保留。

## 给 PDF 标注

在仓库根目录先安装依赖：

```sh
python -m pip install -r site/requirements.txt
```

下面的命令保留原文件，并生成可上传的标注版。输出文件必须使用一个尚不存在的路径。

```sh
python site/scripts/pdf_metadata.py write "原始复习指南.pdf" --output "27/physics-em/electrostatics-review.pdf" --title "静电学复习指南" --course physics-em --type review-guide --author "联合复习公社" --keywords "静电学" "Coulomb" "electric field" --grade G12 --exam-board AP --languages zh-CN en --updated 2027-01-01
```

`--course` 自动确定所属学科。没有对应课程时，直接指定学科，例如 `--subject chemistry`。未填标题时使用原 PDF 标题或文件名；未填类型时标注工具默认 `review-guide`。作者、年级、考试体系、语言、关键词、更新时间都是可选的，未填写的实际信息不会编造。首次标注自动生成稳定 ID；再次标注会保留 ID，所以文件改名后资料身份不变。同一 ID 不能同时用于上传目录里的两个文件。

读取标注：

```sh
python site/scripts/pdf_metadata.py read "27/physics-em/electrostatics-review.pdf"
```

整批检查：

```sh
python site/scripts/pdf_metadata.py scan uploads
```

## 编码表

| 学科编码 | 页面显示 |
| --- | --- |
| `mathematics` | Mathematics |
| `physics` | Physics |
| `chemistry` | Chemistry |
| `biology` | Biology |
| `economics` | Economics |
| `computer-science` | Computer Science |
| `chinese` | Chinese |
| `english` | English |
| `history` | History |
| `psychology` | Psychology |
| `humanities` | Humanities |
| `test-preparation` | Test Preparation |
| `research-skills` | Research Skills |
| `general` | Unclassified |

| 课程编码 | 课程 | 学科 |
| --- | --- | --- |
| `g11-chinese-literature` | G11 Chinese | `chinese` |
| `g10-chinese-literature` | G10 Chinese | `chinese` |
| `ap-calculus-bc` | Calculus BC | `mathematics` |
| `ap-chemistry` | Chemistry | `chemistry` |
| `ap-pre-calculus` | Precalculus | `mathematics` |
| `ap-english-literature` | English language+Literature | `english` |
| `ap-psychology` | Psychology | `psychology` |
| `ap-physics-1` | Physics 1 | `physics` |
| `ap-microeconomics` | Microeconomics | `economics` |
| `ap-macro` | Macroeconomics | `economics` |
| `ap-computer-science-principles` | Computer Science Principles | `computer-science` |
| `ap-biology` | Biology | `biology` |
| `ap-computer-science-a` | Computer Science A (CSA) | `computer-science` |
| `ap-physics-c-m` | G11 AP Physics C: Mechanics | `physics` |
| `physics-em` | G11 AP Physics C: E&M | `physics` |
| `ap-statistics` | G11 Statistics | `mathematics` |
| `g11-anatomy` | G11 Anatomy | `biology` |
| `g11-advanced-english` | G11 Advanced English | `english` |

| 类型编码 | 页面显示 |
| --- | --- |
| `review-guide` | Review Guide |
| `course-notes` | Course Notes |

资料类型只使用以上两种。旧记录中的 `practice-set` 归入 `review-guide`，`reference` 和 `resource` 归入 `course-notes`；兼容读取旧 PDF 内部编码，不会重写原文件。

新增课程或学科只需编辑 `site/config/catalog.json` 的注册表。不要修改既有编码的含义；显示名称可以调整。

课程名称和顺序以 `ARC_2027S1_Mid_已完善(2).xlsx` 的 `2027 S1 Mid!B4:B20` 为准。`courseImport` 记录来源和校验值。旧年级/AP 编码通过 `courseAliases` 指向当前课程，旧链接和 PDF 内部编码继续可用；不会因此重写原文件或改动资料原有年级。新增资料请使用上表中的当前编码。

G11 Advanced English 为追加的独立课程，来源是 Winnie Wei 的 G11 Adv English Guide Notes，与 English language+Literature 分开收录。原表格中的 17 门课程及其顺序保留。

## 文件内部存储方式

完整记录写入 PDF Info 字典的 `/WLSAARC`，同时同步到 XMP 的 `arc:record`。自定义命名空间是 `https://wlsa-arc.github.io/ns/material/1.0/`。记录是 Unicode JSON：XMP 使用 UTF-8，Info 使用 PDF 的字符串编码。它支持中文、数组和引号，版本由 `schemaVersion` 标识。输入示例：

```json
{
  "schemaVersion": 1,
  "title": "静电学复习指南",
  "author": "联合复习公社",
  "subject": "physics",
  "course": "physics-em",
  "type": "review-guide",
  "description": "电场、库仑定律与高斯定律。",
  "keywords": ["静电学", "Coulomb", "Gauss"],
  "grade": "G12",
  "examBoard": "AP",
  "languages": ["zh-CN", "en"],
  "updated": "2026-10-13"
}
```

PDF 普通属性中的 Title、Author、Subject、Keywords 也会同步写入，方便常规编辑器查看。需要一次填写很多字段时，可把上面的 JSON 存成临时文件，再使用 `--metadata "标注.json"`；标注后只需上传 PDF，不需要把 JSON 一起上传。新资料省略 `id`，工具会生成并写入 `arc-...` 唯一标识；不要把一个已有 ID 复制给不同资料。

读取优先级为完整 ARC 记录（Info / XMP）→ 普通 PDF 属性中的明确编码 → 未分类。Info 与 XMP 的 ARC 记录不一致、未知编码或学科与课程冲突会报错，避免发布错误分类。请用标注工具修改完整记录；仅修改普通标题不会覆盖已经存在的 ARC 记录。

没有完整 ARC 记录的旧 PDF，也可以通过普通属性分类：Subject 填 `physics` 或 `Physics`，Keywords 填 `电场; arc.course=physics-em; arc.type=course-notes`。这些字段只有明确写出编码时才被识别，正文不会被扫描或当作执行指令。没有日期标注时不使用文件修改时间冒充资料更新时间。

标注工具将结果保存为新 PDF，保留页面、字体、正文、表单和原有其他元数据；并重新打开检查正文流与页面尺寸一致。加密 PDF 需要先解锁再标注；有签名字段的 PDF 需要使用未签名原件。上传的加密 PDF 可以下载，但不会生成无法打开的在线预览入口。

## 非 PDF 与本地预览

HTML、Markdown、TXT、DOCX、PPTX、XLSX、ZIP 按同样方式存放。`site/config/catalog.json` 的 `files` 使用发布路径作为键。`26/` 对应 `uploads/`，`27/` 对应 `uploads/27/`。没有标注的文件归入未分类。

```json
"uploads/27/ap-physics-c-m/mechanics-notes.md": {
  "title": "力学课堂笔记",
  "subject": "physics",
  "course": "ap-physics-c-m",
  "type": "course-notes"
}
```

在 `site/` 中运行：

```sh
npm ci
python -m pip install -r requirements.txt
npm run build
python -m http.server 4173 --directory _site
```

打开 `http://localhost:4173/`。浏览器验证使用 `npx playwright install chromium` 和 `npm test`，涵盖元数据双写读取、改名后的 ID、分类验证、正文逐页渲染一致性，以及搜索、下载、阅读器和手机布局。测试资料会自动清除，不作为正式复习资料收录。
