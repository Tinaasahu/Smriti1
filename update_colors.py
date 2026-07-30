import re

with open("app/doctor/page.tsx", "r", encoding="utf-8") as f:
    content = f.read()

replacements = {
    # Hex mapping
    r'#006684': '#3D7A5A',   # Primary Teal -> Sage Green
    r'0, 102, 132': '61, 122, 90',  # RGB equivalent
    r'0,102,132': '61,122,90',
    
    r'#E0F2FE': '#E8F5ED',   # Light Bg -> Sage Light Bg
    r'224, 242, 254': '232, 245, 237',
    
    r'#26E6FF': '#8AB8A0',   # Bright Cyan -> Sage Accent
    r'38, 230, 255': '138, 184, 160',
    r'38,230,255': '138,184,160',

    r'#0081A7': '#5A9E78',   # Button gradient
    r'#005F80': '#3D7A5A',
    
    r'#0093C4': '#5A9E78',   # Graph gradients
    r'#00455B': '#1A3D2B',
    
    r'#F8FAFC': '#F7FBF8',   # App background white->sage-tinted white
}

for old, new in replacements.items():
    content = re.sub(old, new, content, flags=re.IGNORECASE)

with open("app/doctor/page.tsx", "w", encoding="utf-8") as f:
    f.write(content)

print("Colors updated to Sage Garden theme.")
