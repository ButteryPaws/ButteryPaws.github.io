---
title: 'Translating Security Research into Practice'
description: 'A dossier of the problems we face in our research which we would like to solve'
order: 1
draft: false
---

_Since these are ongoing research problems that people shared in a closed, invite-only session, I've left out who raised each one._

# Frontier Vulnerability Management
This came from an industry participant working in cybersecurity, for whom solving this would make day-to-day work a lot smoother:
 * There are commercial scanning tools which provide several reports but most of the vulnerabilities are not exploitable
 * There is no system for getting a unified report
 * This is true not just for code vulns, but also infra vulns as well

More on this in the upcoming sections

# Trustworthy AI Systems
This came from a researcher working on the security of AI systems, in particular identifying and mitigating adversarial input to deep learning models, in fields like computer vision, intrusion detection systems etc. 
 * Changing domains just changes the inputs and preprocessing but the ML Models used don't, which makes them susceptible to adversarial exploits/inputs which weren't possible in the field where they were borrowed from
 * For example, CV based security, adversarial attacks with real world input do not match the perfectness of training data. Laboratory generated data might not always be enough and just generating perturbations to simulate adversarial attacks is not enough for real-world deployment. 

# User-Entity Interactions and Behaviours
This came from another industry participant.
 * We need better integration of security tools with existing workflows which don't require building systems from scratch
 * For security research for companies, there is a lack of appropriate data in the appropriate format, both due to proprietorship of companies over data and lack of consistent data in required formats
 * As the previous speaker also pointed out, there are way too many false positives

A side note from me: a lot of these read as signal-to-noise problems, which makes me curious how far well-designed AI tooling could take us here.

# Security of Drones
This one was all about drones:
 * Drones do not have any regulations on routing currently
 * We need better systems to check if the drone system's software is working properly during deployment, it has not been hijacked. Drones cannot be afforded to be derailed
 * Drones perform tasks in real-time, so computationally heavy cryptographic primitives cannot always be used. The protocols must be lightweight

To summarize, most of the problems stem from resource constraints in drones compared to a machine in a data centre. We need to keep the drone lightweight, so we can't attach massive GPUs to the drone. It is like working with IoT, but on steroids in terms of constraints. 

# Verification of Agentic Outputs
A broad problem, this one:
 * How do we trust agents in high-security systems? How do we ensure that adding another agent doesn't just create an echo chamber? We need to create a low-level, deterministic approver and verifier
 * We need to verify not just outputs, but also paths taken by agents and assign scores to agentic outputs

# Cryptocurrency Scammers
This is an interesting research area, because it does not focus on the theory behind cryptocurrencies, it focuses exclusively on the human interactions with crypto, in particular studying how cryptocurrency scams operate in India:
 * We need to study both the modus operandi and smart-contract plus on-chain effects to identify scam transactions
 * Phishing warnings warning users about untrusted platforms are generic, they must be designed to be more adaptive, so that one doesn't just brush them aside with muscle memory
 * Just like Web2, similar warnings and weak detection systems exist on Web3 as well. Verification of smart contracts to ensure they are not malicious is a challenge

A lot of this work sits at the intersection of security, product and design, which is a refreshing angle compared to my usual theory-heavy corner.

# Research on side-channel attacks 
This one looked at the gap between theory and practice:
 * Algorithm design vs Implementation has a huge gap which is exploited by side-channel attackers. Implementation needs to match the expected standard and side-channel analysis needs to be done practically
 * It needs to integrate well with the existing infrastructure because of friction in adopting new methods

This does look promising, I do agree that this is an interesting topic and currently, we do not have tools which do the kind of sophisticated vulnerability scanning for side-channel attacks like they do for traditional cryptographic attacks. The ecosystem is immature and existing tools are not easy to use. 

# Multimodal AI/Malware Analysis
This one was a bit outside my area, so my notes are lighter here:
 * Can we trace back the source of an LLM generated output, i.e. AI attribution? In case of multi-modal setups, can we attribute each output a particular model?
 * Integration vulnerabilities: individual modules/functions are safe, but working together might introduce some vulnerability

# Attack Traceability
Another one outside my area, so again my notes are brief:
 * We need a good baseline for our knowledge base of attacks and need to consider AI-driven attacks as well
