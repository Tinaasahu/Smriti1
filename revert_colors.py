import re

with open("app/doctor/page.tsx", "r", encoding="utf-8") as f:
    content = f.read()

replacements = [
    (r'#E8F5ED', '#E0F2FE'),
    (r'232, 245, 237', '224, 242, 254'),
    
    (r'#8AB8A0', '#26E6FF'),
    (r'138, 184, 160', '38, 230, 255'),
    (r'138,184,160', '38,230,255'),
    
    (r'#F7FBF8', '#F8FAFC'),
    
    (r'61, 122, 90', '0, 102, 132'),
    (r'61,122,90', '0,102,132'),
    
    (r'#1A3D2B', '#00455B'),
    
    # Gradients specifically
    (r'linear-gradient\(135deg,\s*#5a9e78,\s*#3d7a5a\)', 'linear-gradient(135deg, #0081A7, #005F80)'),
    (r'linear-gradient\(180deg,\s*#8ab8a0\s+0%,\s*#5a9e78\s+100%\)', 'linear-gradient(180deg, #26E6FF 0%, #0093C4 100%)'),
    (r'linear-gradient\(180deg,\s*#3d7a5a\s+0%,\s*#1a3d2b\s+100%\)', 'linear-gradient(180deg, #006684 0%, #00455B 100%)'),
    
    # Generic mapping fallback
    (r'#3D7A5A', '#006684'),
]

for old, new in replacements:
    content = re.sub(old, new, content, flags=re.IGNORECASE)

with open("app/doctor/page.tsx", "w", encoding="utf-8") as f:
    f.write(content)

print("Colors restored.")
