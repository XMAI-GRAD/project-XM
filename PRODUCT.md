# Product

<!-- impeccable:product-schema 1 -->

Derived from `SPEC.md` (the source of truth). Where they differ, SPEC wins.

## Platform

web

## Users

- The graduation defense committee, viewing on a desktop or a projector. They judge the design and motion.
- Public visitors: artists, designers, craft villages, businesses, institutions and residents of Hà Nội who want to know what the Centre does, or to work with it.

## Product Purpose

A graphic-design student's graduation project: the website of Hanoi Creative City — UNESCO City of Design, run by the Trung tâm Điều phối các Hoạt động Sáng tạo Hà Nội. It is the Centre's public front door. It ships as a website and an installable PWA, in Vietnamese only. Motion and design are the focus; code is secondary.

## Positioning

The printed brand set, brought to the web. A screen should look like it belongs beside the brand profile, the posters and the office set.

## Operating Context

- Presented live at the defense, so the first viewport and motion must read on a projector.
- Everything is readable without logging in. Accounts are undecided, and no page shows an account button.

## Capabilities and Constraints

- Screens: Home, Giới thiệu, Lĩnh vực & Dịch vụ, Dự án & Sự kiện with detail pages, Hợp tác & Liên hệ. See SPEC Part 1.
- Content lives in YAML files in `data/`, images in `public/`.
- Motion stack: GSAP + ScrollTrigger + Lenis only; every animation respects `prefers-reduced-motion`.
- One designed theme: ivory and cobalt (SPEC Part 3, DESIGN.md). No theme switching.
- Fonts must include full Vietnamese glyphs.

## Brand Commitments

- The designer's final brand set is the only source of graphics: logo, five colors in four shades, field posters, diamond halftones, two-roof frames and mandalas.
- Brand: Hanoi Creative City — UNESCO City of Design.

## Evidence on Hand

- Copy is in the content brief (bản 10/12/2026). The posters add short copy for the five fields.
- Two projects have a picture, waiting for the right to publish it. The other projects, the events and the talks have no photos, dates or venues yet, so the design without photos is the main design.
- Do not invent visitor numbers, awards or quotes.

## Product Principles

- The printed graphics lead; the interface recedes behind them.
- Less text than you first wanted: one headline, one line, one graphic per section.
- Built to be presented: legible at projector scale.
