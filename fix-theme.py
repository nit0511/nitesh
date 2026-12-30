import re
import os

# Read the main index.html to get the updated CSS variables and utility classes
with open('index.html', 'r') as f:
    main_content = f.read()

# Extract the style section from main index.html
style_match = re.search(r'<style>(.*?)</style>', main_content, re.DOTALL)
if style_match:
    main_style = style_match.group(1)
else:
    main_style = ""

# Files to fix
files = [
    'blog/agentic-ai-rag-multi-agent.html',
    'blog/knowledge-distillation-edge-depth.html',
    'blog/underwater-object-detection-domain-adaptation.html',
    'blog/end-to-end-mlops-structured-data.html',
    'blog/stereo-vs-monocular-depth-benchmarking.html',
    'blog/multilingual-speech-indian-languages.html',
    '404.html'
]

# Replacements for hardcoded Tailwind classes -> theme-aware classes
replacements = [
    # Text colors
    (r'text-slate-300', 'text-secondary'),
    (r'text-slate-400', 'text-muted'),
    (r'text-slate-500', 'text-muted'),
    (r'text-white', 'text-primary'),
    (r'text-teal-400', 'text-accent'),
    (r'text-purple-400', 'text-purple-400'),  # Keep brand colors
    (r'text-orange-400', 'text-orange-400'),  # Keep brand colors
    (r'text-cyan-400', 'text-cyan-400'),      # Keep brand colors
    (r'text-green-400', 'text-green-400'),    # Keep brand colors
    (r'text-pink-400', 'text-pink-400'),      # Keep brand colors
    (r'text-blue-400', 'text-blue-400'),      # Keep brand colors
    (r'text-amber-400', 'text-amber-400'),    # Keep brand colors
    
    # Background colors
    (r'bg-navy-800/50', 'bg-secondary'),
    (r'bg-navy-900/50', 'bg-tertiary'),
    (r'bg-navy-950/80', 'bg-primary/80'),
    (r'bg-navy-950/95', 'bg-primary/95'),
    
    # Border colors
    (r'border-navy-700', 'border-primary'),
    (r'border-navy-600', 'border-secondary'),
    
    # Hover colors
    (r'hover:text-teal-400', 'hover-text-accent'),
    (r'hover:text-teal-300', 'hover-text-accent'),
    (r'hover:bg-teal-400/20', 'hover:bg-accent/20'),
    (r'hover:bg-teal-400/10', 'hover:bg-accent/10'),
    (r'hover:border-teal-400/50', 'hover:border-accent/50'),
    (r'hover:border-teal-400', 'hover:border-accent'),
    (r'hover:bg-teal-300', 'hover:bg-accent/30'),
    
    # Inline styles that reference old variables
    (r'style="color: var\(--text-secondary\) !important;"', ''),
    (r'style="color: var\(--text-muted\) !important;"', ''),
    (r'style="color: var\(--text-primary\) !important;"', ''),
    (r'style="background: var\(--bg-secondary\) !important;"', ''),
    (r'style="background: var\(--bg-tertiary\) !important;"', ''),
    (r'style="border-color: var\(--border-primary\) !important;"', ''),
    (r'style="border-color: var\(--border-secondary\) !important;"', ''),
    (r'style="background: var\(--bg-primary\) !important;"', ''),
    
    # Specific patterns
    (r'text-slate-400/50', 'text-muted/50'),
    (r'text-teal-400/50', 'text-accent/50'),
]

# Additional replacements for specific patterns in blog posts
blog_replacements = [
    (r'<a href="\.\./index\.html#blog" class="hover:text-teal-400 transition-colors">', '<a href="../index.html#blog" class="hover-text-accent transition-colors">'),
    (r'<span class="font-mono text-teal-400 text-sm uppercase tracking-wider mb-3">', '<span class="font-mono text-accent text-sm uppercase tracking-wider mb-3">'),
    (r'<p class="text-slate-400 text-lg max-w-2xl mx-auto" style="color: var\(--text-secondary\) !important;">', '<p class="text-muted text-lg max-w-2xl mx-auto">'),
    (r'class="text-slate-400 text-xs font-mono"', 'class="text-muted text-xs font-mono"'),
    (r'class="text-slate-500 text-sm"', 'class="text-muted text-sm"'),
    (r'class="text-slate-400"', 'class="text-muted"'),
    (r'style="color: var\(--teal-400\) !important;"', ''),
    (r'style="color: var\(--text-white\) !important;"', ''),
]

for filepath in files:
    if not os.path.exists(filepath):
        print(f"Skipping {filepath} - not found")
        continue
        
    with open(filepath, 'r') as f:
        content = f.read()
    
    original = content
    
    # Apply replacements
    for pattern, repl in replacements:
        content = re.sub(pattern, repl, content)
    
    for pattern, repl in blog_replacements:
        content = re.sub(pattern, repl, content)
    
    # Also update the style section to match main index.html
    if '<style>' in content and '</style>' in content:
        # Replace the style section with the main one
        content = re.sub(r'<style>.*?</style>', f'<style>{main_style}</style>', content, flags=re.DOTALL)
    
    if content != original:
        with open(filepath, 'w') as f:
            f.write(content)
        print(f"Fixed: {filepath}")
    else:
        print(f"No changes: {filepath}")

print("Done!")
