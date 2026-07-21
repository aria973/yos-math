import os, glob, re

def process_file(path):
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Exclude lib/i18n.tsx and lib/seed-db.ts and lib/types.ts from global replace
    if "i18n.tsx" in path or "seed-db.ts" in path or "types.ts" in path:
        return

    # Replace t("...").tr -> t("...")[lang]
    content = re.sub(r'(t\([^)]+\))\.tr', r'\1[lang]', content)
    
    # Replace obj.title.tr -> obj.title[lang]
    content = re.sub(r'\.title\.tr', r'.title[lang]', content)
    content = re.sub(r'\.subtitle\.tr', r'.subtitle[lang]', content)
    content = re.sub(r'\.description\.tr', r'.description[lang]', content)
    content = re.sub(r'\.note\.tr', r'.note[lang]', content)
    content = re.sub(r'tp\.tr', r'tp[lang]', content)
    
    # Make sure `lang` is destructured from `useLang()` if `t` is destructured
    if 'useLang()' in content and 'lang' not in content.split('useLang()')[0].split('const {')[-1]:
        content = re.sub(r'const { t } = useLang\(\);', r'const { t, lang } = useLang();', content)
        content = re.sub(r'const { t, setLang } = useLang\(\);', r'const { t, lang, setLang } = useLang();', content)

    # Replace loading divs with Loader component
    if 'loadingData' in content and 'Loader' not in content:
        content = re.sub(
            r'import (.*?) from "@/lib/i18n";', 
            r'import \1 from "@/lib/i18n";\nimport { Loader } from "@/components/Loader";', 
            content
        )
        content = re.sub(
            r'<div className="py-20 text-center text-slate-500">\s*\{t\("loadingData"\)\[lang\]\}\s*</div>',
            r'<Loader text={t("loadingData")[lang]} />',
            content
        )

    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)

for file in glob.glob("src/**/*.tsx", recursive=True) + glob.glob("src/**/*.ts", recursive=True):
    process_file(file)

