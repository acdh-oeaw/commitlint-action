# commitlint github action

lint commit messages.

## how to set up

```yml
# .github/workflows/validate.yaml
name: Validate
on:
  push:
jobs:
  validate:
    runs-on: ubuntu-24.04
    steps:
      # this action expects a valid commitlint config in the repository.
      - uses: actions/checkout@v6

      # if the commitlint config extends from a preset like `@commitlint/config-conventional`,
      # the package needs to be installed.
      - uses: actions/setup-node@v6
      - run: npm ci

      - uses: acdh-oeaw/commitlint-action@v2
```
