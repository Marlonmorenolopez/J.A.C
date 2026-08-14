import os
import re

def process_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()

    # Find imports from lucide-react
    imports_match = re.search(r"import\s+\{([^}]+)\}\s+from\s+'lucide-react'", content)
    if not imports_match:
        return False
        
    if 'ModernIcon' not in content:
        # Calculate relative path to ModernIcon
        depth = filepath.count('/') - 1
        rel_path = '../' * depth + 'components/ModernIcon' if depth > 0 else './components/ModernIcon'
        if filepath.startswith('src/components/'):
            rel_path = './ModernIcon'
        
        # We need to insert the ModernIcon import right before lucide-react import or at top
        content = re.sub(r"(import\s+\{[^}]+\}\s+from\s+'lucide-react';)", f"import {{ ModernIcon }} from '{rel_path}';\n\\1", content)

    icons_str = imports_match.group(1)
    icons = [i.strip().split(' as ')[0] for i in icons_str.split(',')]
    icons = [i for i in icons if i and i[0].isupper()]
    
    changed = False
    for icon in icons:
        # Search for raw usage <IconName ... /> but ignore if it's already wrapped
        # e.g. <Home className="w-5" />
        # Wait, the regex `r'<' + icon + r'\s+([^>]*?)/>'` matches both self-closing and potentially others?
        # Actually, let's use regex that matches `<IconName ... />` avoiding ones inside `<ModernIcon icon={IconName}`
        pattern = r'<(' + icon + r')(\s+[^>]*?)/>'
        
        def repl(match):
            nonlocal changed
            changed = True
            tag = match.group(1)
            attrs = match.group(2)
            
            # Find className
            class_match = re.search(r'className="([^"]+)"', attrs)
            if class_match:
                cls = class_match.group(1)
                attrs = attrs.replace(class_match.group(0), '')
                size = "sm"
                if "w-5" in cls or "h-5" in cls: size = "md"
                if "w-6" in cls or "h-6" in cls: size = "lg"
                if "w-8" in cls or "h-8" in cls: size = "xl"
                return f'<ModernIcon icon={{{tag}}} size="{size}" withBackground={{false}} className="{cls}" {attrs}/>'
            else:
                return f'<ModernIcon icon={{{tag}}} size="md" withBackground={{false}} {attrs}/>'

        content = re.sub(pattern, repl, content)

    if changed:
        with open(filepath, 'w') as f:
            f.write(content)
        return True
    return False

for root, _, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx') and file != 'ModernIcon.tsx':
            filepath = os.path.join(root, file)
            try:
                if process_file(filepath):
                    print(f"Fixed {filepath}")
            except Exception as e:
                print(f"Error in {filepath}: {e}")
