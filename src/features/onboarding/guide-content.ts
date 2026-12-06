export const guideTopics = [
  ["today", ["today", "tasks"]],
  ["calendar", ["week", "month", "events"]],
  ["organization", ["schedules", "categories", "templates"]],
  ["focus", ["focus"]],
  ["reminders", ["reminders"]],
  ["progress", ["history", "statistics"]],
  ["search", ["search"]],
  ["settings", ["settings"]],
  ["data", ["data"]],
] as const;

export const guideCopy = {
  es: {
    title: "Aprende a usar Planora",
    first: "Tu primera planificación",
    intro:
      "Añade una tarea, revisa cómo encaja en tu semana y reserva tiempo para hacerla.",
    back: "Volver a Hoy",
    topics: "Temas de ayuda",
    demo: "Practicar en la demo pública",
    sections: {
      today: {
        label: "Hoy y tareas",
        title: "Añade tu primera tarea",
        steps: [
          "En Hoy, escribe «Leer mañana a las 18:00» en Captura rápida. Revisa la fecha y la hora detectadas, y pulsa Crear tarea.",
          "Para elegir una categoría, ajustar la repetición o añadir notas, abre Más opciones. También puedes crear y editar tareas desde Tareas.",
          "Marca la tarea al terminarla. Usa el selector de fecha de Hoy para consultar días anteriores o abre Semana para ver los días siguientes.",
        ],
      },
      calendar: {
        label: "Calendario",
        title: "Organiza tu semana",
        steps: [
          "Abre Semana para ver las tareas y los eventos de cada día. En Mes puedes ampliar la vista y abrir un día concreto.",
          "En Eventos, añade una cita con su fecha y hora o márcala como de todo el día. Usa Tareas para las cosas que quieres marcar como completadas.",
        ],
      },
      organization: {
        label: "Horarios y plantillas",
        title: "Organiza distintos planes",
        steps: [
          "En Horarios, crea un horario para una rutina, como el trabajo o los estudios, y activa el que quieres usar.",
          "Usa Categorías para agrupar tareas y reconocerlas por nombre, color o icono.",
          "En Plantillas puedes guardar o reutilizar una estructura para empezar otra planificación.",
        ],
      },
      focus: {
        label: "Enfoque",
        title: "Empieza una sesión de Enfoque",
        steps: [
          "Abre Enfoque y elige una duración o una modalidad, como 25 minutos o cronómetro. Puedes vincular una tarea o un hábito.",
          "Inicia la sesión. Puedes pausarla, retomarla o registrar una distracción. Al finalizar, revisa el resultado y decide si quieres completar la tarea vinculada.",
          "En Enfoque puedes volver a abrir su ayuda. Consulta las sesiones guardadas dentro de Enfoque y su resumen en Estadísticas.",
        ],
      },
      reminders: {
        label: "Recordatorios",
        title: "Configura avisos",
        steps: [
          "Abre Recordatorios para añadir un aviso a una tarea o un evento, o crear una alarma independiente. Revisa la hora, la zona horaria y la repetición.",
          "Activa los avisos en el dispositivo y concede el permiso del navegador. En iPhone, instala Planora en la pantalla de inicio y ábrela desde su icono antes de activar las notificaciones.",
          "Para comprobar que funcionan en ese dispositivo, usa la prueba de notificación cuando esté disponible.",
        ],
      },
      progress: {
        label: "Progreso",
        title: "Consulta lo que has hecho",
        steps: [
          "Abre Historial para revisar las tareas completadas y cuándo las registraste.",
          "En Estadísticas, elige el periodo y consulta la actividad de planificación y concentración.",
        ],
      },
      search: {
        label: "Búsqueda",
        title: "Encuentra cualquier elemento",
        steps: [
          "Abre Buscar y escribe al menos dos caracteres de una tarea, un evento, una categoría o un horario.",
          "Filtra por tipo de resultado si lo necesitas y abre el elemento desde la lista. En escritorio puedes abrir la búsqueda con Ctrl + K o ⌘ + K.",
        ],
      },
      settings: {
        label: "Ajustes",
        title: "Adapta Planora a tu rutina",
        steps: [
          "En Ajustes, cambia el idioma, el tema, la zona horaria y el primer día de la semana.",
          "Si tu navegador ofrece instalación, usa su menú para añadir Planora a la pantalla de inicio y abrirla desde su icono.",
        ],
      },
      data: {
        label: "Tus datos",
        title: "Exporta o restaura una copia",
        steps: [
          "En Tus datos, descarga un JSON para tener una copia restaurable. Usa CSV para una hoja de cálculo o ICS para llevar tareas y eventos a un calendario.",
          "Para restaurar, selecciona un JSON compatible de Planora y revisa el resumen. La restauración sustituye los datos actuales y guarda primero una copia de seguridad.",
          "Guarda las descargas en un lugar privado. Revisa los recordatorios tras restaurar, porque los importados quedan desactivados.",
        ],
      },
    },
  },
  en: {
    title: "Learn to use Planora",
    first: "Your first plan",
    intro:
      "Add a task, see how it fits into your week and set aside time to do it.",
    back: "Back to Today",
    topics: "Help topics",
    demo: "Practise in the public demo",
    sections: {
      today: {
        label: "Today and tasks",
        title: "Add your first task",
        steps: [
          "On Today, enter “Read tomorrow at 6 pm” in Quick capture. Check the detected date and time, then select Create task.",
          "Open More options to choose a category, set a repeat pattern or add notes. You can also create and edit tasks in Tasks.",
          "Mark the task complete when you finish. Use the date picker on Today to see earlier days or open Week to see the days ahead.",
        ],
      },
      calendar: {
        label: "Calendar",
        title: "Plan your week",
        steps: [
          "Open Week to see each day’s tasks and events. Month gives you a wider view and lets you open a specific day.",
          "In Events, add an appointment with a date and time or mark it as all day. Use Tasks for items you want to tick off as complete.",
        ],
      },
      organization: {
        label: "Schedules and templates",
        title: "Organise different plans",
        steps: [
          "In Schedules, create a schedule for a routine, such as work or study, and activate the one you want to use.",
          "Use Categories to group tasks and recognise them by name, colour or icon.",
          "In Templates, save or reuse a structure to start another plan.",
        ],
      },
      focus: {
        label: "Focus",
        title: "Start a Focus session",
        steps: [
          "Open Focus and choose a duration or mode, such as 25 minutes or stopwatch. You can link a task or habit.",
          "Start the session. You can pause, resume or log a distraction. When you finish, review the result and decide whether to mark the linked task complete.",
          "You can reopen the Focus help from Focus. Review saved sessions in Focus and their summary in Statistics.",
        ],
      },
      reminders: {
        label: "Reminders",
        title: "Set up alerts",
        steps: [
          "Open Reminders to add an alert to a task or event, or create a standalone alarm. Check its time, time zone and recurrence.",
          "Enable alerts on the device and grant browser permission. On iPhone, install Planora on the Home Screen and open it from its icon before enabling notifications.",
          "Use the test notification when available to check alerts on this device.",
        ],
      },
      progress: {
        label: "Progress",
        title: "Review what you have done",
        steps: [
          "Open History to review completed tasks and when you recorded them.",
          "In Statistics, choose a period and review your planning and Focus activity.",
        ],
      },
      search: {
        label: "Search",
        title: "Find an item",
        steps: [
          "Open Search and type at least two characters from a task, event, category or schedule.",
          "Filter by result type if needed and open the item from the results. On desktop, press Ctrl + K or ⌘ + K to open Search.",
        ],
      },
      settings: {
        label: "Settings",
        title: "Make Planora fit your routine",
        steps: [
          "In Settings, change the language, theme, time zone and first day of the week.",
          "If your browser supports installation, use its menu to add Planora to the Home Screen and open it from its icon.",
        ],
      },
      data: {
        label: "Your data",
        title: "Export or restore a backup",
        steps: [
          "In Your data, download a JSON file for a restorable backup. Use CSV for a spreadsheet or ICS to bring tasks and events into a calendar.",
          "To restore, select a compatible Planora JSON file and check the summary. Restoring replaces your current data after saving a backup.",
          "Keep downloads somewhere private. Check your reminders after restoring, because imported reminders are turned off.",
        ],
      },
    },
  },
} as const;
