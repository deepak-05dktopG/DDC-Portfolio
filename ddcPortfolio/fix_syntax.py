import os
import re

dir_path = "c:/Users/ELCOT/OneDrive/Desktop/ddc/DDC-Portfolio/ddcPortfolio/src"

for root, dirs, files in os.walk(dir_path):
    for file in files:
        if file.endswith(('.jsx', '.js', '.tsx')):
            filepath = os.path.join(root, file)
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()

            original = content
            # Remove isolated floating curly braces that might have been left on lines with just whitespace and }
            # Wait, NO, that removes valid end braces for objects.
            
            # The issue specifically is inside JSX opening tags.
            # Things like `initial="offscreen"`, `whileInView="onscreen"`, `viewport={{ once: true, amount: 0.1 }}`
            content = re.sub(r'initial="[^"]*"', '', content)
            content = re.sub(r'whileInView="[^"]*"', '', content)
            
            # Clean up the left over multiline stray braces.
            # In JSX, a stray "}" inside `<div \n } \n className="...` causes the error.
            # We can use regex to find `<[a-zA-Z0-9]+[^>]*?(\s+\}\s+)[^>]*?>` and remove the `}`
            # Let's just do a match on `}` before `className=` or `/>` or `>`
            def replacer(match):
                # match.group(0) is the entire opening tag
                # remove any `}` that is not part of a `{...}` expression
                # A simple heuristic: remove isolated `}` inside tag
                tag_content = match.group(1)
                # replace `}` that are surrounded by space or newline
                tag_content = re.sub(r'(?:\s|^)\}(?:\s|$)', ' ', tag_content)
                # handle multiple } 
                tag_content = re.sub(r'\}\s*\}\s*\}', '', tag_content)
                tag_content = re.sub(r'\}\s*\}', '', tag_content)
                tag_content = tag_content.replace('\n}\n', '\n')
                tag_content = tag_content.replace('\n }\n', '\n')
                tag_content = tag_content.replace('\n  }\n', '\n')
                tag_content = tag_content.replace('\n   }\n', '\n')
                tag_content = tag_content.replace('\n    }\n', '\n')
                tag_content = tag_content.replace('\n                     }\n', '\n')
                
                return '<' + tag_content + '>'

            content = re.sub(r'<([a-zA-Z0-9]+[^>]*?)>', replacer, content)

            if original != content:
                with open(filepath, 'w', encoding='utf-8') as f:
                    f.write(content)
                print(f"Fixed {filepath}")
