
import React from 'react';
import { Unit, Question } from './types';

export const CURRICULUM_UNITS: Unit[] = [
  {
    id: 1,
    title: "Computer System",
    page: 1,
    description: "Introduction to hardware, software, CPU components (ALU, CU, MU), and storage devices.",
    topics: ["Introduction", "Input Devices", "CPU", "Motherboard", "Memory", "Storage", "Output Devices", "Software"]
  },
  {
    id: 2,
    title: "Number System",
    page: 41,
    description: "Binary, Octal, Decimal, and Hexadecimal systems with conversion techniques.",
    topics: ["Concept of Number System", "Binary Calculation", "Number Conversion"]
  },
  {
    id: 3,
    title: "Block Programming",
    page: 53,
    description: "Visual coding using MIT Scratch, Micro:bit, and Arduino UNO fundamentals.",
    topics: ["Concept of Block Programming", "Introduction to Scratch", "Micro:bit", "Arduino UNO"]
  },
  {
    id: 4,
    title: "Web Technology",
    page: 81,
    description: "HTML fundamentals, tags, attributes, and introduction to CSS styling.",
    topics: ["Web Technology Concepts", "HTML Basics", "HTML Tags & Attributes", "Lists & Tables", "CSS Styling"]
  },
  {
    id: 5,
    title: "Internet and Social Media",
    page: 143,
    description: "The WWW, protocols (HTTP/HTTPS), email, and appropriate usage of social platforms.",
    topics: ["WWW & Browsers", "Remote Login", "Protocols", "Email", "Social Media Ethics"]
  },
  {
    id: 6,
    title: "Cyber Security",
    page: 167,
    description: "Digital citizenship, privacy, cybercrime prevention, and safe browsing techniques.",
    topics: ["Cybersecurity Concepts", "Cybercrime", "Prevention Methods", "Digital Citizenship", "Digital Footprints"]
  },
  {
    id: 7,
    title: "Concept of Programming",
    page: 185,
    description: "Introduction to high-level languages, algorithms, flowcharts, and Python basics.",
    topics: ["Programming Languages", "Flowcharts & Algorithms", "Python Introduction", "Data Types & Variables", "Control Structures"]
  }
];

export const SAMPLE_QUIZ: Question[] = [
  {
    id: 1,
    text: "Which of the following is the tangible part of a computer?",
    options: ["Software", "Freeware", "Hardware", "Firmware"],
    correctAnswer: 2
  },
  {
    id: 2,
    text: "How many Megabytes are there in 1 Gigabyte?",
    options: ["1024", "1042", "2000", "2048"],
    correctAnswer: 0
  },
  {
    id: 3,
    text: "Which is the character that performs an action on the stage of the Scratch window?",
    options: ["Sprite", "Stage", "Backdrop", "Block"],
    correctAnswer: 0
  },
  {
    id: 4,
    text: "Which symbol is used to denote an ID selector in CSS?",
    options: ["&", "#", "!", "@"],
    correctAnswer: 1
  }
];

export const Icons = {
  Home: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
  ),
  Book: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></svg>
  ),
  Quiz: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
  ),
  Chat: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"/></svg>
  ),
  Info: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
  )
};
