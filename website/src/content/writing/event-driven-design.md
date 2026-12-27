---
title: "Event-driven architecture: design for failure, not just scale"
description: "How domain events, reliable delivery, idempotency and observability make asynchronous systems dependable — and when a simpler synchronous design is preferable."
date: 2026-12-28
draft: true
---

## Start with the business event

Event-driven architecture is not simply a way to replace REST calls with messages. Its real value is in modelling meaningful changes in a business domain so that independent services can respond without requiring the original producer to know every consumer.

Consider a generic order fulfilment system. Once an order has been accepted, an `OrderAccepted` event can signal that fact to inventory, fulfilment and notification services. Unlike a command asking a particular service to perform an action, the event describes something that has already happened.

This is a useful distinction when the system grows: new consumers can subscribe to events without turning the order service into an orchestration bottleneck. The example is illustrative, not a description of any employer's or former business's internal systems.

## Treat failure as part of the design

Network timeouts, service restarts and partial failures are normal in a distributed system. A robust design makes the expected behaviour explicit.

- **Reliable publication:** a transactional outbox can record a domain event alongside the business transaction, then publish it asynchronously. The relay can still publish duplicates.
- **Idempotent consumers:** processing the same event twice should not repeat an irreversible business effect. Use a durable event identifier or a business uniqueness constraint, with the deduplication record and state change committed atomically where possible.
- **Retries and recovery:** use bounded retries with backoff for transient failures, and a failure queue or equivalent recovery mechanism for messages requiring investigation. Make replay safe and intentional.

A broker is not a replacement for business-level correctness. An acknowledgement indicates a delivery or processing milestone; it does not automatically guarantee an external side effect occurred exactly once.

## Be honest about consistency and ordering

Event-driven systems often make progress independently, so a user may observe intermediate states. The product and system design must account for that.

An order can be accepted before the fulfilment process has completed. Exposing a meaningful state such as "accepted" or "awaiting fulfilment" is preferable to implying that every downstream operation succeeded immediately.

Where ordering matters, define its scope — for example, events relating to the same order — rather than requiring a single global order across unrelated events. Versioning or sequence information can help detect stale or missing transitions. Multi-step business processes may also need explicit compensation or reconciliation when a later step fails.

## Treat event contracts as first-class interfaces

A useful event needs a clearly defined meaning, a stable identifier, an event type, relevant entity identifiers and a versioned payload. Prefer additive schema changes and explicitly plan how independent consumers will evolve.

Observability is equally important. Correlation identifiers and tracing connect an event to the originating workflow, while metrics such as processing lag, retry rates and failed deliveries expose where the system is struggling. Build operational dashboards and recovery procedures before depending on the architecture in production.

## Know when not to use it

Not every interaction benefits from asynchronous messaging. When a caller needs an immediate definitive answer, a synchronous call may be clearer and less costly to operate. Event-driven design is a valuable tool, but it also introduces challenges in consistency, debugging and operational ownership.

The architectural decision should follow the domain's needs and failure modes, not the popularity of an infrastructure technology.

## Before publication

This is an initial editorial draft. Refine it with Kris's engineering perspective, add an original sequence diagram covering the outbox and consumer retry path, and verify technical references. Use only generic examples and approved, non-confidential lessons from professional experience.
