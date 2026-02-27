# DX7 资料梳理情况报告

## 1. 概览 (Overview)
目前在 `raw_material` 目录下共收集了 77 个 Markdown 文件（编号 00-87，部分缺失）。这些文件包含了从历史背景、技术架构、用户操作到经典音色和现代复刻的各类信息。

## 2. 资料分类与质量评估 (Classification & Quality)

### A. 核心历史与文化 (History & Culture)
| 编号 | 来源 | 主要内容 | 质量 |
| :--- | :--- | :--- | :--- |
| 00 | Yamaha Hub | John Chowning 访谈：FM 合成器的诞生 | 极高 |
| 02 | Sound On Sound | FM 合成器的起源、早期的 GS1 和 DX1 | 高 |
| 03 | Wikipedia | DX7 综合词条：技术、销售、影响力 | 高 |
| 09 | Yamaha Hub | 研发历程：半导体技术与界面的突破 | 高 |
| 11 | 5 Magazine | 80 年代流行音乐中的 DX7 现象 | 中 |
| 12 | Priceonomics | John Chowning 的个人传记与斯坦福专利背景 | 高 |
| 27 | Megan Lavengood | **深度研究**：DX7 对 80 年代音响美学的影响 | **极高** |
| 34 | Yamaha Hub | 雅马哈公司史：从风琴修理商到数字巨头 | 高 |

### B. 深度技术分析 (Technical Deep Dive)
| 编号 | 来源 | 主要内容 | 质量 |
| :--- | :--- | :--- | :--- |
| 05 | Ken Shirriff (Righto) | **核心技术分析**：芯片逆向工程、对数/指数运算实现 | **极高 (已修复)** |
| 18 | ajxs.me | 硬件/软件架构分析（OPS/EGS 芯片、算法实现） | 极高 |
| 53 | Wikipedia | YM2612 (OPN2) 芯片分析：世嘉五代与 DX7 的技术关联 | 高 |
| 61 | GitHub Gist | 雅马哈全系列 FM 芯片（OPM, OPN, OPL 等）规格列表 | 高 (工具书) |

### C. 操作、编程与进阶 (Programming & Operation)
| 编号 | 来源 | 主要内容 | 质量 |
| :--- | :--- | :--- | :--- |
| 13 | Yamaha Black Boxes | CSDX 原型机信息与 DX1 的设计演进 | 中 |
| 26 | Muzines (SOS 92) | **入门与实操**：FM 原理、算法选择、MIDI 限制 | **极高** |
| 28 | Taraswolf | 产品设计评论：棕色机身、薄膜按键的美学评价 | 中 |
| 35 | Wikipedia | CX5M：内置 FM 合成器的 MSX 电脑 | 中 |
| 39 | Matrixsynth | Jellinghaus DX 编程器（超大旋钮控制器） | 低 (拍卖信息) |
| 59 | VSE Forum | 微调 (Micro-tuning) 与 Grey Matter E! 扩展板讨论 | 高 |
| 64 | Matrixsynth | Grey Matter E! 升级包内容与说明书清单 | 中 |

### D. 音色与经典范例 (Sounds & Presets)
| 编号 | 来源 | 主要内容 | 质量 |
| :--- | :--- | :--- | :--- |
| 30 | Synthmania | DX7 工厂预设音色列表及其特点描述 | 高 |
| 48 | Bobby Blues | **经典歌曲范例**：列举哪些歌曲使用了哪些具体预设 | **极高** |
| 63 | Solyaris | 393 个原创补丁（DX7II 专用，Techno/Ambient 风格） | 中 |

### E. 现代复刻与收藏 (Modern Clones & Market)
| 编号 | 来源 | 主要内容 | 质量 |
| :--- | :--- | :--- | :--- |
| 54 | Digital Synth | 现代克隆、插件、AI驱动的音色生成项目 | 中 |
| 81-87 | Spotify | 与 DX7 相关的音轨列表 | 链接 |

## 3. 问题与失效链接 (Issues)

### 失效或内容为空的文件 (Empty/Failed)
以下文件抓取失败，内容仅包含 URL 或显示 "None"：
- **01**: ethw.org (Yamaha DX-7)
- **04**: ccrma.stanford.edu (FM synthesis paper pdf) - **PDF 无法直接抓取**
- **10**: CCRMA FM Synthesis page
- **14**: Synthtopia
- **31**: Archive.org (Service Manual)
- **38**: synthxl.com
- **49**: Reddit
- **50**: Youtube (视频内容无法直接转文字)
- **78, 80**: matrixsynth 等

### 重复内容 (Duplicates)
- 多篇 Wikipedia 文章有内容重叠。
- Matrixsynth 的多篇文章关于拍卖信息，价值较低。

## 4. 下一步建议 (Next Steps)
1. **PDF 处理**: 针对 04 (Chowning 论文) 和 31 (维修手册)，需要采用专门的 PDF 解析方式或手动下载。
2. **精简去重**: 删除拍卖类的低信息量文件（如 39, 64 等），合并 Wikipedia 的核心部分。
3. **内容提炼**: 重点整理 A 类和 D 类资料，为网站构建“历史墙” (History Wall) 和“音色实验室” (Sound Lab)。
4. **缺失补全**: 已修复 05 (Righto 逆向工程)，这是目前最顶尖的底层技术资料之一。
