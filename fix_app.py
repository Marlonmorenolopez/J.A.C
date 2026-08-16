import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

# Add imports
content = content.replace(
    "import {\n  CommunityNews,\n  Comercio,",
    "import {\n  Course,\n  CommunityNews,\n  Comercio,"
)
content = content.replace(
    "import {\n  INITIAL_NEWS,",
    "import {\n  INITIAL_COURSES,\n  INITIAL_NEWS,"
)

# Add state
content = content.replace(
    "  const [siteConfig, setSiteConfig] = useState<SiteConfig>(INITIAL_SITE_CONFIG);",
    "  const [siteConfig, setSiteConfig] = useState<SiteConfig>(INITIAL_SITE_CONFIG);\n  const [coursesList, setCoursesList] = useState<Course[]>(INITIAL_COURSES);"
)

# Add handlers
handlers = """  // --- COURSES HANDLERS ---
  const handleCreateCourse = (courseData: Omit<Course, 'id'>) => {
    const newCourse: Course = {
      ...courseData,
      id: `course-${Date.now()}`
    };
    setCoursesList((prev) => [...prev, newCourse]);
    addAuditLog('Crear', 'Cursos', `Creado nuevo curso "${newCourse.name}"`);
  };

  const handleEditCourse = (updatedCourse: Course) => {
    setCoursesList((prev) =>
      prev.map((c) => (c.id === updatedCourse.id ? updatedCourse : c))
    );
    addAuditLog('Editar', 'Cursos', `Editado curso "${updatedCourse.name}"`);
  };

  const handleDeleteCourse = (id: string) => {
    const item = coursesList.find((c) => c.id === id);
    setCoursesList((prev) => prev.filter((c) => c.id !== id));
    addAuditLog('Eliminar', 'Cursos', `Eliminado curso "${item?.name || id}"`);
  };

  // --- SITE CONFIG HANDLER ---"""
content = content.replace("  // --- SITE CONFIG HANDLER ---", handlers)

# Pass props to HomePage
content = content.replace(
    "                  newsList={newsList}",
    "                  coursesList={coursesList}\n                  newsList={newsList}"
)

# Pass props to AdminDashboardModal
content = content.replace(
    "          onClearAuditLogs={handleClearAuditLogs}\n        />",
    "          onClearAuditLogs={handleClearAuditLogs}\n          coursesList={coursesList}\n          onCreateCourse={handleCreateCourse}\n          onEditCourse={handleEditCourse}\n          onDeleteCourse={handleDeleteCourse}\n        />"
)

with open('src/App.tsx', 'w') as f:
    f.write(content)
