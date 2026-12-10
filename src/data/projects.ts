import hotelBooking from "@/assets/hotel-booking.webp";
import hotelService from "@/assets/hotel-service.webp";
import hotelManager from "@/assets/hotel-manager.webp";
import hotelDepartment from "@/assets/hotel-department.webp";
import hotelTasks from "@/assets/hotel-tasks.webp";
import hotelRequests from "@/assets/hotel-requests.webp";
import sweet1 from "@/assets/sweet-1.webp";
import sweet2 from "@/assets/sweet-2.webp";
import sweet3 from "@/assets/sweet-3.webp";
import sweet4 from "@/assets/sweet-4.webp";

export type ProjectCategory = "Full-stack" | "Back end";

export interface GalleryGroup {
  title: string;
  images: { src: string; alt: string }[];
}

export interface Project {
  id: number;
  title: string;
  category: ProjectCategory;
  summary: string;
  role: string;
  duration: string;
  technologies: string[];
  description: string;
  challenge: string;
  solution: string;
  outcome: string;
  features: string[];
  cover?: string;
  gallery?: GalleryGroup[];
  links?: { label: string; url: string }[]; // GitHub repositories
  liveUrl?: string; // shown only when it is a real URL
}

/*
  NOOR Quran is not listed yet: no repository or details were available to verify.
  To add it, append an object like the ones below (name, real technologies, verified
  features, links) and it will appear automatically.
*/
export const projects: Project[] = [
  {
    id: 1,
    title: "Sweet House",
    category: "Full-stack",
    summary:
      "A dessert e-commerce app with a React storefront and a Laravel 12 REST API: browse, filter, add to cart, order and pay in a simulated checkout.",
    role: "Full-Stack Developer",
    duration: "1 week",
    technologies: ["Laravel 12", "PHP", "MySQL", "Laravel Sanctum", "Eloquent ORM", "REST API", "React", "Vite", "Axios"],
    description:
      "Sweet House lets customers browse desserts, filter products by category, manage a shopping cart, create orders and complete a simulated payment. The Laravel API and the React client live in two repositories.",
    challenge:
      "Keeping the React client and the Laravel API consistent across authentication, products, cart operations, orders and stock.",
    solution:
      "A Laravel REST API with token authentication (Sanctum), a Controller, Form Request, Service and Model structure, database transactions for orders, and a React client that talks to it through Axios.",
    outcome:
      "A complete shopping flow from browsing to a confirmed order. Payment is simulated for demonstration and uses no real payment provider.",
    features: [
      "Registration, login and logout with Sanctum tokens",
      "Category and product management with images and stock",
      "Cart: add, change quantity, remove, total and clear",
      "Order creation with automatic totals",
      "Stock validation and automatic stock reduction",
      "Database transactions for orders",
      "Simulated payment that confirms the order",
    ],
    cover: sweet1,
    gallery: [{ title: "Interface", images: [sweet1, sweet2, sweet3, sweet4].map((src, i) => ({ src, alt: `Sweet House screen ${i + 1}` })) }],
    links: [
      { label: "Backend code", url: "https://github.com/esraaghneem/sweet-house-backend" },
      { label: "Frontend code", url: "https://github.com/esraaghneem/sweet-house-frontend" },
    ],
  },
  {
    id: 2,
    title: "E-commerce API",
    category: "Back end",
    summary: "A Laravel REST API for stores, products, carts, favourites and orders, with admin endpoints for managing the catalogue.",
    role: "Backend Developer",
    duration: "1.5 months",
    technologies: ["Laravel", "PHP", "MySQL", "Laravel Sanctum", "Eloquent ORM", "REST API"],
    description:
      "The back end of an e-commerce application and its admin dashboard. It exposes the endpoints a customer app needs and the controllers an administrator uses to manage stores and products.",
    challenge:
      "Supporting a full shopping flow for customers while giving administrators control over stores, products and orders.",
    solution:
      "RESTful endpoints protected with Sanctum, Eloquent models for users, stores, products, carts and orders, and separate admin controllers.",
    outcome:
      "A structured API that connects the customer app and the admin dashboard around the same data and rules.",
    features: [
      "User registration, login, logout and profile update",
      "Browse stores and products, with product details per store",
      "Search products and stores by name",
      "Cart: add, update quantity, remove items and clear",
      "Favourite products: add, list and remove",
      "Create, view and confirm orders",
      "Admin endpoints for managing products and stores",
    ],
    links: [{ label: "View code", url: "https://github.com/esraaghneem/ecommerce-backend" }],
  },
  {
    id: 3,
    title: "Integrated Hotel Management System",
    category: "Full-stack",
    summary:
      "One platform for guests, managers, departments and staff, with tasks assigned automatically by shift and workload.",
    role: "Full-Stack Developer",
    duration: "2 months",
    technologies: ["Laravel", "PHP", "MySQL", "REST API", "Laravel Sanctum", "Role-based access", "Database transactions"],
    description:
      "A hotel platform connecting customers, management, departments and staff. I worked on the back-end architecture, APIs, authentication, database relationships, business logic and the workflows for customers, managers and staff.",
    challenge:
      "Bookings, service requests, dashboards, departments, shifts and daily tasks all had to work together with secure access and consistent business rules.",
    solution:
      "Laravel and MySQL with separate authentication for customers and staff, Sanctum, role-based access control, middleware, a service layer and transactions. An assignment algorithm distributes tasks by availability, workload, department and maximum capacity.",
    outcome:
      "Managers can monitor operations, manage staff and departments, handle guest requests and distribute work from one structured back end.",
    features: [
      "Customer and staff authentication",
      "Room booking management",
      "Guest service requests",
      "Management and department dashboards",
      "Shift-based task eligibility",
      "Automated, workload-aware task assignment",
      "Maximum workload validation",
      "Task status tracking for staff",
    ],
    cover: hotelManager,
    gallery: [
      { title: "Customer website", images: [{ src: hotelBooking, alt: "Room booking page" }, { src: hotelService, alt: "Service request page" }] },
      { title: "Management dashboard", images: [{ src: hotelManager, alt: "Manager dashboard" }, { src: hotelDepartment, alt: "Department dashboard" }] },
      { title: "Staff application", images: [{ src: hotelTasks, alt: "Staff tasks screen" }, { src: hotelRequests, alt: "Staff requests screen" }] },
    ],
  },
  {
    id: 4,
    title: "Charity Management System",
    category: "Back end",
    summary: "A Laravel REST API for charitable projects, donation campaigns, donors, volunteers and beneficiaries.",
    role: "Backend Developer",
    duration: "1.5 months",
    technologies: ["Laravel", "PHP", "MySQL", "Laravel Sanctum", "REST API", "Eloquent ORM"],
    description:
      "A centralised platform for organising charitable activities, connecting donors, volunteers, beneficiaries and administrators. I focused on API design, database architecture, authentication, authorization and business logic.",
    challenge:
      "Several kinds of users needed different permissions across projects, campaigns, donations and requests.",
    solution:
      "Laravel and MySQL with Sanctum authentication, separate administrator authentication, protected admin routes and well-modelled relationships.",
    outcome:
      "A structured API that covers the main operations of a charitable organisation, from donations to support requests.",
    features: [
      "Registration, login and separate admin authentication",
      "Charitable projects and sub-projects with status",
      "Donation campaigns with statistics",
      "Donation cart, direct donations and donor wallet",
      "Volunteer roles and request review",
      "Beneficiary support requests with confirm or reject",
      "User notifications",
    ],
    links: [{ label: "View code", url: "https://github.com/esraaghneem/charity-management" }],
  },
  {
    id: 5,
    title: "Cinema Booking System",
    category: "Back end",
    summary: "Movies, showtimes and bookings behind a validated REST API.",
    role: "Backend Developer",
    duration: "1.5 months",
    technologies: ["Laravel", "PHP", "MySQL", "Laravel Sanctum", "REST API"],
    description:
      "A cinema booking back end that manages movies, showtimes, customers and the booking process with APIs, relationships, validation and business rules.",
    challenge: "Bookings had to follow the cinema's rules while customers interacted with the system securely.",
    solution: "Laravel and MySQL with authentication, authorization, request validation and service-layer logic.",
    outcome: "A back end ready to support movie browsing, showtime management and customer bookings.",
    features: ["Customer authentication", "Movie and showtime management", "Booking workflows", "Request validation", "Authorization"],
  },
];
