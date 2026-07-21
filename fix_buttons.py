import os, glob, re

def process_file(path):
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Add active:scale-[0.98] to classNames that look like interactive buttons or links
    # Look for hover:bg- or hover:text- or hover:shadow inside className
    def repl(m):
        cls = m.group(1)
        if "active:scale" not in cls and "transition" not in cls:
            return f'className="{cls} transition-all active:scale-[0.98]"'
        elif "active:scale" not in cls:
            return f'className="{cls} active:scale-[0.98]"'
        return m.group(0)

    content = re.sub(r'className="([^"]*(?:hover:bg-|hover:shadow|hover:border-)[^"]*)"', repl, content)

    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)

for file in glob.glob("src/**/*.tsx", recursive=True):
    process_file(file)

