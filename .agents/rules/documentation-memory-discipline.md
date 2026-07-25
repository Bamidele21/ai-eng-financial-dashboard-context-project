# Rule: Documentation And Memory Discipline

## Intent

Keep repository context accurate so new contributors can make safe changes quickly.

## Applies To

- `memory-bank/*`
- `.agents/rules/*`
- Architecture or behavior-changing updates in frontend/backend code

## Required Behavior

1. If a change affects architecture, contracts, or workflow, update the relevant memory-bank document in the same branch.
2. If a recurring risk is discovered, add or refine a rule in `.agents/rules`.
3. Keep documentation evidence-based and traceable to files in the repository.
4. Keep guidance concise and task-oriented, not generic theory.

## Anti-Patterns

- Landing behavior changes with stale status docs.
- Writing rules without clear repository examples.
- Large, unstructured notes that cannot guide real tasks.

## Evidence In This Repo

- `AGENTS.md` requires rule, skill, and memory-bank review before agent action.
- `guidelines-context.md` requires memory-bank creation and practical rule validation.

## Validation Checklist

1. Memory-bank reflects the current architecture and known gaps.
2. Rule files map to concrete files and workflows.
3. New contributors can identify entry points and constraints from docs alone.
