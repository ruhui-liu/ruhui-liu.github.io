'use strict';
// Public academic profile and bibliography.
globalThis.CV_DATA = {
  "profile": {
    "name": "Ruhui Liu",
    "nameZh": "刘汝晖",
    "email": "liuruhui@cloud.nthu.edu.tw",
    "github": "https://github.com/ruhui-liu",
    "aminer": "https://www.aminer.cn/profile/638b6e6fcba47807f61b79d2",
    "updated": "2026-12-29",
    "cvEn": "assets/Ruhui_Liu_CV_English_Public.pdf?v=20261230",
    "cvZh": "assets/Ruhui_Liu_CV_Chinese_Public.pdf?v=20261230"
  },
  "projects": [
    {
      "id": "edram",
      "group": "memarc",
      "date": {
        "en": "Nov 2026 – Present",
        "zh": "2026.11 – 至今"
      },
      "title": {
        "en": "Gain-cell eDRAM for edge LLMs",
        "zh": "面向边缘大模型的增益单元 eDRAM"
      },
      "papers": [],
      "label": "GC-eDRAM"
    },
    {
      "id": "state",
      "group": "memarc",
      "date": {
        "en": "Nov 2026 – Present",
        "zh": "2026.11 – 至今"
      },
      "title": {
        "en": "State caching for linear attention",
        "zh": "线性注意力大模型的状态缓存与近存计算"
      },
      "papers": []
    },
    {
      "id": "compiler",
      "group": "memarc",
      "date": {
        "en": "Jun 2025 – Present",
        "zh": "2025.06 – 至今"
      },
      "title": {
        "en": "Analog CIM compiler and reusable IP",
        "zh": "模拟存内计算编译器与可复用 IP"
      },
      "papers": []
    },
    {
      "id": "anchor",
      "group": "memarc",
      "date": {
        "en": "Jun 2025 – Nov 2026",
        "zh": "2025.06 – 2026.11"
      },
      "title": {
        "en": "ANCHOR for low-bit LLM inference",
        "zh": "面向低比特大模型推理的 ANCHOR 加速器"
      },
      "papers": [
        "S1"
      ],
      "label": "ANCHOR"
    },
    {
      "id": "blin",
      "group": "utokyo",
      "date": {
        "en": "Aug 2025 – Present",
        "zh": "2025.08 – 至今"
      },
      "title": {
        "en": "BLIN-CiM and push-pull SRAM",
        "zh": "BLIN-CiM 与推挽式 SRAM 存内计算"
      },
      "papers": [
        "A1",
        "S2"
      ],
      "label": "BLIN-CiM"
    },
    {
      "id": "hybrid",
      "group": "utokyo",
      "date": {
        "en": "Mar 2024 – Present",
        "zh": "2024.03 – 至今"
      },
      "title": {
        "en": "Hybrid-domain FP/INT SRAM CIM",
        "zh": "混合域 FP/INT SRAM 存内计算"
      },
      "papers": [
        "C1",
        "M1"
      ]
    },
    {
      "title": {
        "en": "Research Student: Neuromorphic Computing",
        "zh": "研究生阶段：神经形态计算"
      },
      "date": {
        "en": "Apr 2023 – Mar 2024",
        "zh": "2023.04 – 2024.03"
      },
      "id": "random",
      "group": "utokyo",
      "papers": [
        "J1",
        "C3"
      ]
    },
    {
      "title": {
        "en": "384-kb SRAM CIM Macro — TSMC 28-nm JDP",
        "zh": "384-kb SRAM CIM 宏单元 — TSMC 28-nm JDP"
      },
      "date": {
        "en": "Sep 2019 – Sep 2020",
        "zh": "2019.09 – 2020.09"
      },
      "id": "readout",
      "group": "nthu",
      "papers": [
        "C5",
        "J2"
      ]
    },
    {
      "title": {
        "en": "CIM-Based RNN Processor — TSMC 65-nm CMOS",
        "zh": "基于 CIM 的 RNN 处理器 — TSMC 65-nm CMOS"
      },
      "date": {
        "en": "Sep 2019 – Sep 2020",
        "zh": "2019.09 – 2020.09"
      },
      "id": "rnn",
      "group": "nthu",
      "papers": [
        "C4"
      ]
    },
    {
      "title": {
        "en": "64-kb SRAM CIM Macros — TSMC 28-nm JDP",
        "zh": "64-kb SRAM CIM 宏单元 — TSMC 28-nm JDP"
      },
      "date": {
        "en": "Sep 2018 – Sep 2019",
        "zh": "2018.09 – 2019.09"
      },
      "id": "transpose",
      "group": "nthu",
      "papers": [
        "C6",
        "C8",
        "C9"
      ]
    },
    {
      "title": {
        "en": "CIM-Based CNN Processor — TSMC 65-nm CMOS",
        "zh": "基于 CIM 的 CNN 处理器 — TSMC 65-nm CMOS"
      },
      "date": {
        "en": "Sep 2018 – Sep 2019",
        "zh": "2018.09 – 2019.09"
      },
      "id": "cnn",
      "group": "nthu",
      "papers": [
        "C7"
      ]
    }
  ],
  "publications": [
    {
      "id": "A1",
      "title": "BLIN-CiM: A Transposable SRAM Computation-in-Memory for Spiking Neural Networks with Bitline-Integrated Neurons and Winner-Triggered On-Chip Learning Support",
      "titleZh": "BLIN-CiM：面向脉冲神经网络的可转置 SRAM 存内计算，集成位线神经元并支持胜者触发的片上学习",
      "authors": "R. Liu, R. Zhang, Z. Zheng, N. Misawa, C. Matsui, and K. Takeuchi",
      "venue": "IEEE International Symposium on Circuits and Systems (ISCAS)",
      "short": "ISCAS",
      "year": 2027,
      "status": "accepted",
      "category": "conference",
      "project": "blin"
    },
    {
      "id": "S1",
      "title": "ANCHOR: A Digital CIM Accelerator Enabling Narrow-Width Computation via Heterogeneous Operand Representation for Low-Bit LLM Inference",
      "titleZh": "ANCHOR：通过异构操作数表示实现窄位宽计算的低比特大语言模型数字存内计算加速器",
      "authors": "R. Zhang, Y. Zhang, T. Mei, C. Pei, Y. Xiao, H. Yamauchi, and R. Liu",
      "correspondingAuthor": true,
      "venue": "ACM/IEEE Design Automation Conference (DAC)",
      "short": "DAC",
      "year": 2027,
      "details": "",
      "category": "submitted",
      "status": "submitted",
      "project": "anchor"
    },
    {
      "id": "S2",
      "title": "A 22 nm 1 Mb 3.3 fJ/SOP neuromorphic push-pull SRAM CiM macro with 7-level signed synapses, replica-trimmed charge and in-macro stochastic learning",
      "titleZh": "支持七级有符号突触、电荷副本校准和宏内随机学习的 22 nm、1 Mb 推挽式神经形态 SRAM 存内计算宏",
      "authors": "R. Liu, R. Zhang, Z. Zheng, T. Mei, A. Yamada, N. Misawa, C. Matsui, K. Nii, and K. Takeuchi",
      "venue": "IEEE Symposium on VLSI Technology and Circuits",
      "short": "VLSI",
      "year": 2027,
      "status": "submitted",
      "category": "submitted",
      "project": "blin"
    },
    {
      "id": "M1",
      "title": "A 22-nm FP8 SRAM Computation-in-Memory Macro With Exponent-Slot Scanning and Digital-Head/Analog-Tail Accumulation",
      "titleZh": "采用指数槽扫描和数字高位、模拟低位累加的 22 nm FP8 SRAM 存内计算宏",
      "authors": "R. Liu, Y. Zhang, R. Zhang, Z. Zheng, N. Misawa, C. Matsui, and K. Takeuchi",
      "venue": "IEEE Transactions on Circuits and Systems II: Express Briefs",
      "short": "TCAS-II",
      "year": null,
      "status": "preparing",
      "category": "submitted",
      "correspondingAuthor": true,
      "project": "hybrid"
    },
    {
      "id": "C1",
      "title": "Hybrid-Domain SRAM Computation-in-Memory Architecture for Mixed-Precision FP/INT Operations",
      "titleZh": "面向混合精度浮点/整数运算的混合域 SRAM 存内计算架构",
      "authors": "R. Liu, Y. Zhang, N. Misawa, C. Matsui, and K. Takeuchi",
      "venue": "International Conference on Solid State Devices and Materials (SSDM)",
      "short": "SSDM",
      "year": 2025,
      "details": "September 17, 2025.",
      "category": "conference",
      "status": "published",
      "url": "https://doi.org/10.7567/SSDM.2025.F-4-02"
    },
    {
      "id": "C2",
      "title": "Truncated Carry Approximate Adder and Explicit Bit Pruning for SRAM-based Digital Computation-in-Memory",
      "titleZh": "用于 SRAM 数字存内计算的截断进位近似加法器与显式位剪枝",
      "authors": "D. Lin, T. Wang, R. Liu, N. Misawa, C. Matsui, and K. Takeuchi",
      "venue": "International Conference on Solid State Devices and Materials (SSDM)",
      "short": "SSDM",
      "year": 2025,
      "details": "September 17, 2025.",
      "category": "conference",
      "status": "published",
      "url": "https://doi.org/10.7567/SSDM.2025.F-4-03"
    },
    {
      "id": "C3",
      "title": "Approximate Random Weight Generator & CiM Integration for Neuromorphic Computing",
      "titleZh": "神经形态计算中的近似随机权重生成器与存内计算集成",
      "authors": "N. Misawa, S. Koshino, R. Liu, C. Matsui, and K. Takeuchi",
      "venue": "IEEE Symposium on Low-Power and High-Speed Chips and Systems (Cool Chips 27)",
      "short": "Cool Chips",
      "year": 2024,
      "details": "Poster, April 19, 2024.",
      "category": "conference",
      "status": "poster"
    },
    {
      "id": "J1",
      "title": "Dual integration design of approximate random weight generator and computation-in-memory for event-based neuromorphic computing",
      "titleZh": "面向事件驱动神经形态计算的近似随机权重生成器与存内计算双重集成设计",
      "authors": "N. Misawa, S. Koshino, R. Liu, C. Matsui, and K. Takeuchi",
      "venue": "Japanese Journal of Applied Physics (JJAP)",
      "short": "JJAP",
      "year": 2024,
      "details": "vol. 63, Art. no. 03SP83, March 11, 2024.",
      "category": "journal",
      "status": "published",
      "url": "https://doi.org/10.35848/1347-4065/ad2415"
    },
    {
      "id": "J2",
      "title": "A 8-b-Precision 6T SRAM Computing-in-Memory Macro Using Segmented-Bitline Charge-Sharing Scheme for AI Edge Chips",
      "titleZh": "面向边缘人工智能芯片、采用分段位线电荷共享方案的 8bit 精度 6T SRAM 存内计算宏单元",
      "authors": "J.-W. Su, Y.-C. Chou, R. Liu, ..., M.-F. Chang",
      "venue": "IEEE Journal of Solid-State Circuits (JSSC)",
      "short": "JSSC",
      "year": 2023,
      "details": "vol. 58, no. 3, pp. 877–892, March 2023.",
      "category": "journal",
      "status": "published",
      "url": "https://ieeexplore.ieee.org/document/9896828"
    },
    {
      "id": "J3",
      "title": "STICKER-IM: A 65 nm Computing-in-Memory NN Processor Using Block-Wise Sparsity Optimization and Inter/Intra-Macro Data Reuse",
      "titleZh": "STICKER-IM：采用块级稀疏优化与宏单元内/间数据复用的 65nm 存内计算神经网络处理器",
      "authors": "J. Yue, ..., R. Liu, ..., H. Yang",
      "venue": "IEEE Journal of Solid-State Circuits (JSSC)",
      "short": "JSSC",
      "year": 2022,
      "details": "vol. 57, no. 8, pp. 2560–2573, Aug. 2022.",
      "category": "journal",
      "status": "published",
      "url": "https://ieeexplore.ieee.org/document/9714739"
    },
    {
      "id": "J4",
      "title": "Two-Way Transpose Multibit 6T SRAM Computing-in-Memory Macro for Inference-Training AI Edge Chips",
      "titleZh": "面向边缘人工智能芯片推理与训练的双向转置多比特 6T SRAM 存内计算宏单元",
      "authors": "J.-W. Su, ..., R. Liu, ..., M.-F. Chang",
      "venue": "IEEE Journal of Solid-State Circuits (JSSC)",
      "short": "JSSC",
      "year": 2022,
      "details": "vol. 57, no. 2, pp. 609–624, Feb. 2022.",
      "category": "journal",
      "status": "published",
      "url": "https://ieeexplore.ieee.org/document/9535152"
    },
    {
      "id": "C4",
      "title": "A 6.54-to-26.03 TOPS/W Computing-In-Memory RNN Processor using Input Similarity Optimization and Attention-based Context-breaking with Output Speculation",
      "titleZh": "利用输入相似性优化、注意力上下文截断与输出推测的存内计算 RNN 处理器：6.54–26.03 TOPS/W",
      "authors": "R. Guo, H. Li, R. Liu, ..., S. Yin",
      "venue": "Symposium on VLSI Circuits",
      "short": "VLSI",
      "year": 2021,
      "details": "2021, pp. 1–2.",
      "category": "conference",
      "status": "published",
      "url": "https://ieeexplore.ieee.org/document/9492492"
    },
    {
      "id": "C5",
      "title": "16.3 A 28nm 384kb 6T-SRAM Computation-in-Memory Macro with 8b Precision for AI Edge Chips",
      "titleZh": "16.3 面向边缘人工智能芯片的 28nm、384kb、8bit 精度 6T SRAM 存内计算宏单元",
      "authors": "J.-W. Su*, Y.-C. Chou*, R. Liu, ..., M.-F. Chang",
      "venue": "IEEE International Solid-State Circuits Conference (ISSCC)",
      "short": "ISSCC",
      "year": 2021,
      "details": "2021, pp. 250–252.",
      "category": "conference",
      "status": "published",
      "url": "https://ieeexplore.ieee.org/document/9365984",
      "equal": true
    },
    {
      "id": "J5",
      "title": "A Local Computing Cell and 6T SRAM-Based Computing-in-Memory Macro With 8-b MAC Operation for Edge AI Chips",
      "titleZh": "面向边缘人工智能芯片、采用局部计算单元并支持 8bit 乘加运算的 6T SRAM 存内计算宏单元",
      "authors": "X. Si, ..., R. Liu, ..., M.-F. Chang",
      "venue": "IEEE Journal of Solid-State Circuits (JSSC)",
      "short": "JSSC",
      "year": 2021,
      "details": "vol. 56, no. 9, pp. 2817–2831, Sept. 2021.",
      "category": "journal",
      "status": "published",
      "url": "https://ieeexplore.ieee.org/document/9416993"
    },
    {
      "id": "C6",
      "title": "A Two-way SRAM Array based Accelerator for Deep Neural Network On-chip Training",
      "titleZh": "基于双向 SRAM 阵列的深度神经网络片上训练加速器",
      "authors": "H. Jiang, ..., R. Liu, ..., M.-F. Chang, and S. Yu",
      "venue": "57th ACM/IEEE Design Automation Conference (DAC)",
      "short": "DAC",
      "year": 2020,
      "details": "2020, pp. 1–6.",
      "category": "conference",
      "status": "published",
      "url": "https://ieeexplore.ieee.org/document/9218524"
    },
    {
      "id": "C7",
      "title": "14.3 A 65nm Computing-in-Memory-Based CNN Processor with 2.9-to-35.8TOPS/W System Energy Efficiency Using Dynamic-Sparsity Performance-Scaling Architecture and Energy-Efficient Inter/Intra-Macro Data Reuse",
      "titleZh": "14.3 采用动态稀疏性能缩放与高能效宏内/宏间数据复用的 65nm 存内计算 CNN 处理器：系统能效 2.9–35.8 TOPS/W",
      "authors": "J. Yue, ..., R. Liu, M.-F. Chang, X. Li, H. Yang, and Y. Liu",
      "venue": "IEEE International Solid-State Circuits Conference (ISSCC)",
      "short": "ISSCC",
      "year": 2020,
      "details": "2020, pp. 234–236.",
      "category": "conference",
      "status": "published",
      "url": "https://ieeexplore.ieee.org/document/9062958"
    },
    {
      "id": "C8",
      "title": "15.5 A 28nm 64Kb 6T SRAM Computing-in-Memory Macro with 8b MAC Operation for AI Edge Chips",
      "titleZh": "15.5 面向边缘人工智能芯片、支持 8bit 乘加运算的 28nm、64Kb、6T SRAM 存内计算宏单元",
      "authors": "X. Si, ..., R. Liu, ..., M.-F. Chang",
      "venue": "IEEE International Solid-State Circuits Conference (ISSCC)",
      "short": "ISSCC",
      "year": 2020,
      "details": "2020, pp. 246–248.",
      "category": "conference",
      "status": "published",
      "url": "https://ieeexplore.ieee.org/document/9062995"
    },
    {
      "id": "C9",
      "title": "15.2 A 28nm 64Kb Inference-Training Two-Way Transpose Multibit 6T SRAM Compute-in-Memory Macro for AI Edge Chips",
      "titleZh": "15.2 面向边缘人工智能芯片推理与训练的 28nm、64Kb 双向转置多比特 6T SRAM 存内计算宏单元",
      "authors": "J.-W. Su, ..., R. Liu, ..., M.-F. Chang",
      "venue": "IEEE International Solid-State Circuits Conference (ISSCC)",
      "short": "ISSCC",
      "year": 2020,
      "details": "2020, pp. 240–242.",
      "category": "conference",
      "status": "published",
      "url": "https://ieeexplore.ieee.org/document/9062949"
    },
    {
      "id": "J6",
      "title": "A 4-Kb 1-to-8-bit Configurable 6T SRAM-Based Computation-in-Memory Unit-Macro for CNN-Based AI Edge Processors",
      "titleZh": "面向 CNN 边缘人工智能处理器的 4Kb、1–8bit 可配置 6T SRAM 存内计算单元宏",
      "authors": "Y.-C. Chiu, ..., R. Liu, ..., M.-F. Chang",
      "venue": "IEEE Journal of Solid-State Circuits (JSSC)",
      "short": "JSSC",
      "year": 2020,
      "details": "vol. 55, no. 10, pp. 2790–2801, Oct. 2020.",
      "category": "journal",
      "status": "published",
      "url": "https://ieeexplore.ieee.org/document/9140004"
    }
  ],
  "education": [
    {
      "date": {
        "en": "Apr 2024 – Present",
        "zh": "2024.04 – 至今"
      },
      "school": {
        "en": "The University of Tokyo",
        "zh": "东京大学"
      },
      "degree": {
        "en": "Ph.D. student · Electrical Engineering and Information Systems",
        "zh": "电气工程与信息系统 · 博士在读"
      }
    },
    {
      "date": {
        "en": "Sep 2018 – Jul 2021",
        "zh": "2018.09 – 2021.07"
      },
      "school": {
        "en": "National Tsing Hua University",
        "zh": "国立清华大学（中国台湾新竹）"
      },
      "degree": {
        "en": "M.S. · Electrical Engineering",
        "zh": "电气工程 · 硕士"
      }
    },
    {
      "date": {
        "en": "Sep 2014 – Jun 2018",
        "zh": "2014.09 – 2018.06"
      },
      "school": {
        "en": "I-Shou University",
        "zh": "义守大学（中国台湾高雄）"
      },
      "degree": {
        "en": "B.S. · Communication Engineering",
        "zh": "通信工程 · 学士"
      }
    }
  ]
};

globalThis.EDITION_DATA = {
  "editorial": {
    "headline": {
      "en": "Memory circuits and architectures for machine learning",
      "zh": "面向机器学习的存储器电路与架构"
    },
    "intro": {
      "en": "I’m Ruhui Liu, a Ph.D. student in Electrical Engineering and Information Systems at the University of Tokyo. I design memory circuits for neural networks. I also founded and lead MEMARC, an independent research team studying how to make large language model inference more efficient.",
      "zh": "我是刘汝晖，在东京大学电气工程与信息系统专业攻读博士学位，研究神经网络中的存储器电路。我也发起并带领独立研究团队 MEMARC，探索如何通过存储器设计提高大语言模型的推理效率。"
    },
    "philosophy": {
      "en": "A few unusually large activations can force an accelerator to use wider arithmetic. A single winning neuron can trigger hundreds of weight updates. I start with cases like these and ask which bits need to move, which need to change, and how much of that work the memory array can do itself.",
      "zh": "少数极大的激活值，可能让整组运算都要增加位宽。一个神经元胜出，可能触发数百个权重的更新。研究这些问题时，我会先弄清哪些比特需要搬运、哪些需要改写，再看有多少工作可以直接在存储阵列里完成。"
    },
    "themes": [
      {
        "id": "inference",
        "title": {
          "en": "Memory for language model inference",
          "zh": "大模型推理中的存储与计算"
        },
        "summary": {
          "en": "I study how precision affects the width of a computation and the cost of keeping context available as a model generates tokens.",
          "zh": "我研究数值精度如何影响运算位宽，以及模型逐个生成词元时，保存上下文需要多少存储空间和能量。"
        },
        "projects": [
          "anchor",
          "edram",
          "state"
        ]
      },
      {
        "id": "circuits",
        "title": {
          "en": "Mixed-precision SRAM circuits",
          "zh": "混合精度 SRAM 电路"
        },
        "summary": {
          "en": "In compute-in-memory (CIM) circuits, the choice of where to convert an analog signal into a digital value affects both precision and area. I work on readout, arithmetic and reusable memory macros.",
          "zh": "在存内计算（CIM）电路中，在哪一步把模拟信号转成数字量，会同时影响精度和面积。我从读出电路、运算单元和可复用存储宏三个层面研究这个问题。"
        },
        "projects": [
          "hybrid",
          "readout",
          "compiler"
        ]
      },
      {
        "id": "learning",
        "title": {
          "en": "On-chip learning and neuromorphic circuits",
          "zh": "片上学习与神经形态电路"
        },
        "summary": {
          "en": "Training changes how a network accesses its weights. I study circuits that can generate weights, read them in two directions or update a whole column when a neuron wins.",
          "zh": "训练会改变网络访问权重的方式。我研究如何在芯片上生成权重、沿两个方向读取同一组权重，以及在神经元胜出后更新整列突触。"
        },
        "projects": [
          "blin",
          "transpose",
          "random"
        ]
      },
      {
        "id": "processors",
        "title": {
          "en": "Sparsity and data reuse in neural processors",
          "zh": "神经网络处理器中的稀疏性与数据复用"
        },
        "summary": {
          "en": "An array often operates on many values at once. My earlier processor work explored how to group zeros or unchanged inputs so the hardware can skip an entire operation.",
          "zh": "存储阵列通常一次处理一组数据。我早期参与的处理器研究探索如何把零值或相邻时刻不变的输入组织到一起，让硬件能够跳过整组运算。"
        },
        "projects": [
          "rnn",
          "cnn"
        ]
      }
    ],
    "news": [
      {
        "label": {
          "en": "ISCAS 2027",
          "zh": "ISCAS 2027"
        },
        "text": {
          "en": "Our BLIN-CiM proof of concept was accepted for an oral presentation. It shows how a transposable SRAM array can update the weights of a winning neuron.",
          "zh": "BLIN-CiM 概念验证论文获口头报告录用。我们展示了如何利用可转置 SRAM 阵列更新获胜神经元的权重。"
        },
        "projects": [
          "blin"
        ],
        "papers": [
          "A1"
        ]
      },
      {
        "label": {
          "en": "DAC 2027",
          "zh": "DAC 2027"
        },
        "text": {
          "en": "We submitted ANCHOR, our work on narrow arithmetic for low-bit language models. I led the algorithm and hardware design and am the corresponding author.",
          "zh": "我们已提交 ANCHOR 论文，研究如何缩小低比特大模型的运算位宽。我主导算法与硬件协同设计，并担任通讯作者。"
        },
        "projects": [
          "anchor"
        ],
        "papers": [
          "S1"
        ]
      },
      {
        "label": {
          "en": "VLSI 2027",
          "zh": "VLSI 2027"
        },
        "text": {
          "en": "We submitted a separate paper on the full 22 nm push-pull SRAM design, which supports signed synapses and stochastic weight updates within the array.",
          "zh": "我们已将完整的 22 nm 推挽式 SRAM 设计另文投稿。该设计支持有符号突触和阵列内随机权重更新。"
        },
        "projects": [
          "blin"
        ],
        "papers": [
          "S2"
        ]
      },
      {
        "label": {
          "en": "Nov 2026",
          "zh": "2026 年 11 月"
        },
        "text": {
          "en": "I began working on two MEMARC projects on how models retain context. One studies the key–value cache on edge devices and the other studies recurrent state in linear attention.",
          "zh": "我在 MEMARC 开始研究大模型推理中两种保存上下文的方式，分别是边缘设备上的键值缓存和线性注意力中的递推状态。"
        },
        "projects": [
          "edram",
          "state"
        ],
        "papers": []
      }
    ],
    "projects": {
      "anchor": {
        "theme": "inference",
        "title": {
          "en": "ANCHOR for low-bit inference",
          "zh": "低比特推理加速器 ANCHOR"
        },
        "question": {
          "en": "Should a few large activations set the bit width for an entire group?",
          "zh": "少数极大的激活值，是否必须决定整组运算的位宽？"
        },
        "approach": {
          "en": "ANCHOR splits an activation into a power-of-two anchor and a residual. Shifts and additions handle the range, leaving a shared 4-bit datapath to process fine differences in one or two passes.",
          "zh": "ANCHOR 将激活值拆成一个以 2 的幂表示的锚点和一项残差。移位与加法处理锚点，保留细微差别的残差只需在同一条 4 位数据通路上计算一到两轮。"
        },
        "contribution": {
          "en": "I led the co-design of the number representation and the digital CIM accelerator. I am the corresponding author of our DAC 2027 submission.",
          "zh": "我主导了数值表示与数字存内计算加速器的协同设计，并担任 DAC 2027 投稿论文的通讯作者。"
        },
        "evidence": {
          "en": "We simulated FP4 linear layers across eight OPT and LLaMA models using a cycle-level model calibrated with 28 nm post-layout data. Relative to OutlierCIM, the geometric mean speedup was 1.62× at 1.0 V and energy efficiency was 1.23× as high at 0.6 V.",
          "zh": "我们用 28 nm 宏单元的版图后仿真数据校准周期级模型，评估八个 OPT 和 LLaMA 模型的 FP4 线性层。以 OutlierCIM 为基准，1.0 V 时的几何平均加速比为 1.62 倍，0.6 V 时的能效按几何平均值计算为其 1.23 倍。"
        },
        "papers": [
          "S1"
        ],
        "related": [
          "hybrid",
          "edram"
        ]
      },
      "edram": {
        "theme": "inference",
        "title": {
          "en": "Gain-cell eDRAM for the KV cache",
          "zh": "面向键值缓存的增益单元 eDRAM"
        },
        "question": {
          "en": "As a context grows, how much precision should a device keep for earlier tokens?",
          "zh": "随着上下文变长，设备还需要为早期词元保留多少位精度？"
        },
        "approach": {
          "en": "Storing high and low bits separately lets older pages of the key–value cache release their low bits. That leaves fewer bits to refresh.",
          "zh": "把键值缓存的高位和低位分开存放，就能释放较早写入页面的低位，减少需要刷新的比特数。"
        },
        "contribution": {
          "en": "I am designing a 28 nm gain-cell eDRAM macro that also computes attention directly on bit planes.",
          "zh": "我正在设计一款 28 nm 增益单元 eDRAM 宏，支持直接按位平面计算注意力。"
        },
        "evidence": {
          "en": "At 25 °C and the typical process corner, estimated retention power is 0.53 pW/bit, against 7.4 pW/bit for gated INT4 SRAM in the same process. This comparison covers retention alone.",
          "zh": "在典型工艺角、25 °C 条件下，预计保持功耗为 0.53 pW/bit，同工艺门控 INT4 SRAM 为 7.4 pW/bit。比较范围仅限于数据保持功耗。"
        },
        "papers": [],
        "related": [
          "state",
          "anchor"
        ]
      },
      "state": {
        "theme": "inference",
        "title": {
          "en": "Recurrent state in linear attention",
          "zh": "线性注意力的递推状态缓存"
        },
        "question": {
          "en": "When a model rejects a speculative token, how can it recover the state it had before that token?",
          "zh": "模型拒绝一个投机生成的词元后，怎样找回处理它之前的状态？"
        },
        "approach": {
          "en": "Caching state for each attention head gives the model a way to roll back or revisit earlier context without retraining.",
          "zh": "我们尝试按注意力头分别缓存递推状态，让模型无需重新训练就能回退，或重新访问较早的上下文。"
        },
        "contribution": {
          "en": "I lead the work on state caching, data layout in high-bandwidth memory and an architecture for updating the state near memory.",
          "zh": "我牵头研究状态缓存方法，并主导高带宽存储器（HBM）的数据布局与近存状态更新架构设计。"
        },
        "evidence": {
          "en": "We are modeling the cost of state updates during large-batch decoding across five language model families.",
          "zh": "我们正通过仿真，评估五类大语言模型在大批量解码时更新状态的开销。"
        },
        "papers": [],
        "related": [
          "edram",
          "rnn"
        ]
      },
      "hybrid": {
        "theme": "circuits",
        "title": {
          "en": "Floating-point and integer arithmetic in one SRAM array",
          "zh": "在同一 SRAM 阵列中处理浮点与整数运算"
        },
        "question": {
          "en": "Which parts of a floating-point operation can share circuitry with integer arithmetic?",
          "zh": "浮点运算的哪些部分可以和整数运算共用电路？"
        },
        "approach": {
          "en": "The prototype handles exponents digitally. The same analog circuit multiplies and accumulates aligned mantissas in floating-point mode and integers in integer mode.",
          "zh": "原型中的数字电路处理指数。浮点模式下，模拟电路对对齐后的尾数做乘加。切换到整数模式后，同一电路直接处理整数。"
        },
        "contribution": {
          "en": "From March 2024 to June 2025, I designed, taped out and validated a 16 kb, 128-channel prototype in ROHM 180 nm CMOS. I presented the architecture as first author at SSDM 2025.",
          "zh": "2024 年 3 月至 2025 年 6 月，我采用 ROHM 180 nm CMOS 工艺，完成 16 kb、128 通道原型的设计、流片和验证，并在 SSDM 2025 以第一作者身份发表这项工作。"
        },
        "evidence": {
          "en": "In the SSDM simulations, area efficiency reached up to 2.06× that of prior floating-point designs after normalization for process and accumulation size. A follow-up 22 nm design stores FP8 weights in their original format. Its estimated energy efficiency for dense inputs is 11.8–12.7 TFLOPS/W. The TCAS-II manuscript is in preparation.",
          "zh": "SSDM 论文的仿真比较显示，按相同工艺和累加规模归一化后，面积效率最高为已有浮点存内计算设计的 2.06 倍。后续 22 nm 设计保留 FP8 权重的原始编码，稠密输入下预计能效为 11.8–12.7 TFLOPS/W。拟投 TCAS-II 的论文正在撰写中。"
        },
        "papers": [
          "C1",
          "M1"
        ],
        "related": [
          "anchor",
          "readout"
        ]
      },
      "readout": {
        "theme": "circuits",
        "title": {
          "en": "Multibit readout in a 384 kb SRAM macro",
          "zh": "384 kb SRAM 存内计算宏的多比特读出"
        },
        "question": {
          "en": "If a partial sum is small, does the converter need to resolve every bit?",
          "zh": "如果部分和很小，读出电路还需要逐一判定所有位吗？"
        },
        "approach": {
          "en": "The converter first checks whether the partial sum lies between zero and three. In that range, a two-bit conversion is sufficient and the circuit can skip the three upper bits.",
          "zh": "转换器先判断部分和是否落在 0 到 3 之间。若在这个范围内，只需转换低两位，就能省去高三位的判定。"
        },
        "contribution": {
          "en": "I independently designed the multibit readout circuit for this 28 nm, 6T SRAM macro. It was also the subject of my master’s thesis.",
          "zh": "我独立设计了这款 28 nm、6T SRAM 宏的多比特读出电路。这也是我硕士论文的研究课题。"
        },
        "evidence": {
          "en": "The fabricated macro achieved 22.75 TOPS/W with 8-bit inputs and weights, 16 products per sum and a 20-bit output. ISSCC 2021 and JSSC 2023 report the circuit and its evaluation.",
          "zh": "当输入和权重均为 8 位、每次累加 16 个乘积、输出为 20 位时，这款宏的实测能效为 22.75 TOPS/W。电路与评估结果发表于 ISSCC 2021 和 JSSC 2023。"
        },
        "papers": [
          "C5",
          "J2"
        ],
        "related": [
          "hybrid",
          "transpose"
        ]
      },
      "compiler": {
        "theme": "circuits",
        "title": {
          "en": "A compiler for analog CIM macros",
          "zh": "模拟存内计算宏编译器"
        },
        "question": {
          "en": "How can a designer reuse an analog memory circuit across language model accelerators?",
          "zh": "如何让不同的大模型加速器复用同一套模拟存内计算电路？"
        },
        "approach": {
          "en": "We package the memory and its compute circuitry as a reusable hardware block and develop the compiler around that block.",
          "zh": "我们将存储阵列和计算电路封装为可复用的硬件模块，围绕这一模块开发编译器。"
        },
        "contribution": {
          "en": "I lead the compiler project with Prof. Meng-Fan Chang at National Tsing Hua University.",
          "zh": "我与国立清华大学张孟凡教授合作，主导面向大语言模型加速器的编译器开发。"
        },
        "evidence": {
          "en": "The macro is available within the project as reusable IP. We plan to tape out the design in 2027.",
          "zh": "团队已完成宏单元的 IP 封装，计划于 2027 年流片。"
        },
        "papers": [],
        "related": [
          "readout",
          "hybrid"
        ]
      },
      "blin": {
        "theme": "learning",
        "title": {
          "en": "BLIN-CiM and push-pull SRAM synapses",
          "zh": "BLIN-CiM 与推挽式 SRAM 突触"
        },
        "question": {
          "en": "When one neuron wins, how quickly can the array update all of its incoming weights?",
          "zh": "一个神经元胜出后，阵列能多快更新它的全部输入权重？"
        },
        "approach": {
          "en": "BLIN-CiM integrates neurons into the bitlines and accesses the winning column through a transposed port. The proof of concept updates 512 four-bit weights in eight array cycles, down from 1,024.",
          "zh": "BLIN-CiM 将神经元集成在位线上，通过转置端口访问获胜列。在概念验证中，更新该列 512 个 4 位权重所需的阵列周期从 1,024 个缩短到 8 个。"
        },
        "contribution": {
          "en": "I led the 22 nm joint development project with TSMC. My first-author BLIN-CiM paper was accepted for an oral presentation at ISCAS 2027. In the full 1 Mb design, we use push-pull SRAM synapses with seven signed weight levels and stochastic updates.",
          "zh": "我负责台积电 22 nm 联合开发项目。作为第一作者，我撰写的 BLIN-CiM 概念验证论文获 ISCAS 2027 口头报告录用。在完整的 1 Mb 设计中，我们采用推挽式 SRAM 突触，支持七级有符号权重和宏内随机更新。"
        },
        "evidence": {
          "en": "The full design is a separate VLSI 2027 submission. Preliminary results on DVS Gesture show 93.8% accuracy and an average of 3.27 fJ per synaptic operation across the two classifier macros.",
          "zh": "完整设计已另文投稿至 VLSI 2027。DVS Gesture 任务的初步结果显示，分类准确率为 93.8%，两个分类宏的每次突触操作平均能耗为 3.27 fJ。"
        },
        "papers": [
          "A1",
          "S2"
        ],
        "related": [
          "transpose",
          "random"
        ]
      },
      "transpose": {
        "theme": "learning",
        "title": {
          "en": "Two-way SRAM for inference and training",
          "zh": "支持推理与训练的双向 SRAM 阵列"
        },
        "question": {
          "en": "Can a training chip use a weight matrix and its transpose without keeping two copies?",
          "zh": "训练芯片能否只存一份权重，就同时使用原矩阵和转置矩阵？"
        },
        "approach": {
          "en": "The array uses the same stored weights in two directions. Forward propagation and backpropagation each have their own input drivers and readout circuits.",
          "zh": "阵列沿两个方向使用同一组权重，前向传播和反向传播分别配有输入驱动与读出电路。"
        },
        "contribution": {
          "en": "I contributed to peripheral circuit design, simulation and layout for two 28 nm, 64 kb SRAM macros. One supports two-way access and the other focuses on 8-bit multiply–accumulate operations.",
          "zh": "我参与了两款 28 nm、64 kb SRAM 宏的外围电路设计、仿真和版图实现。一款支持双向访问，另一款侧重 8 位乘加运算。"
        },
        "evidence": {
          "en": "Two ISSCC 2020 papers report the fabricated macros. In related work at DAC 2020, we used measurements from the two-way macro to model a training accelerator.",
          "zh": "两款宏的流片结果分别发表于 ISSCC 2020。与之相关的 DAC 2020 工作以双向宏的实测数据为基础，对训练加速器进行建模评估。"
        },
        "papers": [
          "C9",
          "C8",
          "C6",
          "J4",
          "J5"
        ],
        "related": [
          "blin",
          "readout"
        ]
      },
      "random": {
        "theme": "learning",
        "title": {
          "en": "Random weights for event-driven computing",
          "zh": "事件驱动计算中的随机权重生成"
        },
        "question": {
          "en": "How can a neuromorphic circuit generate random weights close to where it uses them?",
          "zh": "神经形态电路能否在计算单元附近直接生成随机权重？"
        },
        "approach": {
          "en": "We studied how to integrate an approximate random weight generator with the memory array that performs event-driven computation.",
          "zh": "我们研究如何把近似随机权重生成器与执行事件驱动计算的存储阵列集成在一起。"
        },
        "contribution": {
          "en": "I contributed to the generator circuit design as a research student at the University of Tokyo before starting my Ph.D.",
          "zh": "在东京大学攻读博士学位前的研修期间，我参与了权重生成器的电路设计。"
        },
        "evidence": {
          "en": "We published the design in the Japanese Journal of Applied Physics in 2024. I also presented a poster at Cool Chips 27.",
          "zh": "这项设计于 2024 年发表于《日本应用物理学报》（JJAP）。我还在 Cool Chips 27 展示了相关海报。"
        },
        "papers": [
          "J1",
          "C3"
        ],
        "related": [
          "blin"
        ]
      },
      "rnn": {
        "theme": "processors",
        "title": {
          "en": "Reusing work across recurrent time steps",
          "zh": "循环神经网络中相邻时刻的计算复用"
        },
        "question": {
          "en": "If little changes between two frames, how much of the previous computation can a recurrent network reuse?",
          "zh": "相邻两帧变化很小时，循环神经网络可以复用多少上一步的计算？"
        },
        "approach": {
          "en": "The processor groups unchanged inputs so it can skip redundant operations. Double buffering lets one group of memory macros load new weights while another computes.",
          "zh": "处理器将没有变化的输入归到一起，跳过相应的重复运算。双缓冲机制让一组存储宏装载新权重时，另一组仍能继续计算。"
        },
        "contribution": {
          "en": "I defined the CIM macro specifications and completed its circuit design, simulation and layout for this 65 nm processor developed with Tsinghua University in Beijing.",
          "zh": "在与北京清华大学合作开发的这款 65 nm 处理器中，我独立制定存内计算宏的规格，并完成电路设计、仿真与版图实现。"
        },
        "evidence": {
          "en": "The 2021 Symposium on VLSI Circuits paper reports 6.54–26.03 TOPS/W for the processor across LSTM benchmarks, excluding off-chip I/O.",
          "zh": "发表于 2021 年 VLSI 电路研讨会的论文报告，处理器在不同 LSTM 测试中的能效为 6.54–26.03 TOPS/W，不计片外 I/O。"
        },
        "papers": [
          "C4"
        ],
        "related": [
          "cnn",
          "state"
        ]
      },
      "cnn": {
        "theme": "processors",
        "title": {
          "en": "Block sparsity in a CNN processor",
          "zh": "卷积神经网络处理器中的块级稀疏性"
        },
        "question": {
          "en": "When can a zero in a neural network actually switch off part of a chip?",
          "zh": "神经网络中的零值在什么条件下能让部分电路真正关断？"
        },
        "approach": {
          "en": "Grouping zero weights into blocks lets the processor power down the corresponding compute units. It also skips all-zero input groups and reuses data within and across memory macros.",
          "zh": "将零权重组织成块，处理器就可以关断相应的计算单元。处理器会跳过全零输入组的运算，还能在存储宏内部和宏之间复用数据。"
        },
        "contribution": {
          "en": "I contributed to circuit design, simulation and layout of the CIM macro in this 65 nm processor, a collaboration with Tsinghua University in Beijing.",
          "zh": "在与北京清华大学合作开发的这款 65 nm 处理器中，我参与了存内计算宏的电路设计、仿真和版图实现。"
        },
        "evidence": {
          "en": "The ISSCC 2020 paper reports 2.9–35.8 TOPS/W across sparse CNN workloads. The result includes all digital and CIM circuits on chip and excludes off-chip I/O.",
          "zh": "ISSCC 2020 论文报告的稀疏卷积网络系统能效为 2.9–35.8 TOPS/W。统计范围包含片上全部数字电路和存内计算电路，不含片外 I/O。"
        },
        "papers": [
          "C7",
          "J3"
        ],
        "related": [
          "rnn",
          "readout"
        ]
      }
    }
  },
  "captions": {
    "anchor": {
      "en": {
        "title": "ANCHOR · Two paths for each activation",
        "caption": "A shift-and-add unit processes power-of-two anchor offsets. A shared 4-bit datapath handles residuals in one or two passes.",
        "alt": "The centered input splits into anchor offsets on key channels and residuals on all channels. The offsets use shift-and-add, while the residuals use a 4-bit CIM array."
      },
      "zh": {
        "title": "ANCHOR · 激活值的两条计算路径",
        "caption": "锚点偏移用 2 的幂表示，由移位加法电路处理。残差共用一条 4 位数据通路，分一至两轮计算。",
        "alt": "减去基础锚点后，关键通道上的锚点偏移由移位加法电路处理。所有通道的残差共用一条 4 位存内计算通路，分一至两轮计算。"
      }
    },
    "blin": {
      "en": {
        "title": "BLIN-CiM · Winner-triggered learning",
        "caption": "BLIN-CiM updates all 512 four-bit weights in the winning column in parallel, reducing the update from 1,024 array cycles to eight.",
        "alt": "A highlighted SRAM column connects to the winning bitline neuron. An enlarged view shows the column’s 512 four-bit weights updating in parallel over eight array cycles."
      },
      "zh": {
        "title": "BLIN-CiM · 胜者触发的片上学习",
        "caption": "BLIN-CiM 并行更新获胜列中的 512 个 4 位权重，将更新所需的阵列周期从 1,024 个缩短至 8 个。",
        "alt": "高亮的 SRAM 列对应获胜的位线神经元。放大图展示列内的 512 个 4 位权重，用 8 个阵列周期完成并行更新。"
      }
    },
    "hybrid": {
      "en": {
        "title": "Hybrid-domain SRAM CIM · 180 nm prototype",
        "caption": "The 180 nm prototype supports floating-point and integer operations in a 16 kb SRAM compute-in-memory macro with 128 channels.",
        "alt": "An SRAM macro takes the number five as a floating-point value or an integer. The drawing marks its 16 kb capacity, 128 channels and 180 nm process."
      },
      "zh": {
        "title": "混合域 SRAM 存内计算 · 180 nm 原型",
        "caption": "这款 180 nm SRAM 存内计算宏容量为 16 kb，具备 128 个通道，支持浮点与整数运算。",
        "alt": "数值 5 分别用二进制浮点数和整数表示，示意同一 SRAM 存内计算宏支持的两种运算格式。原型采用 180 nm CMOS 工艺，容量为 16 kb，具备 128 个通道。"
      }
    }
  },
  "bibliography": {
    "C1": {
      "id": "C1",
      "type": "inproceedings",
      "key": "Liu2025HybridDomain",
      "title": "Hybrid-Domain SRAM Computation-in-Memory Architecture for Mixed-Precision FP/INT Operations",
      "authors": [
        "Ruhui Liu",
        "Yufan Zhang",
        "Naoko Misawa",
        "Chihiro Matsui",
        "Ken Takeuchi"
      ],
      "authorPosition": 1,
      "venue": "Extended Abstracts of the 2025 International Conference on Solid State Devices and Materials",
      "short": "SSDM",
      "year": 2025,
      "month": 9,
      "volume": null,
      "issue": null,
      "pages": "275-276",
      "articleNumber": null,
      "doi": "10.7567/SSDM.2025.F-4-02",
      "url": "https://doi.org/10.7567/SSDM.2025.F-4-02",
      "publisherUrl": "https://pub.confit.atlas.jp/en/event/ssdm2025/presentation/F-4-02",
      "paperNumber": "F-4-02",
      "date": "2025-09-17",
      "bibtex": "@inproceedings{Liu2025HybridDomain,\n  author = {Liu, Ruhui and Zhang, Yufan and Misawa, Naoko and Matsui, Chihiro and Takeuchi, Ken},\n  title = {{Hybrid-Domain SRAM Computation-in-Memory Architecture for Mixed-Precision FP/INT Operations}},\n  booktitle = {Extended Abstracts of the 2025 International Conference on Solid State Devices and Materials},\n  year = {2025},\n  month = sep,\n  pages = {275--276},\n  doi = {10.7567/SSDM.2025.F-4-02},\n  url = {https://doi.org/10.7567/SSDM.2025.F-4-02}\n}"
    },
    "C2": {
      "id": "C2",
      "type": "inproceedings",
      "key": "Lin2025TruncatedCarry",
      "title": "Truncated Carry Approximate Adder and Explicit Bit Pruning for SRAM-based Digital Computation-in-Memory",
      "authors": [
        "Daqi Lin",
        "Tao Wang",
        "Ruhui Liu",
        "Naoko Misawa",
        "Chihiro Matsui",
        "Ken Takeuchi"
      ],
      "authorPosition": 3,
      "venue": "Extended Abstracts of the 2025 International Conference on Solid State Devices and Materials",
      "short": "SSDM",
      "year": 2025,
      "month": 9,
      "volume": null,
      "issue": null,
      "pages": "277-278",
      "articleNumber": null,
      "doi": "10.7567/SSDM.2025.F-4-03",
      "url": "https://doi.org/10.7567/SSDM.2025.F-4-03",
      "publisherUrl": "https://pub.confit.atlas.jp/en/event/ssdm2025/presentation/F-4-03",
      "paperNumber": "F-4-03",
      "date": "2025-09-17",
      "bibtex": "@inproceedings{Lin2025TruncatedCarry,\n  author = {Lin, Daqi and Wang, Tao and Liu, Ruhui and Misawa, Naoko and Matsui, Chihiro and Takeuchi, Ken},\n  title = {{Truncated Carry Approximate Adder and Explicit Bit Pruning for SRAM-based Digital Computation-in-Memory}},\n  booktitle = {Extended Abstracts of the 2025 International Conference on Solid State Devices and Materials},\n  year = {2025},\n  month = sep,\n  pages = {277--278},\n  doi = {10.7567/SSDM.2025.F-4-03},\n  url = {https://doi.org/10.7567/SSDM.2025.F-4-03}\n}"
    },
    "J1": {
      "id": "J1",
      "type": "article",
      "key": "Misawa2024DualIntegration",
      "title": "Dual integration design of approximate random weight generator and computation-in-memory for event-based neuromorphic computing",
      "authors": [
        "Naoko Misawa",
        "Shunsuke Koshino",
        "Ruhui Liu",
        "Chihiro Matsui",
        "Ken Takeuchi"
      ],
      "authorPosition": 3,
      "venue": "Japanese Journal of Applied Physics",
      "short": "JJAP",
      "year": 2024,
      "month": 3,
      "volume": "63",
      "issue": "3",
      "pages": null,
      "articleNumber": "03SP83",
      "doi": "10.35848/1347-4065/ad2415",
      "url": "https://doi.org/10.35848/1347-4065/ad2415",
      "publisherUrl": "https://iopscience.iop.org/article/10.35848/1347-4065/ad2415",
      "date": "2024-03-11",
      "bibtex": "@article{Misawa2024DualIntegration,\n  author = {Misawa, Naoko and Koshino, Shunsuke and Liu, Ruhui and Matsui, Chihiro and Takeuchi, Ken},\n  title = {{Dual integration design of approximate random weight generator and computation-in-memory for event-based neuromorphic computing}},\n  journal = {Japanese Journal of Applied Physics},\n  year = {2024},\n  month = mar,\n  volume = {63},\n  number = {3},\n  pages = {03SP83},\n  doi = {10.35848/1347-4065/ad2415},\n  url = {https://doi.org/10.35848/1347-4065/ad2415}\n}"
    },
    "J2": {
      "id": "J2",
      "type": "article",
      "key": "Su2023SegmentedBitline",
      "title": "A 8-b-Precision 6T SRAM Computing-in-Memory Macro Using Segmented-Bitline Charge-Sharing Scheme for AI Edge Chips",
      "authors": [
        "Jian-Wei Su",
        "Yen-Chi Chou",
        "Ruhui Liu",
        "Ta-Wei Liu",
        "Pei-Jung Lu",
        "Ping-Chun Wu",
        "Yen-Lin Chung",
        "Li-Yang Hong",
        "Jin-Sheng Ren",
        "Tianlong Pan",
        "Chuan-Jia Jhang",
        "Wei-Hsing Huang",
        "Chih-Han Chien",
        "Peng-I Mei",
        "Sih-Han Li",
        "Shyh-Shyuan Sheu",
        "Shih-Chieh Chang",
        "Wei-Chung Lo",
        "Chih-I Wu",
        "Xin Si",
        "Chung-Chuan Lo",
        "Ren-Shuo Liu",
        "Chih-Cheng Hsieh",
        "Kea-Tiong Tang",
        "Meng-Fan Chang"
      ],
      "authorPosition": 3,
      "venue": "IEEE Journal of Solid-State Circuits",
      "short": "JSSC",
      "year": 2023,
      "month": 3,
      "volume": "58",
      "issue": "3",
      "pages": "877-892",
      "articleNumber": null,
      "doi": "10.1109/JSSC.2022.3199077",
      "url": "https://doi.org/10.1109/JSSC.2022.3199077",
      "publisherUrl": "https://ieeexplore.ieee.org/document/9896828",
      "bibtex": "@article{Su2023SegmentedBitline,\n  author = {Su, Jian-Wei and Chou, Yen-Chi and Liu, Ruhui and Liu, Ta-Wei and Lu, Pei-Jung and Wu, Ping-Chun and Chung, Yen-Lin and Hong, Li-Yang and Ren, Jin-Sheng and Pan, Tianlong and Jhang, Chuan-Jia and Huang, Wei-Hsing and Chien, Chih-Han and Mei, Peng-I and Li, Sih-Han and Sheu, Shyh-Shyuan and Chang, Shih-Chieh and Lo, Wei-Chung and Wu, Chih-I and Si, Xin and Lo, Chung-Chuan and Liu, Ren-Shuo and Hsieh, Chih-Cheng and Tang, Kea-Tiong and Chang, Meng-Fan},\n  title = {{A 8-b-Precision 6T SRAM Computing-in-Memory Macro Using Segmented-Bitline Charge-Sharing Scheme for AI Edge Chips}},\n  journal = {IEEE Journal of Solid-State Circuits},\n  year = {2023},\n  month = mar,\n  volume = {58},\n  number = {3},\n  pages = {877--892},\n  doi = {10.1109/JSSC.2022.3199077},\n  url = {https://doi.org/10.1109/JSSC.2022.3199077}\n}"
    },
    "J3": {
      "id": "J3",
      "type": "article",
      "key": "Yue2022STICKERIM",
      "title": "STICKER-IM: A 65 nm Computing-in-Memory NN Processor Using Block-Wise Sparsity Optimization and Inter/Intra-Macro Data Reuse",
      "authors": [
        "Jinshan Yue",
        "Yongpan Liu",
        "Zhe Yuan",
        "Xiaoyu Feng",
        "Yifan He",
        "Wenyu Sun",
        "Zhixiao Zhang",
        "Xin Si",
        "Ruhui Liu",
        "Zi Wang",
        "Meng-Fan Chang",
        "Chunmeng Dou",
        "Xueqing Li",
        "Ming Liu",
        "Huazhong Yang"
      ],
      "authorPosition": 9,
      "venue": "IEEE Journal of Solid-State Circuits",
      "short": "JSSC",
      "year": 2022,
      "month": 8,
      "volume": "57",
      "issue": "8",
      "pages": "2560-2573",
      "articleNumber": null,
      "doi": "10.1109/JSSC.2022.3148273",
      "url": "https://doi.org/10.1109/JSSC.2022.3148273",
      "publisherUrl": "https://ieeexplore.ieee.org/document/9714739",
      "bibtex": "@article{Yue2022STICKERIM,\n  author = {Yue, Jinshan and Liu, Yongpan and Yuan, Zhe and Feng, Xiaoyu and He, Yifan and Sun, Wenyu and Zhang, Zhixiao and Si, Xin and Liu, Ruhui and Wang, Zi and Chang, Meng-Fan and Dou, Chunmeng and Li, Xueqing and Liu, Ming and Yang, Huazhong},\n  title = {{STICKER-IM: A 65 nm Computing-in-Memory NN Processor Using Block-Wise Sparsity Optimization and Inter/Intra-Macro Data Reuse}},\n  journal = {IEEE Journal of Solid-State Circuits},\n  year = {2022},\n  month = aug,\n  volume = {57},\n  number = {8},\n  pages = {2560--2573},\n  doi = {10.1109/JSSC.2022.3148273},\n  url = {https://doi.org/10.1109/JSSC.2022.3148273}\n}"
    },
    "J4": {
      "id": "J4",
      "type": "article",
      "key": "Su2022TwoWayTranspose",
      "title": "Two-Way Transpose Multibit 6T SRAM Computing-in-Memory Macro for Inference-Training AI Edge Chips",
      "authors": [
        "Jian-Wei Su",
        "Xin Si",
        "Yen-Chi Chou",
        "Ting-Wei Chang",
        "Wei-Hsing Huang",
        "Yung-Ning Tu",
        "Ruhui Liu",
        "Pei-Jung Lu",
        "Ta-Wei Liu",
        "Jing-Hong Wang",
        "Yen-Lin Chung",
        "Jin-Sheng Ren",
        "Fu-Chun Chang",
        "Yuan Wu",
        "Hongwu Jiang",
        "Shanshi Huang",
        "Sih-Han Li",
        "Shyh-Shyuan Sheu",
        "Chih-I Wu",
        "Chung-Chuan Lo",
        "Ren-Shuo Liu",
        "Chih-Cheng Hsieh",
        "Kea-Tiong Tang",
        "Shimeng Yu",
        "Meng-Fan Chang"
      ],
      "authorPosition": 7,
      "venue": "IEEE Journal of Solid-State Circuits",
      "short": "JSSC",
      "year": 2022,
      "month": 2,
      "volume": "57",
      "issue": "2",
      "pages": "609-624",
      "articleNumber": null,
      "doi": "10.1109/JSSC.2021.3108344",
      "url": "https://doi.org/10.1109/JSSC.2021.3108344",
      "publisherUrl": "https://ieeexplore.ieee.org/document/9535152",
      "bibtex": "@article{Su2022TwoWayTranspose,\n  author = {Su, Jian-Wei and Si, Xin and Chou, Yen-Chi and Chang, Ting-Wei and Huang, Wei-Hsing and Tu, Yung-Ning and Liu, Ruhui and Lu, Pei-Jung and Liu, Ta-Wei and Wang, Jing-Hong and Chung, Yen-Lin and Ren, Jin-Sheng and Chang, Fu-Chun and Wu, Yuan and Jiang, Hongwu and Huang, Shanshi and Li, Sih-Han and Sheu, Shyh-Shyuan and Wu, Chih-I and Lo, Chung-Chuan and Liu, Ren-Shuo and Hsieh, Chih-Cheng and Tang, Kea-Tiong and Yu, Shimeng and Chang, Meng-Fan},\n  title = {{Two-Way Transpose Multibit 6T SRAM Computing-in-Memory Macro for Inference-Training AI Edge Chips}},\n  journal = {IEEE Journal of Solid-State Circuits},\n  year = {2022},\n  month = feb,\n  volume = {57},\n  number = {2},\n  pages = {609--624},\n  doi = {10.1109/JSSC.2021.3108344},\n  url = {https://doi.org/10.1109/JSSC.2021.3108344}\n}"
    },
    "C4": {
      "id": "C4",
      "type": "inproceedings",
      "key": "Guo2021RNN",
      "title": "A 6.54-to-26.03 TOPS/W Computing-In-Memory RNN Processor using Input Similarity Optimization and Attention-based Context-breaking with Output Speculation",
      "authors": [
        "Ruiqi Guo",
        "Hao Li",
        "Ruhui Liu",
        "Zhixiao Zhang",
        "Limei Tang",
        "Hao Sun",
        "Leibo Liu",
        "Meng-Fan Chang",
        "Shaojun Wei",
        "Shouyi Yin"
      ],
      "authorPosition": 3,
      "venue": "2021 Symposium on VLSI Circuits",
      "short": "VLSI",
      "year": 2021,
      "month": 6,
      "volume": null,
      "issue": null,
      "pages": "1-2",
      "articleNumber": null,
      "doi": "10.23919/vlsicircuits52068.2021.9492492",
      "url": "https://doi.org/10.23919/vlsicircuits52068.2021.9492492",
      "publisherUrl": "https://ieeexplore.ieee.org/document/9492492",
      "bibtex": "@inproceedings{Guo2021RNN,\n  author = {Guo, Ruiqi and Li, Hao and Liu, Ruhui and Zhang, Zhixiao and Tang, Limei and Sun, Hao and Liu, Leibo and Chang, Meng-Fan and Wei, Shaojun and Yin, Shouyi},\n  title = {{A 6.54-to-26.03 TOPS/W Computing-In-Memory RNN Processor using Input Similarity Optimization and Attention-based Context-breaking with Output Speculation}},\n  booktitle = {2021 Symposium on VLSI Circuits},\n  year = {2021},\n  month = jun,\n  pages = {1--2},\n  doi = {10.23919/vlsicircuits52068.2021.9492492},\n  url = {https://doi.org/10.23919/vlsicircuits52068.2021.9492492}\n}"
    },
    "C5": {
      "id": "C5",
      "type": "inproceedings",
      "key": "Su2021SRAM384kb",
      "title": "16.3 A 28nm 384kb 6T-SRAM Computation-in-Memory Macro with 8b Precision for AI Edge Chips",
      "authors": [
        "Jian-Wei Su",
        "Yen-Chi Chou",
        "Ruhui Liu",
        "Ta-Wei Liu",
        "Pei-Jung Lu",
        "Ping-Chun Wu",
        "Yen-Lin Chung",
        "Li-Yang Hung",
        "Jin-Sheng Ren",
        "Tianlong Pan",
        "Sih-Han Li",
        "Shih-Chieh Chang",
        "Shyh-Shyuan Sheu",
        "Wei-Chung Lo",
        "Chih-I Wu",
        "Xin Si",
        "Chung-Chuan Lo",
        "Ren-Shuo Liu",
        "Chih-Cheng Hsieh",
        "Kea-Tiong Tang",
        "Meng-Fan Chang"
      ],
      "authorPosition": 3,
      "venue": "2021 IEEE International Solid-State Circuits Conference (ISSCC)",
      "short": "ISSCC",
      "year": 2021,
      "month": 2,
      "volume": null,
      "issue": null,
      "pages": "250-252",
      "articleNumber": null,
      "doi": "10.1109/ISSCC42613.2021.9365984",
      "url": "https://doi.org/10.1109/ISSCC42613.2021.9365984",
      "publisherUrl": "https://ieeexplore.ieee.org/document/9365984",
      "bibtex": "@inproceedings{Su2021SRAM384kb,\n  author = {Su, Jian-Wei and Chou, Yen-Chi and Liu, Ruhui and Liu, Ta-Wei and Lu, Pei-Jung and Wu, Ping-Chun and Chung, Yen-Lin and Hung, Li-Yang and Ren, Jin-Sheng and Pan, Tianlong and Li, Sih-Han and Chang, Shih-Chieh and Sheu, Shyh-Shyuan and Lo, Wei-Chung and Wu, Chih-I and Si, Xin and Lo, Chung-Chuan and Liu, Ren-Shuo and Hsieh, Chih-Cheng and Tang, Kea-Tiong and Chang, Meng-Fan},\n  title = {{16.3 A 28nm 384kb 6T-SRAM Computation-in-Memory Macro with 8b Precision for AI Edge Chips}},\n  booktitle = {2021 IEEE International Solid-State Circuits Conference (ISSCC)},\n  year = {2021},\n  month = feb,\n  pages = {250--252},\n  doi = {10.1109/ISSCC42613.2021.9365984},\n  url = {https://doi.org/10.1109/ISSCC42613.2021.9365984}\n}"
    },
    "J5": {
      "id": "J5",
      "type": "article",
      "key": "Si2021LocalComputingCell",
      "title": "A Local Computing Cell and 6T SRAM-Based Computing-in-Memory Macro With 8-b MAC Operation for Edge AI Chips",
      "authors": [
        "Xin Si",
        "Yung-Ning Tu",
        "Wei-Hsing Huang",
        "Jian-Wei Su",
        "Pei-Jung Lu",
        "Jing-Hong Wang",
        "Ta-Wei Liu",
        "Ssu-Yen Wu",
        "Ruhui Liu",
        "Yen-Chi Chou",
        "Yen-Lin Chung",
        "William Shih",
        "Chung-Chuan Lo",
        "Ren-Shuo Liu",
        "Chih-Cheng Hsieh",
        "Kea-Tiong Tang",
        "Nan-Chun Lien",
        "Wei-Chiang Shih",
        "Yajuan He",
        "Qiang Li",
        "Meng-Fan Chang"
      ],
      "authorPosition": 9,
      "venue": "IEEE Journal of Solid-State Circuits",
      "short": "JSSC",
      "year": 2021,
      "month": 9,
      "volume": "56",
      "issue": "9",
      "pages": "2817-2831",
      "articleNumber": null,
      "doi": "10.1109/JSSC.2021.3073254",
      "url": "https://doi.org/10.1109/JSSC.2021.3073254",
      "publisherUrl": "https://ieeexplore.ieee.org/document/9416993",
      "bibtex": "@article{Si2021LocalComputingCell,\n  author = {Si, Xin and Tu, Yung-Ning and Huang, Wei-Hsing and Su, Jian-Wei and Lu, Pei-Jung and Wang, Jing-Hong and Liu, Ta-Wei and Wu, Ssu-Yen and Liu, Ruhui and Chou, Yen-Chi and Chung, Yen-Lin and Shih, William and Lo, Chung-Chuan and Liu, Ren-Shuo and Hsieh, Chih-Cheng and Tang, Kea-Tiong and Lien, Nan-Chun and Shih, Wei-Chiang and He, Yajuan and Li, Qiang and Chang, Meng-Fan},\n  title = {{A Local Computing Cell and 6T SRAM-Based Computing-in-Memory Macro With 8-b MAC Operation for Edge AI Chips}},\n  journal = {IEEE Journal of Solid-State Circuits},\n  year = {2021},\n  month = sep,\n  volume = {56},\n  number = {9},\n  pages = {2817--2831},\n  doi = {10.1109/JSSC.2021.3073254},\n  url = {https://doi.org/10.1109/JSSC.2021.3073254}\n}"
    },
    "C6": {
      "id": "C6",
      "type": "inproceedings",
      "key": "Jiang2020TwoWaySRAM",
      "title": "A Two-way SRAM Array based Accelerator for Deep Neural Network On-chip Training",
      "authors": [
        "Hongwu Jiang",
        "Shanshi Huang",
        "Xiaochen Peng",
        "Jian-Wei Su",
        "Yen-Chi Chou",
        "Wei-Hsing Huang",
        "Ta-Wei Liu",
        "Ruhui Liu",
        "Meng-Fan Chang",
        "Shimeng Yu"
      ],
      "authorPosition": 8,
      "venue": "2020 57th ACM/IEEE Design Automation Conference (DAC)",
      "short": "DAC",
      "year": 2020,
      "month": 7,
      "volume": null,
      "issue": null,
      "pages": "1-6",
      "articleNumber": null,
      "doi": "10.1109/DAC18072.2020.9218524",
      "url": "https://doi.org/10.1109/DAC18072.2020.9218524",
      "publisherUrl": "https://ieeexplore.ieee.org/document/9218524",
      "bibtex": "@inproceedings{Jiang2020TwoWaySRAM,\n  author = {Jiang, Hongwu and Huang, Shanshi and Peng, Xiaochen and Su, Jian-Wei and Chou, Yen-Chi and Huang, Wei-Hsing and Liu, Ta-Wei and Liu, Ruhui and Chang, Meng-Fan and Yu, Shimeng},\n  title = {{A Two-way SRAM Array based Accelerator for Deep Neural Network On-chip Training}},\n  booktitle = {2020 57th ACM/IEEE Design Automation Conference (DAC)},\n  year = {2020},\n  month = jul,\n  pages = {1--6},\n  doi = {10.1109/DAC18072.2020.9218524},\n  url = {https://doi.org/10.1109/DAC18072.2020.9218524}\n}"
    },
    "C7": {
      "id": "C7",
      "type": "inproceedings",
      "key": "Yue2020CNN",
      "title": "14.3 A 65nm Computing-in-Memory-Based CNN Processor with 2.9-to-35.8TOPS/W System Energy Efficiency Using Dynamic-Sparsity Performance-Scaling Architecture and Energy-Efficient Inter/Intra-Macro Data Reuse",
      "authors": [
        "Jinshan Yue",
        "Zhe Yuan",
        "Xiaoyu Feng",
        "Yifan He",
        "Zhixiao Zhang",
        "Xin Si",
        "Ruhui Liu",
        "Meng-Fan Chang",
        "Xueqing Li",
        "Huazhong Yang",
        "Yongpan Liu"
      ],
      "authorPosition": 7,
      "venue": "2020 IEEE International Solid-State Circuits Conference (ISSCC)",
      "short": "ISSCC",
      "year": 2020,
      "month": 2,
      "volume": null,
      "issue": null,
      "pages": "234-236",
      "articleNumber": null,
      "doi": "10.1109/ISSCC19947.2020.9062958",
      "url": "https://doi.org/10.1109/ISSCC19947.2020.9062958",
      "publisherUrl": "https://ieeexplore.ieee.org/document/9062958",
      "bibtex": "@inproceedings{Yue2020CNN,\n  author = {Yue, Jinshan and Yuan, Zhe and Feng, Xiaoyu and He, Yifan and Zhang, Zhixiao and Si, Xin and Liu, Ruhui and Chang, Meng-Fan and Li, Xueqing and Yang, Huazhong and Liu, Yongpan},\n  title = {{14.3 A 65nm Computing-in-Memory-Based CNN Processor with 2.9-to-35.8TOPS/W System Energy Efficiency Using Dynamic-Sparsity Performance-Scaling Architecture and Energy-Efficient Inter/Intra-Macro Data Reuse}},\n  booktitle = {2020 IEEE International Solid-State Circuits Conference (ISSCC)},\n  year = {2020},\n  month = feb,\n  pages = {234--236},\n  doi = {10.1109/ISSCC19947.2020.9062958},\n  url = {https://doi.org/10.1109/ISSCC19947.2020.9062958}\n}"
    },
    "C8": {
      "id": "C8",
      "type": "inproceedings",
      "key": "Si2020SRAM64Kb",
      "title": "15.5 A 28nm 64Kb 6T SRAM Computing-in-Memory Macro with 8b MAC Operation for AI Edge Chips",
      "authors": [
        "Xin Si",
        "Yung-Ning Tu",
        "Wei-Hsing Huang",
        "Jian-Wei Su",
        "Pei-Jung Lu",
        "Jing-Hong Wang",
        "Ta-Wei Liu",
        "Ssu-Yen Wu",
        "Ruhui Liu",
        "Yen-Chi Chou",
        "Zhixiao Zhang",
        "Syuan-Hao Sie",
        "Wei-Chen Wei",
        "Yun-Chen Lo",
        "Tai-Hsing Wen",
        "Tzu-Hsiang Hsu",
        "Yen-Kai Chen",
        "William Shih",
        "Chung-Chuan Lo",
        "Ren-Shuo Liu",
        "Chih-Cheng Hsieh",
        "Kea-Tiong Tang",
        "Nan-Chun Lien",
        "Wei-Chiang Shih",
        "Yajuan He",
        "Qiang Li",
        "Meng-Fan Chang"
      ],
      "authorPosition": 9,
      "venue": "2020 IEEE International Solid-State Circuits Conference (ISSCC)",
      "short": "ISSCC",
      "year": 2020,
      "month": 2,
      "volume": null,
      "issue": null,
      "pages": "246-248",
      "articleNumber": null,
      "doi": "10.1109/ISSCC19947.2020.9062995",
      "url": "https://doi.org/10.1109/ISSCC19947.2020.9062995",
      "publisherUrl": "https://ieeexplore.ieee.org/document/9062995",
      "bibtex": "@inproceedings{Si2020SRAM64Kb,\n  author = {Si, Xin and Tu, Yung-Ning and Huang, Wei-Hsing and Su, Jian-Wei and Lu, Pei-Jung and Wang, Jing-Hong and Liu, Ta-Wei and Wu, Ssu-Yen and Liu, Ruhui and Chou, Yen-Chi and Zhang, Zhixiao and Sie, Syuan-Hao and Wei, Wei-Chen and Lo, Yun-Chen and Wen, Tai-Hsing and Hsu, Tzu-Hsiang and Chen, Yen-Kai and Shih, William and Lo, Chung-Chuan and Liu, Ren-Shuo and Hsieh, Chih-Cheng and Tang, Kea-Tiong and Lien, Nan-Chun and Shih, Wei-Chiang and He, Yajuan and Li, Qiang and Chang, Meng-Fan},\n  title = {{15.5 A 28nm 64Kb 6T SRAM Computing-in-Memory Macro with 8b MAC Operation for AI Edge Chips}},\n  booktitle = {2020 IEEE International Solid-State Circuits Conference (ISSCC)},\n  year = {2020},\n  month = feb,\n  pages = {246--248},\n  doi = {10.1109/ISSCC19947.2020.9062995},\n  url = {https://doi.org/10.1109/ISSCC19947.2020.9062995}\n}"
    },
    "C9": {
      "id": "C9",
      "type": "inproceedings",
      "key": "Su2020TwoWayTranspose",
      "title": "15.2 A 28nm 64Kb Inference-Training Two-Way Transpose Multibit 6T SRAM Compute-in-Memory Macro for AI Edge Chips",
      "authors": [
        "Jian-Wei Su",
        "Xin Si",
        "Yen-Chi Chou",
        "Ting-Wei Chang",
        "Wei-Hsing Huang",
        "Yung-Ning Tu",
        "Ruhui Liu",
        "Pei-Jung Lu",
        "Ta-Wei Liu",
        "Jing-Hong Wang",
        "Zhixiao Zhang",
        "Hongwu Jiang",
        "Shanshi Huang",
        "Chung-Chuan Lo",
        "Ren-Shuo Liu",
        "Chih-Cheng Hsieh",
        "Kea-Tiong Tang",
        "Shyh-Shyuan Sheu",
        "Sih-Han Li",
        "Heng-Yuan Lee",
        "Shih-Chieh Chang",
        "Shimeng Yu",
        "Meng-Fan Chang"
      ],
      "authorPosition": 7,
      "venue": "2020 IEEE International Solid-State Circuits Conference (ISSCC)",
      "short": "ISSCC",
      "year": 2020,
      "month": 2,
      "volume": null,
      "issue": null,
      "pages": "240-242",
      "articleNumber": null,
      "doi": "10.1109/ISSCC19947.2020.9062949",
      "url": "https://doi.org/10.1109/ISSCC19947.2020.9062949",
      "publisherUrl": "https://ieeexplore.ieee.org/document/9062949",
      "bibtex": "@inproceedings{Su2020TwoWayTranspose,\n  author = {Su, Jian-Wei and Si, Xin and Chou, Yen-Chi and Chang, Ting-Wei and Huang, Wei-Hsing and Tu, Yung-Ning and Liu, Ruhui and Lu, Pei-Jung and Liu, Ta-Wei and Wang, Jing-Hong and Zhang, Zhixiao and Jiang, Hongwu and Huang, Shanshi and Lo, Chung-Chuan and Liu, Ren-Shuo and Hsieh, Chih-Cheng and Tang, Kea-Tiong and Sheu, Shyh-Shyuan and Li, Sih-Han and Lee, Heng-Yuan and Chang, Shih-Chieh and Yu, Shimeng and Chang, Meng-Fan},\n  title = {{15.2 A 28nm 64Kb Inference-Training Two-Way Transpose Multibit 6T SRAM Compute-in-Memory Macro for AI Edge Chips}},\n  booktitle = {2020 IEEE International Solid-State Circuits Conference (ISSCC)},\n  year = {2020},\n  month = feb,\n  pages = {240--242},\n  doi = {10.1109/ISSCC19947.2020.9062949},\n  url = {https://doi.org/10.1109/ISSCC19947.2020.9062949}\n}"
    },
    "J6": {
      "id": "J6",
      "type": "article",
      "key": "Chiu2020ConfigurableSRAM",
      "title": "A 4-Kb 1-to-8-bit Configurable 6T SRAM-Based Computation-in-Memory Unit-Macro for CNN-Based AI Edge Processors",
      "authors": [
        "Yen-Cheng Chiu",
        "Zhixiao Zhang",
        "Jia-Jing Chen",
        "Xin Si",
        "Ruhui Liu",
        "Yung-Ning Tu",
        "Jian-Wei Su",
        "Wei-Hsing Huang",
        "Jing-Hong Wang",
        "Wei-Chen Wei",
        "Je-Min Hung",
        "Shyh-Shyuan Sheu",
        "Sih-Han Li",
        "Chih-I Wu",
        "Ren-Shuo Liu",
        "Chih-Cheng Hsieh",
        "Kea-Tiong Tang",
        "Meng-Fan Chang"
      ],
      "authorPosition": 5,
      "venue": "IEEE Journal of Solid-State Circuits",
      "short": "JSSC",
      "year": 2020,
      "month": 10,
      "volume": "55",
      "issue": "10",
      "pages": "2790-2801",
      "articleNumber": null,
      "doi": "10.1109/JSSC.2020.3005754",
      "url": "https://doi.org/10.1109/JSSC.2020.3005754",
      "publisherUrl": "https://ieeexplore.ieee.org/document/9140004",
      "bibtex": "@article{Chiu2020ConfigurableSRAM,\n  author = {Chiu, Yen-Cheng and Zhang, Zhixiao and Chen, Jia-Jing and Si, Xin and Liu, Ruhui and Tu, Yung-Ning and Su, Jian-Wei and Huang, Wei-Hsing and Wang, Jing-Hong and Wei, Wei-Chen and Hung, Je-Min and Sheu, Shyh-Shyuan and Li, Sih-Han and Wu, Chih-I and Liu, Ren-Shuo and Hsieh, Chih-Cheng and Tang, Kea-Tiong and Chang, Meng-Fan},\n  title = {{A 4-Kb 1-to-8-bit Configurable 6T SRAM-Based Computation-in-Memory Unit-Macro for CNN-Based AI Edge Processors}},\n  journal = {IEEE Journal of Solid-State Circuits},\n  year = {2020},\n  month = oct,\n  volume = {55},\n  number = {10},\n  pages = {2790--2801},\n  doi = {10.1109/JSSC.2020.3005754},\n  url = {https://doi.org/10.1109/JSSC.2020.3005754}\n}"
    }
  },
  "figures": {
    "anchor": {
      "en": "assets/anchor.svg",
      "zh": "assets/anchor.zh.svg"
    },
    "blin": {
      "en": "assets/blin.svg",
      "zh": "assets/blin.zh.svg"
    },
    "hybrid": {
      "en": "assets/hybrid.svg",
      "zh": "assets/hybrid.zh.svg"
    }
  }
};
