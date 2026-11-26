import type { NotificationItem } from "./types";

export const notifications: NotificationItem[] = [
  {
    id: "1",
    name: "Carlos Mendoza",
    avatar: "/images/user/user-02.jpg",
    actionKey: "requestsPermission",
    project: "STS Bolivia - Operaciones",
    timeKey: "minAgo",
    timeCount: 5,
    status: "online",
  },
  {
    id: "2",
    name: "Valeria Quispe",
    avatar: "/images/user/user-03.jpg",
    actionKey: "requestsPermission",
    project: "STS Bolivia - Reportes",
    timeKey: "minAgo",
    timeCount: 15,
    status: "busy",
  },
  {
    id: "3",
    name: "Andrea Mamani",
    avatar: "/images/user/user-04.jpg",
    actionKey: "requestsPermission",
    project: "STS Bolivia - Administración",
    timeKey: "hrAgo",
    timeCount: 1,
    status: "offline",
  }
];