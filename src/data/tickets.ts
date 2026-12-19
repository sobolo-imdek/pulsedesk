import type { Ticket } from "../types/ticket";

export const initialTickets: Ticket[] = [
  // Add your ticket objects here.
  {
    id: "1",
    title: "Login Issue",
    description: "User unable to login with correct credentials.",
    customer: "John Doe",
    status: "open",
    priority: "high",
    createdAt: new Date().toISOString(),
  },

   {
    id: "2",
    title: "Page Load Error",
    description: "The dashboard page fails to load for some users.",
    customer: "Jane Smith",   
    status: "open",
    priority: "medium",
    createdAt: new Date().toISOString(),
  }, 

  {
    id: "3",
    title: "Feature Request",
    description: "Request for a dark mode feature in the application.",
    customer: "Alice Johnson",
    status: "open",
    priority: "low",
    createdAt: new Date().toISOString(),
  },

  {
    id: "4",
    title: "Payment Gateway Error",
    description: "Users are experiencing errors while processing payments.",
    customer: "Bob Brown",
    status: "In progress",
    priority: "high",
    createdAt: new Date().toISOString(),
  },

  {
    id: "5",
    title: "UI Bug on Profile Page",  
    description: "The profile page has layout issues on mobile devices.",
    customer: "Charlie Davis",
    status: "resolved",
    priority: "medium",
    createdAt: new Date().toISOString(),
  },    

  {
    id: "6",
    title: "Email Notification Failure",
    description: "Users are not receiving email notifications for updates.",
    customer: "Diana Evans",
    status: "In progress",
    priority: "high",
    createdAt: new Date().toISOString(),
  },

  {
    id: "7",
    title: "Data Sync Issue",
    description: "Data is not syncing correctly between devices.",
    customer: "Frank Green",
    status: "open",
    priority: "medium",
    createdAt: new Date().toISOString(),
  },

  {
    id: "8",
    title: "Security Vulnerability Reported",
    description: "A potential security vulnerability has been reported.",
    customer: "Grace Harris",
    status: "In progress",
    priority: "high",
    createdAt: new Date().toISOString(),
  },

  {
    id: "9",
    title: "Performance Degradation",
    description: "The application is experiencing performance issues during peak hours.",
    customer: "Henry Johnson",
    status: "resolved",
    priority: "medium",
    createdAt: new Date().toISOString(),
  },

   {
    id: "10",
    title: "Integration Failure with Third-Party Service",
    description: "The integration with a third-party service is failing intermittently.",
    customer: "Ivy King",
    status: "In progress",
    priority: "high",
    createdAt: new Date().toISOString(),
  },  
 
  {
    id: "11",
    title: "Database Connection Timeout", 
    description: "The application is experiencing database connection timeouts.",
    customer: "Jack Wilson",
    status: "open",
    priority: "high",
    createdAt: new Date().toISOString(),
  }, 

 {
    id: "12",
    title: "Incorrect Data Displayed in Reports",
    description: "Reports are showing incorrect data for certain metrics.",
    customer: "Karen Lee",
    status: "open",
    priority: "medium",
    createdAt: new Date().toISOString(),
  },

  {
    id: "13",
    title: "Mobile App Crash on Launch",
    description: "The mobile application crashes immediately after launch for some users.",
    customer: "Liam Martinez",
    status: "resolved",
    priority: "high",
    createdAt: new Date().toISOString(),
  },

  {
    id: "14",
    title: "Incorrect User Permissions",
    description: "Some users are able to access features they shouldn't have permissions for.",
    customer: "Mia Nelson",
    status: "In progress",
    priority: "medium",
    createdAt: new Date().toISOString(),
  },

  {
    id: "15",
    title: "Slow Response Time on API Calls",
    description: "API calls are taking longer than expected to respond.",
    customer: "Noah O'Connor",
    status: "resolved",
    priority: "high",
    createdAt: new Date().toISOString(),
  }
];
  