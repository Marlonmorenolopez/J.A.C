import re

with open('src/components/Navbar.tsx', 'r') as f:
    content = f.read()

# Replace Icon usage with ModernIcon
content = content.replace("import { LogoCoatOfArms } from './LogoCoatOfArms';", "import { LogoCoatOfArms } from './LogoCoatOfArms';\nimport { ModernIcon } from './ModernIcon';")
content = content.replace("import {", "import {\n  Landmark,\n  CalendarDays,\n  Building2,\n  ShieldCheck,\n  FileText,\n  Camera,\n  Megaphone,\n  MapPin,\n  Map,\n  MessageCircle,\n  Trees,", 1)

# We will just replace `<Icon className="w-4 h-4 text-amber-400" />` 
# with `<ModernIcon icon={Icon} size="sm" withBackground={false} className="text-amber-400" />`
content = content.replace('<Icon className="w-4 h-4 text-amber-400" />', '<ModernIcon icon={Icon} size="sm" withBackground={false} className="text-amber-400" />')
content = content.replace('<Icon className="w-5 h-5 text-amber-500" />', '<ModernIcon icon={Icon} size="sm" withBackground={false} className="text-amber-500" />')
content = content.replace('<Icon className="w-6 h-6 text-amber-500" />', '<ModernIcon icon={Icon} size="md" withBackground={false} className="text-amber-500" />')
content = content.replace('<Icon className="w-4 h-4 mr-3 text-stone-400" />', '<ModernIcon icon={Icon} size="sm" withBackground={false} className="text-stone-400 mr-3" />')


# Change Icon imports and definitions
#   const desktopLinks = [
#     { to: '/', label: 'Inicio', icon: Home },
#     { to: '/nosotros', label: 'Quiénes Somos', icon: UsersRound },
# ...
# We need to change the icons
# Let's just do it manually with sed or python
content = content.replace('icon: Home', 'icon: Building2')
content = content.replace('icon: UsersRound', 'icon: Landmark')
content = content.replace('icon: Newspaper', 'icon: Megaphone')
content = content.replace('icon: ScrollText', 'icon: FileText')
content = content.replace('icon: Store', 'icon: Store')
content = content.replace('icon: Images', 'icon: Camera')
content = content.replace('icon: PhoneCall', 'icon: PhoneCall')

with open('src/components/Navbar.tsx', 'w') as f:
    f.write(content)

