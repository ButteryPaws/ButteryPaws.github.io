---
title: 'Formal Verification of Security Protocols'
description: 'How formal verification can be used to prove correctness of Security Protocols'
order: 4
draft: false
---

This talk by Prof. Vaishnavi Sundararajan was the most interesting to me, because it was the closest to the work I do/want to do. Rather than talking about a particular paper, it focuses on a high level introduction to the field.

Security protocols have traditionally been modelled using the Alice-Bob-Eve model. The formal specifications have been largely textual and their implementations have been a source of great misery to security researchers over the years. 
This quote by a pioneer in the field, Roger Needham summarizes the problem:
> three line programs that people still manage to get wrong

 * It is a challenge to formalize stuff like threat models, key infrastructure and the asynchronous nature of the internet adds a layer of complexity to all of this
 * To summarize the root of the problems: Security protocols are async, distributed I/O Systems
 * The state space is huge: interleaved executions, number of endpoints, variable initializations and the range of things a malicious adversary can do. We must take assumptions to proceed
 * There are tools like Proverif and Tamarin which act as proof assistants in this field. These are semi-automated tools (they need human guidance and can have non-termination), but the learning curve is steep and good specs are hard to come by
 * The open problems here are: design of better tools, better abstractions (types, calculi for distributed I/O) and designing applications with them
