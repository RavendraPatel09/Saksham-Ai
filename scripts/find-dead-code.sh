#!/bin/bash
# scripts/find-dead-code.sh

echo "🔍 Scanning for dead code..."

# Find unused files in src/
echo -e "\n📄 Potentially unused TypeScript files:"
find src -name "*.ts" -o -name "*.tsx" | while read file; do
  # Count imports of this file (excluding its own imports)
  import_count=$(grep -r --include="*.ts" --include="*.tsx" "import.*from.*${file}" src --exclude-dir=node_modules 2>/dev/null | wc -l)
  
  if [ $import_count -eq 0 ]; then
    echo "  ⚠️  $file (imported 0 times)"
  fi
done

# Find unused components
echo -e "\n🧩 Potentially unused components:"
grep -r "export const\|export function" src/components --include="*.tsx" | while read line; do
  component_name=$(echo "$line" | sed 's/.*export \(const\|function\) \([^ (]*\).*/\2/')
  usage_count=$(grep -r "$component_name" src --include="*.tsx" --exclude-dir=components 2>/dev/null | wc -l)
  
  if [ $usage_count -eq 0 ]; then
    echo "  ⚠️  Component '$component_name' not imported anywhere"
  fi
done

# Find unused imports
echo -e "\n📦 Unused imports per file:"
find src -name "*.ts" -o -name "*.tsx" | while read file; do
  grep "^import" "$file" | while read import_line; do
    # Extract imported name
    imported_name=$(echo "$import_line" | sed 's/import.*{\([^}]*\)}.*/\1/' | tr -d ' ')
    
    # Count usage in file
    usage=$(grep -c "$imported_name" "$file" 2>/dev/null || echo 0)
    
    if [ $usage -le 1 ]; then  # Only the import line itself
      echo "  ⚠️  $file: unused import '$import_line'"
    fi
  done
done

echo -e "\n✅ Dead code scan complete."
