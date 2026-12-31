---
title: Document QA Agent
summary: An AI assistant that answers questions about company documents, summarizes them, and turns them into Excel tables.
client: SOCOTEC
year: 2024 – 2025
order: 6
featured: true
figure: { value: "14,000+", label: employees served }
flow: [Company documents, LangGraph agent, Summaries and Excel tables]
tags: [LangChain, LangGraph, AWS Bedrock, Chainlit, Python]
logo: /logos/socotec.png
---

## The problem

A company of SOCOTEC's size runs on documents. The answers, summaries and figures people need are in there somewhere, and digging them out by hand is slow.

## What I built

An agent that employees can ask directly. It answers questions about documents, writes summaries automatically, and generates Excel tables from what it reads. It's built with LangChain and LangGraph, running on models served through AWS Bedrock.

## What mattered

At this scale, the demo is the easy part. The work was in reliable integrations, workflows other people could maintain, and agent behavior predictable enough to be a product.
