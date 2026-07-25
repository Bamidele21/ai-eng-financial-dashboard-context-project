# Repository Rules Index

This directory contains practical rules derived from observed patterns and risks in this repository.

## Rule Set

1. `api-contract-consistency.md`
   - Protect endpoint response shapes and query parameter behavior.
2. `shared-domain-types.md`
   - Keep frontend and backend financial domain models aligned.
3. `frontend-data-fetch-and-fallbacks.md`
   - Enforce resilient data loading and user-visible fallback states.
4. `testing-regression-coverage.md`
   - Require targeted tests for API, utility, and data transformation changes.
5. `documentation-memory-discipline.md`
   - Keep memory-bank and rules updated for maintainable handovers.

## How To Use

1. Before editing code, read the relevant rule files for your change type.
2. During implementation, map your change to at least one rule and one acceptance check.
3. Before commit, verify rule compliance and update docs if architecture or behavior changed.