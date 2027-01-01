---
layout: post
title: "Driving Critic：什么样的评价，能教出更好的车手？"
date: 2027-01-01T22:59:00+08:00
permalink: /driving-critic/
categories: [reading notes]
tags: [KartTrain, 自动驾驶, 强化学习]
---

汇入车流时，A 方案提前试探，B 方案等更大的空隙。如果后车不让，A 就得退出再找机会。换一位更擅长处理这种局面的车手，两种方案的排名还会一样吗？

**[阅读全文与交互演示](/karttrain/driving-critic/)**

建议先试试[汇入实验](/karttrain/driving-critic/#demo)。固定接手的车手，调节后车让行的概率，观察两种方案各要多等多久。再保持让行概率不变，换一个接手者。这组数字是教学假设，方便把周围车辆的反应和车手自身的能力分开看。

这也关系到 [KartTrain 的轨迹搜索](/karttrain/)。如果搜索器选中的入弯路线，需要一次很精准的反打才能顺利出弯，那么把这条路线教给还不会反打的策略，可能反而更慢。评价一段操作时，需要说清楚接下来由谁开、开多远，以及用什么结果来判断好坏。

全文整理了 25 篇驾驶研究和 25 篇跨领域方法。可以从[四条关键证据](/karttrain/driving-critic/#evidence)读起，再看[候选轨迹的监督信号](/karttrain/driving-critic/#labels)。最后的[实验提案](/karttrain/driving-critic/#plan)尚未执行，第一步是检查已有评分会在哪些场景里选错动作。
