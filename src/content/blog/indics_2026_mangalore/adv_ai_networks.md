---
title: 'Adversarial AI in Computer Networks'
description: 'A talk on a recent paper on how an IDS was pwned'
order: 3
draft: false
---

This talk was given by Prof. Vireshwar Kumar on GhostTurb, an adversarial agent which pwns the SOTA ML-based intrusion detection systems (IDS). It was genuinely interesting to me, because the kind of feature generation and time-constrained inference which is done in this field **exactly** resembles the packet processing in High Frequency Trading. 

Even other than that, I really liked the ideas behind this paper and aim to study these IDS in more detail in the future. 
 * Traditional Cryptography is difficult in IoT/Edge because of limited computational resources
    - Solution 1: We use lightweight cryptography, but this is more vulnerable to brute-force attacks
    - Solution 2: We use a curative approach rather than preventative, i.e. we use ML models to detect and mitigate attacks once they've gotten into our networks rather than trying to prevent them altogether
 * To go ahead with Solution 2, we use network packets to construct features using size and duration to detect attacks
    - Since the packets are encrypted, the kind of information we can use is very limited, it is actually just packet sizes and the timestamps they arrive
    - This is where the HFT connection really shines, because we need to make 100s of features using just these two data points
    - Most of these features are based on aggregation: such as average of the size of the received packets in the last 1 second, 10 seconds, 1 minute etc, mean, std dev of the inter-packet duration in these time windows etc. 
 * In this paper, they don't create such an IDS, rather they try to pwn the SOTA IDS models using Adversarial AI-assisted Evasion. They use perturbation to mess with inference and get the model to classify malicious network traffic incorrectly
 * The same AI-based IDS can be pwned by a malicious IP address as well
 * One major difference that these models have from adversarial attacks in other AI applications, such as [this famous paper](https://arxiv.org/pdf/2311.13656) which uses adversarial noise to get computer vision models to misclassify images is that the feature extractors are not invertible or differentiable in network applications
 * In GhostTurb, the attacker tries to perturb the packets while meeting validity criterion, evasion and functionality constraints (they must still be valid network protocol packets!)
 * One of the problems here is that we receive billions of packets every minute in large data centres or servers and we need blazing-fast inference. Critical systems need in-line detection
