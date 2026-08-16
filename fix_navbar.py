import re

with open('src/components/Navbar.tsx', 'r') as f:
    content = f.read()

new_navLinks = """  const navLinks = [
    { path: '/', label: 'Inicio', icon: Building2 },
    { path: '/comercios', label: 'Comercios', icon: Store },
    { path: '/galeria', label: 'Galería', icon: Camera },
    { path: '/noticias', label: 'Noticias', icon: Newspaper },
    { path: '/nosotros', label: 'Quiénes Somos', icon: Landmark },
    { path: '/servicios', label: 'Servicios', icon: HeartHandshake },
    { path: '/transparencia', label: 'Transparencia', icon: Briefcase },
    { path: '/contacto', label: 'Contacto', icon: PhoneCall },
    { path: '/ubicacion', label: 'Ubicación', icon: MapPinned },
  ];"""

pattern = re.compile(r"const navLinks = \[\s*\{ path: '/',.*?\s*\];", re.DOTALL)
content = pattern.sub(new_navLinks, content)

with open('src/components/Navbar.tsx', 'w') as f:
    f.write(content)
print("Navbar updated")
