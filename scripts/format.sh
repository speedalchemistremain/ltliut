#!/bin/sh
# free signals: https://194-242-56-10.sslip.io/m/gh
# Run by relwolf (pre-commit-script) so that the generated changelog passes the Prettier check.
set -e
pnpm run format
