import { PrismaClient, TaskStatus, Priority, Role } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Create labels
  const labels = await Promise.all(
    [
      { name: "Bug", color: "#ef4444" },
      { name: "Feature", color: "#3b82f6" },
      { name: "Enhancement", color: "#8b5cf6" },
      { name: "Documentation", color: "#10b981" },
      { name: "Design", color: "#f59e0b" },
    ].map((label) =>
      prisma.label.upsert({
        where: { name: label.name },
        update: {},
        create: label,
      }),
    ),
  );

  // Create demo user
  const user = await prisma.user.upsert({
    where: { email: "demo@maeve.dev" },
    update: {},
    create: {
      email: "demo@maeve.dev",
      name: "Demo User",
      role: Role.ADMIN,
    },
  });

  // Create demo project
  const project = await prisma.project.upsert({
    where: { slug: "maeve-app" },
    update: {},
    create: {
      name: "Maeve App",
      description: "The main Maeve application project",
      slug: "maeve-app",
      color: "#6366f1",
      ownerId: user.id,
    },
  });

  // Create demo tasks
  const tasks = [
    {
      title: "Set up authentication",
      description: "Configure NextAuth with GitHub and Google providers",
      status: TaskStatus.DONE,
      priority: Priority.HIGH,
      position: 0,
    },
    {
      title: "Design dashboard layout",
      description: "Create the main dashboard with project overview",
      status: TaskStatus.IN_PROGRESS,
      priority: Priority.HIGH,
      position: 1,
    },
    {
      title: "Implement task board",
      description: "Build a Kanban-style task board with drag and drop",
      status: TaskStatus.TODO,
      priority: Priority.MEDIUM,
      position: 2,
    },
    {
      title: "Add real-time notifications",
      description: "Set up WebSocket-based notifications for task updates",
      status: TaskStatus.TODO,
      priority: Priority.LOW,
      position: 3,
    },
  ];

  for (const task of tasks) {
    await prisma.task.create({
      data: {
        ...task,
        projectId: project.id,
        assigneeId: user.id,
        labels: {
          connect: [{ id: labels[1].id }],
        },
      },
    });
  }

  console.log("Seed data created successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
