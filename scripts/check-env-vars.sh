#!/bin/bash
# scripts/check-env-vars.sh

echo "🔐 Scanning for environment variables usage..."

echo "Env vars used in code:"
grep -r "process\.env\|import\.meta\.env" src --include="*.ts" --include="*.tsx" | sed 's/.*\(process\.env\|import\.meta\.env\)\.\([A-Z_]*\).*/\2/' | sort | uniq

echo -e "\nChecking .env.example if present..."
if [ -f .env.example ]; then
  cat .env.example | grep "=" | sed 's/=.*//' | sort
else
  echo "No .env.example found."
fi
